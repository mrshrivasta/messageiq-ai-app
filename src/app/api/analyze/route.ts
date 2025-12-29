import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { findQuickTransform, getTransformationExamples } from "@/lib/message-transformations";
import { getManualTrainingPrompt } from "@/lib/manual-training";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || "");

const RATE_LIMIT_WINDOW = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 20;
const MAX_TEXT_LENGTH = 5000;
const MIN_TEXT_LENGTH = 1;

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function getClientIP(headersList: Headers): string {
  const forwardedFor = headersList.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  const realIP = headersList.get("x-real-ip");
  if (realIP) {
    return realIP;
  }
  return "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; remaining: number; resetIn: number } {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return { allowed: true, remaining: MAX_REQUESTS_PER_WINDOW - 1, resetIn: RATE_LIMIT_WINDOW };
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return { allowed: false, remaining: 0, resetIn: record.resetTime - now };
  }

  record.count++;
  return { allowed: true, remaining: MAX_REQUESTS_PER_WINDOW - record.count, resetIn: record.resetTime - now };
}

function sanitizeInput(text: string): string {
  return text
    .replace(/<[^>]*>/g, "")
    .replace(/[<>]/g, "")
    .trim();
}

function validateInput(text: unknown): { valid: boolean; error?: string } {
  if (typeof text !== "string") {
    return { valid: false, error: "Text must be a string" };
  }
  if (text.length < MIN_TEXT_LENGTH) {
    return { valid: false, error: "Text is required" };
  }
  if (text.length > MAX_TEXT_LENGTH) {
    return { valid: false, error: `Text exceeds maximum length of ${MAX_TEXT_LENGTH} characters` };
  }
  return { valid: true };
}

export async function POST(req: Request) {
    try {
      const headersList = await headers();
      const clientIP = getClientIP(headersList);

      const rateLimit = checkRateLimit(clientIP);
      if (!rateLimit.allowed) {
        return NextResponse.json(
          { error: "Rate limit exceeded. Please try again later." },
          { 
            status: 429,
            headers: {
              "X-RateLimit-Limit": MAX_REQUESTS_PER_WINDOW.toString(),
              "X-RateLimit-Remaining": "0",
              "X-RateLimit-Reset": Math.ceil(rateLimit.resetIn / 1000).toString(),
              "Retry-After": Math.ceil(rateLimit.resetIn / 1000).toString(),
            }
          }
        );
      }

      let body;
      try {
        body = await req.json();
      } catch {
        return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
      }

      const { text } = body;

      const validation = validateInput(text);
      if (!validation.valid) {
        return NextResponse.json({ error: validation.error }, { status: 400 });
      }

      const sanitizedText = sanitizeInput(text);

      if (!process.env.GOOGLE_GEMINI_API_KEY) {
        return NextResponse.json({ error: "API key not configured" }, { status: 500 });
      }

      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

        const quickTransform = findQuickTransform(sanitizedText);
        const trainingExamples = getTransformationExamples();
        const manualTraining = getManualTrainingPrompt();

        const prompt = `
          You are a professional message analyzer trained on thousands of casual-to-professional message transformations.
          
          Here are some specific training examples you must follow:
          ${manualTraining}

          Here are more general examples of how casual messages should be transformed to professional ones:
          ${trainingExamples}

          Now analyze the following message comprehensively and provide a structured JSON response.
          Message: "${sanitizedText}"
          ${quickTransform ? `\nNote: If this is a short casual message, the professional version should be similar to: "${quickTransform}"` : ''}

          IMPORTANT GUIDELINES FOR REWRITTEN VERSIONS:
          - Transform casual/informal language to professional business communication
          - Convert slang, abbreviations, and informal phrases to proper professional language
          - Maintain the original intent while elevating the tone
          - For very short messages (1-3 words), expand them into complete, professional sentences
          - Examples of transformations:
            * "hi" → "Hi, I hope this message finds you well."
            * "ok" → "Understood, thank you."
            * "thanks bro" → "Thank you, I appreciate your assistance."
            * "need help" → "I would appreciate your assistance with this matter."
            * "any update?" → "I am following up to check on the status of this matter."
            * "sorry late" → "I apologize for the delayed response."
            * "leave today" → "I would like to request leave for today."

          The response must be a valid JSON object with the following fields:
          - tone: String (Polite, Neutral, or Aggressive)
          - tone_confidence: Number (0-100, percentage confidence in the tone detection)
          - sentiment_score: Number (-100 to 100, where -100 is most negative, 0 is neutral, 100 is most positive)
          - sentiment_label: String (Very Negative, Negative, Slightly Negative, Neutral, Slightly Positive, Positive, Very Positive)
          - emotional_risk: String (Low, Medium, or High)
          - formality_level: String (Very Formal, Formal, Neutral, Informal, Very Informal)
          - formality_score: Number (0-100, where 0 is very informal and 100 is very formal)
          - readability: {
              score: Number (0-100, Flesch Reading Ease score estimate),
              grade_level: String (e.g., "5th Grade", "College", "Professional"),
              description: String (e.g., "Very Easy to Read", "Fairly Difficult")
            }
          - clarity_feedback: {
              verdict: String (Clear or Unclear),
              explanation: String (Short explanation in simple language)
            }
          - risk_warning: String (Possible misunderstanding or offensive risk, in a professional warning tone)
          - risky_words: Array of Strings (words or phrases in the original message that could be problematic)
          - keywords: Array of Strings (5-8 key phrases or important terms from the message)
          - summary: String (A concise 1-2 sentence summary of the message)
          - language: {
              detected: String (detected language name, e.g., "English", "Spanish"),
              code: String (ISO 639-1 code, e.g., "en", "es"),
              confidence: Number (0-100)
            }
          - entities: Array of objects with structure { text: String, type: String } where type can be: PERSON, ORGANIZATION, LOCATION, DATE, TIME, MONEY, PRODUCT, EVENT, OTHER
          - writing_suggestions: Array of Strings (2-4 specific suggestions to improve the message)
          - rewritten_versions: {
              professional: String (Complete, formal business communication - MUST be a full sentence even for short inputs),
              friendly: String (Warm but still appropriate for work - MUST be a full sentence),
              neutral: String (Balanced, neither too formal nor too casual - MUST be a full sentence),
              assertive: String (Confident and direct while remaining respectful - MUST be a full sentence),
              empathetic: String (Understanding and supportive tone - MUST be a full sentence)
            }

          Ensure the JSON is strictly formatted and contains no additional text or markdown formatting.
        `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const responseText = response.text();
      
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      const cleanJson = jsonMatch ? jsonMatch[0] : responseText;
      
      const analysis = JSON.parse(cleanJson);

      return NextResponse.json(analysis, {
        headers: {
          "X-RateLimit-Limit": MAX_REQUESTS_PER_WINDOW.toString(),
          "X-RateLimit-Remaining": rateLimit.remaining.toString(),
          "X-Content-Type-Options": "nosniff",
          "X-Frame-Options": "DENY",
          "X-XSS-Protection": "1; mode=block",
        }
      });
    } catch (error) {
      console.error("Analysis Error:", error);
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      return NextResponse.json(
        { error: `Failed to analyze: ${errorMessage}` },
        { status: 500 }
      );
    }
}
