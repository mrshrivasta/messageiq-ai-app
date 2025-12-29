import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (!text) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
      Analyze the following message and provide a structured JSON response.
      Message: "${text}"

      The response must be a valid JSON object with the following fields:
      - tone: String (Polite, Neutral, or Aggressive)
      - emotional_risk: String (Low, Medium, or High)
      - clarity_feedback: {
          verdict: String (Clear or Unclear),
          explanation: String (Short explanation in simple language)
        }
      - risk_warning: String (Possible misunderstanding or offensive risk, in a professional warning tone)
      - rewritten_versions: {
          professional: String,
          friendly: String,
          neutral: String
        }

      Ensure the JSON is strictly formatted and contains no additional text or markdown formatting.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text();
    
    // Extract JSON from response (sometimes Gemini adds markdown code blocks)
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    const cleanJson = jsonMatch ? jsonMatch[0] : responseText;
    
    const analysis = JSON.parse(cleanJson);

    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return NextResponse.json(
      { error: "Failed to analyze message. Please try again." },
      { status: 500 }
    );
  }
}
