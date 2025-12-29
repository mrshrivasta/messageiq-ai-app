interface AnalysisResult {
  tone: string;
  tone_confidence: number;
  sentiment_score: number;
  sentiment_label: string;
  emotional_risk: string;
  formality_level: string;
  formality_score: number;
  readability: {
    score: number;
    grade_level: string;
    description: string;
  };
  clarity_feedback: {
    verdict: string;
    explanation: string;
  };
  risk_warning: string;
  risky_words: string[];
  keywords: string[];
  summary: string;
  language: {
    detected: string;
    code: string;
    confidence: number;
  };
  entities: { text: string; type: string }[];
  writing_suggestions: string[];
  rewritten_versions: {
    professional: string;
    friendly: string;
    neutral: string;
    assertive: string;
    empathetic: string;
  };
}

const riskyWordPatterns = [
  "stupid", "idiot", "dumb", "hate", "angry", "annoyed", "frustrated",
  "terrible", "awful", "worst", "never", "always", "demand", "immediately",
  "unacceptable", "ridiculous", "incompetent", "useless", "pathetic",
  "asap", "urgent", "now", "disappointed", "upset"
];

const informalPatterns = [
  "gonna", "wanna", "gotta", "kinda", "sorta", "dunno", "lemme",
  "u", "ur", "r", "y", "k", "ok", "lol", "lmao", "omg", "wtf",
  "bro", "dude", "man", "hey", "yo", "sup", "nope", "yep", "yeah",
  "cuz", "tho", "tho", "thru", "pls", "plz", "thx", "ty", "np"
];

const politePatterns = [
  "please", "thank", "appreciate", "grateful", "kindly", "would you",
  "could you", "if possible", "at your convenience", "hope", "respect"
];

const aggressivePatterns = [
  "demand", "must", "need this now", "unacceptable", "disappointed",
  "frustrated", "angry", "terrible", "worst", "never again", "refund",
  "complaint", "third time", "last time", "final warning"
];

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(w => w.length > 0).length;
}

function countSentences(text: string): number {
  return text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
}

function calculateFleschScore(text: string): number {
  const words = countWords(text);
  const sentences = countSentences(text) || 1;
  const syllables = text.toLowerCase().replace(/[^a-z]/g, "").length * 0.4;
  const score = 206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / words);
  return Math.max(0, Math.min(100, Math.round(score)));
}

function getGradeLevel(score: number): string {
  if (score >= 90) return "5th Grade";
  if (score >= 80) return "6th Grade";
  if (score >= 70) return "7th Grade";
  if (score >= 60) return "8th-9th Grade";
  if (score >= 50) return "10th-12th Grade";
  if (score >= 30) return "College";
  return "Professional";
}

function getReadabilityDescription(score: number): string {
  if (score >= 90) return "Very Easy to Read";
  if (score >= 80) return "Easy to Read";
  if (score >= 70) return "Fairly Easy";
  if (score >= 60) return "Standard";
  if (score >= 50) return "Fairly Difficult";
  if (score >= 30) return "Difficult";
  return "Very Difficult";
}

function detectTone(text: string): { tone: string; confidence: number } {
  const lower = text.toLowerCase();
  let politeScore = 0;
  let aggressiveScore = 0;

  politePatterns.forEach(p => {
    if (lower.includes(p)) politeScore += 10;
  });

  aggressivePatterns.forEach(p => {
    if (lower.includes(p)) aggressiveScore += 15;
  });

  if (text.includes("!") && text.split("!").length > 2) aggressiveScore += 10;
  if (text === text.toUpperCase() && text.length > 10) aggressiveScore += 20;

  if (aggressiveScore > politeScore && aggressiveScore > 15) {
    return { tone: "Aggressive", confidence: Math.min(95, 60 + aggressiveScore) };
  }
  if (politeScore > aggressiveScore && politeScore > 10) {
    return { tone: "Polite", confidence: Math.min(95, 60 + politeScore) };
  }
  return { tone: "Neutral", confidence: 70 };
}

function detectSentiment(text: string): { score: number; label: string } {
  const lower = text.toLowerCase();
  let score = 0;

  const positiveWords = ["thank", "appreciate", "great", "good", "excellent", "wonderful", "happy", "love", "helpful", "amazing"];
  const negativeWords = ["bad", "terrible", "awful", "hate", "angry", "disappointed", "frustrated", "worst", "never", "problem"];

  positiveWords.forEach(w => { if (lower.includes(w)) score += 15; });
  negativeWords.forEach(w => { if (lower.includes(w)) score -= 15; });

  score = Math.max(-100, Math.min(100, score));

  let label = "Neutral";
  if (score >= 50) label = "Very Positive";
  else if (score >= 20) label = "Positive";
  else if (score > 0) label = "Slightly Positive";
  else if (score <= -50) label = "Very Negative";
  else if (score <= -20) label = "Negative";
  else if (score < 0) label = "Slightly Negative";

  return { score, label };
}

function detectFormality(text: string): { level: string; score: number } {
  const lower = text.toLowerCase();
  let score = 50;

  informalPatterns.forEach(p => {
    const regex = new RegExp(`\\b${p}\\b`, "i");
    if (regex.test(lower)) score -= 8;
  });

  if (lower.includes("dear") || lower.includes("sincerely") || lower.includes("regards")) score += 15;
  if (lower.includes("please") || lower.includes("kindly")) score += 10;
  if (text.match(/[.!?]$/)) score += 5;

  score = Math.max(0, Math.min(100, score));

  let level = "Neutral";
  if (score >= 80) level = "Very Formal";
  else if (score >= 60) level = "Formal";
  else if (score >= 40) level = "Neutral";
  else if (score >= 20) level = "Informal";
  else level = "Very Informal";

  return { level, score };
}

function findRiskyWords(text: string): string[] {
  const lower = text.toLowerCase();
  const found: string[] = [];
  
  riskyWordPatterns.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, "i");
    if (regex.test(lower)) found.push(word);
  });

  return found;
}

function extractKeywords(text: string): string[] {
  const words = text.toLowerCase().replace(/[^a-z\s]/g, "").split(/\s+/);
  const stopWords = new Set(["the", "a", "an", "is", "are", "was", "were", "be", "been", "being", "have", "has", "had", "do", "does", "did", "will", "would", "could", "should", "may", "might", "must", "shall", "can", "need", "dare", "ought", "used", "to", "of", "in", "for", "on", "with", "at", "by", "from", "as", "into", "through", "during", "before", "after", "above", "below", "between", "under", "again", "further", "then", "once", "here", "there", "when", "where", "why", "how", "all", "each", "few", "more", "most", "other", "some", "such", "no", "nor", "not", "only", "own", "same", "so", "than", "too", "very", "just", "and", "but", "if", "or", "because", "until", "while", "although", "though", "i", "me", "my", "we", "our", "you", "your", "he", "him", "his", "she", "her", "it", "its", "they", "them", "their", "this", "that", "these", "those"]);
  
  const wordCount = new Map<string, number>();
  words.forEach(w => {
    if (w.length > 3 && !stopWords.has(w)) {
      wordCount.set(w, (wordCount.get(w) || 0) + 1);
    }
  });

  return Array.from(wordCount.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([word]) => word);
}

function generateSummary(text: string): string {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim());
  if (sentences.length === 0) return "A brief message.";
  if (sentences.length === 1) return sentences[0].trim() + ".";
  return sentences.slice(0, 2).map(s => s.trim()).join(". ") + ".";
}

function detectEmotionalRisk(text: string, sentiment: number, tone: string): string {
  if (tone === "Aggressive" || sentiment <= -50) return "High";
  if (sentiment <= -20 || findRiskyWords(text).length > 2) return "Medium";
  return "Low";
}

function generateRewrittenVersions(text: string): {
  professional: string;
  friendly: string;
  neutral: string;
  assertive: string;
  empathetic: string;
} {
  const lower = text.toLowerCase().trim();
  
  const shortMessageRewrites: Record<string, { professional: string; friendly: string; neutral: string; assertive: string; empathetic: string }> = {
    "hi": {
      professional: "Hello, I hope this message finds you well.",
      friendly: "Hi there! Hope you're having a great day!",
      neutral: "Hello, how are you?",
      assertive: "Hello. I wanted to reach out to you.",
      empathetic: "Hi, I hope everything is going well for you."
    },
    "hello": {
      professional: "Hello, I hope this message finds you well.",
      friendly: "Hello! Great to connect with you!",
      neutral: "Hello, how are you doing?",
      assertive: "Hello. I'd like to discuss something with you.",
      empathetic: "Hello, I hope you're having a wonderful day."
    },
    "hey": {
      professional: "Hello, I hope you are doing well.",
      friendly: "Hey! How's it going?",
      neutral: "Hi, how are you?",
      assertive: "Hello. I need to speak with you.",
      empathetic: "Hi there, hope all is well with you."
    },
    "ok": {
      professional: "Understood, thank you for the information.",
      friendly: "Got it, thanks!",
      neutral: "Acknowledged.",
      assertive: "Understood. I will proceed accordingly.",
      empathetic: "Thank you, I understand."
    },
    "thanks": {
      professional: "Thank you for your assistance. I greatly appreciate it.",
      friendly: "Thanks so much! You're the best!",
      neutral: "Thank you for your help.",
      assertive: "Thank you. Your help was essential.",
      empathetic: "Thank you so much, I really appreciate your kindness."
    },
    "sorry": {
      professional: "I sincerely apologize for any inconvenience caused.",
      friendly: "I'm really sorry about that!",
      neutral: "I apologize for the situation.",
      assertive: "I apologize. Let me make this right.",
      empathetic: "I'm truly sorry, and I understand how this may have affected you."
    }
  };

  if (shortMessageRewrites[lower]) {
    return shortMessageRewrites[lower];
  }

  const cleaned = text.replace(/\b(gonna|wanna|gotta)\b/gi, match => {
    if (match.toLowerCase() === "gonna") return "going to";
    if (match.toLowerCase() === "wanna") return "want to";
    return "got to";
  }).replace(/\b(u|ur)\b/gi, match => {
    if (match.toLowerCase() === "u") return "you";
    return "your";
  }).replace(/\b(pls|plz)\b/gi, "please")
    .replace(/\b(thx|ty)\b/gi, "thank you")
    .replace(/\b(bro|dude)\b/gi, "")
    .trim();

  const base = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  const withPeriod = base.endsWith(".") || base.endsWith("!") || base.endsWith("?") ? base : base + ".";

  return {
    professional: `I would like to communicate the following: ${withPeriod}`,
    friendly: `Just wanted to say: ${withPeriod} Hope that helps!`,
    neutral: withPeriod,
    assertive: `Please note: ${withPeriod}`,
    empathetic: `I understand, and ${withPeriod.charAt(0).toLowerCase() + withPeriod.slice(1)}`
  };
}

function generateWritingSuggestions(text: string, formality: number, riskyWords: string[]): string[] {
  const suggestions: string[] = [];

  if (formality < 40) {
    suggestions.push("Consider using more formal language for professional contexts.");
  }

  if (riskyWords.length > 0) {
    suggestions.push(`Consider replacing potentially negative words like "${riskyWords[0]}" with more neutral alternatives.`);
  }

  if (!text.match(/[.!?]$/)) {
    suggestions.push("End your message with proper punctuation.");
  }

  if (text === text.toUpperCase() && text.length > 5) {
    suggestions.push("Avoid using all caps as it can be perceived as shouting.");
  }

  if (countWords(text) < 5) {
    suggestions.push("Consider expanding your message to provide more context.");
  }

  if (suggestions.length === 0) {
    suggestions.push("Your message is well-constructed. Consider adding a greeting or closing for added professionalism.");
  }

  return suggestions.slice(0, 4);
}

export function analyzeMessage(text: string): AnalysisResult {
  const { tone, confidence: toneConfidence } = detectTone(text);
  const { score: sentimentScore, label: sentimentLabel } = detectSentiment(text);
  const { level: formalityLevel, score: formalityScore } = detectFormality(text);
  const riskyWords = findRiskyWords(text);
  const fleschScore = calculateFleschScore(text);

  return {
    tone,
    tone_confidence: toneConfidence,
    sentiment_score: sentimentScore,
    sentiment_label: sentimentLabel,
    emotional_risk: detectEmotionalRisk(text, sentimentScore, tone),
    formality_level: formalityLevel,
    formality_score: formalityScore,
    readability: {
      score: fleschScore,
      grade_level: getGradeLevel(fleschScore),
      description: getReadabilityDescription(fleschScore)
    },
    clarity_feedback: {
      verdict: countWords(text) >= 3 ? "Clear" : "Unclear",
      explanation: countWords(text) >= 3 
        ? "The message conveys its intent adequately."
        : "The message is too brief to fully convey its intent."
    },
    risk_warning: riskyWords.length > 0 
      ? `This message contains words that may be perceived negatively: ${riskyWords.join(", ")}. Consider revising.`
      : "No significant risks detected in this message.",
    risky_words: riskyWords,
    keywords: extractKeywords(text),
    summary: generateSummary(text),
    language: {
      detected: "English",
      code: "en",
      confidence: 95
    },
    entities: [],
    writing_suggestions: generateWritingSuggestions(text, formalityScore, riskyWords),
    rewritten_versions: generateRewrittenVersions(text)
  };
}
