"use client";

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Copy, 
  ShieldAlert, 
  MessageSquare, 
  Sparkles, 
  AlertCircle,
  Loader2,
  Zap,
  CheckCircle2,
  Download,
  Share2,
  Globe,
  Tag,
  FileText,
  Users,
  MapPin,
  Calendar,
  Building,
  TrendingUp,
  AlertTriangle,
  Heart,
  Briefcase,
  Smile,
  BookOpen,
  GraduationCap,
  Lightbulb,
  Type
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";

interface Entity {
  text: string;
  type: string;
}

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
  entities: Entity[];
  writing_suggestions: string[];
  rewritten_versions: {
    professional: string;
    friendly: string;
    neutral: string;
    assertive: string;
    empathetic: string;
  };
}

const sampleMessages = [
  {
    label: "Professional Email",
    text: "I need the report by end of day. This is the third time I'm asking. Please prioritize this immediately.",
  },
  {
    label: "Friendly Request",
    text: "Hey! I was wondering if you could help me with the project whenever you get a chance. No rush at all!",
  },
  {
    label: "Customer Complaint",
    text: "I've been waiting for my order for 2 weeks now. This is completely unacceptable and I want a full refund.",
  },
];

const MAX_CHARS = 5000;

const entityIcons: Record<string, React.ReactNode> = {
  PERSON: <Users className="w-3 h-3" />,
  ORGANIZATION: <Building className="w-3 h-3" />,
  LOCATION: <MapPin className="w-3 h-3" />,
  DATE: <Calendar className="w-3 h-3" />,
  TIME: <Calendar className="w-3 h-3" />,
  MONEY: <TrendingUp className="w-3 h-3" />,
  PRODUCT: <Tag className="w-3 h-3" />,
  EVENT: <Calendar className="w-3 h-3" />,
  OTHER: <Tag className="w-3 h-3" />,
};

const rewriteIcons: Record<string, React.ReactNode> = {
  professional: <Briefcase className="w-4 h-4" />,
  friendly: <Smile className="w-4 h-4" />,
  neutral: <MessageSquare className="w-4 h-4" />,
  assertive: <Zap className="w-4 h-4" />,
  empathetic: <Heart className="w-4 h-4" />,
};

export default function DemoPage() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleAnalyze = async () => {
    if (!text.trim()) {
      toast.error("Please enter some text to analyze");
      return;
    }

    if (text.length > MAX_CHARS) {
      toast.error(`Text exceeds maximum length of ${MAX_CHARS} characters`);
      return;
    }

    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Analysis failed");
      }

      const data = await response.json();
      setResult(data);
      toast.success("Analysis complete");
      
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
    toast.success("Copied to clipboard");
  };

  const loadSample = (sample: typeof sampleMessages[0]) => {
    setText(sample.text);
    setResult(null);
    setError(null);
    toast.success(`Loaded: ${sample.label}`);
  };

  const exportResults = useCallback(() => {
    if (!result) return;
    
    const exportData = `
MessageIQ AI Analysis Report
============================
Generated: ${new Date().toLocaleString()}

ORIGINAL MESSAGE:
${text}

ANALYSIS SUMMARY:
${result.summary}

TONE ANALYSIS:
- Detected Tone: ${result.tone} (${result.tone_confidence}% confidence)
- Sentiment: ${result.sentiment_label} (Score: ${result.sentiment_score})
- Emotional Risk: ${result.emotional_risk}

CLARITY:
- Verdict: ${result.clarity_feedback.verdict}
- Explanation: ${result.clarity_feedback.explanation}

LANGUAGE:
- Detected: ${result.language.detected} (${result.language.code})
- Confidence: ${result.language.confidence}%

KEYWORDS:
${result.keywords.map(k => `- ${k}`).join('\n')}

${result.risky_words.length > 0 ? `RISKY WORDS:\n${result.risky_words.map(w => `- ${w}`).join('\n')}` : ''}

${result.entities.length > 0 ? `ENTITIES:\n${result.entities.map(e => `- ${e.text} (${e.type})`).join('\n')}` : ''}

RISK WARNING:
${result.risk_warning}

REWRITTEN VERSIONS:
Professional: ${result.rewritten_versions.professional}
Friendly: ${result.rewritten_versions.friendly}
Neutral: ${result.rewritten_versions.neutral}
Assertive: ${result.rewritten_versions.assertive}
Empathetic: ${result.rewritten_versions.empathetic}
    `.trim();

    const blob = new Blob([exportData], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `messageiq-analysis-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Report exported");
  }, [result, text]);

  const shareResults = useCallback(async () => {
    if (!result) return;
    
    const shareText = `Check out my MessageIQ AI analysis!\n\nTone: ${result.tone}\nSentiment: ${result.sentiment_label}\nSummary: ${result.summary}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: "MessageIQ AI Analysis",
          text: shareText,
          url: window.location.href,
        });
      } catch {
        copyToClipboard(shareText);
      }
    } else {
      copyToClipboard(shareText);
    }
  }, [result]);

  const highlightRiskyWords = (inputText: string, riskyWords: string[]) => {
    if (!riskyWords || riskyWords.length === 0) return inputText;
    
    let highlighted = inputText;
    riskyWords.forEach(word => {
      const regex = new RegExp(`(${word})`, 'gi');
      highlighted = highlighted.replace(regex, '<mark class="bg-red-200 dark:bg-red-900/50 px-1 rounded">$1</mark>');
    });
    return highlighted;
  };

  const getSentimentColor = (score: number) => {
    if (score >= 50) return "text-green-600";
    if (score >= 20) return "text-green-500";
    if (score >= -20) return "text-slate-500";
    if (score >= -50) return "text-orange-500";
    return "text-red-600";
  };

  const getSentimentBgColor = (score: number) => {
    if (score >= 50) return "bg-green-500";
    if (score >= 20) return "bg-green-400";
    if (score >= -20) return "bg-slate-400";
    if (score >= -50) return "bg-orange-400";
    return "bg-red-500";
  };

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-zinc-950 py-16 px-4 selection:bg-indigo-100 selection:text-indigo-700">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-indigo-50/50 dark:bg-indigo-950/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-purple-50/50 dark:bg-purple-950/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="outline" className="mb-6 px-4 py-1.5 border-indigo-200 bg-indigo-50/50 text-indigo-600 dark:bg-indigo-900/20 dark:border-indigo-800/50 backdrop-blur-sm">
              <Zap className="w-3.5 h-3.5 mr-2" />
              Interactive Playground
            </Badge>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
              Experience <span className="text-indigo-600">MessageIQ</span> AI
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Analyze your communication in real-time. Our AI evaluates tone, sentiment, detects risks, and suggests better ways to express yourself.
            </p>
          </motion.div>
        </div>

        <div className="space-y-10">
          <section>
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-indigo-600" />
                Compose Message
              </h2>
              <div className="flex gap-2 flex-wrap">
                {sampleMessages.map((sample) => (
                  <Button
                    key={sample.label}
                    variant="ghost"
                    size="sm"
                    onClick={() => loadSample(sample)}
                    className="text-xs hover:bg-indigo-50 dark:hover:bg-indigo-900/30 text-slate-500 hover:text-indigo-600 transition-colors rounded-full px-3"
                  >
                    {sample.label}
                  </Button>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-[2rem] blur opacity-10 group-hover:opacity-20 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-white dark:bg-zinc-900 rounded-[1.8rem] shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-200 dark:border-zinc-800 overflow-hidden transition-all duration-300">
                <Textarea
                  placeholder="Type or paste a message you want to analyze..."
                  className="min-h-[240px] w-full resize-none border-none focus-visible:ring-0 text-xl p-8 bg-transparent placeholder:text-slate-400 leading-relaxed"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  maxLength={MAX_CHARS}
                />
                <div className="p-6 border-t border-slate-100 dark:border-zinc-800 flex justify-between items-center bg-slate-50/30 dark:bg-zinc-900/30 flex-wrap gap-4">
                    <div className="flex items-center gap-4 flex-wrap">
                      <span className={`text-sm font-medium px-3 py-1 rounded-full ${text.length > MAX_CHARS * 0.9 ? 'bg-red-100 text-red-600 dark:bg-red-900/30' : 'bg-slate-100 dark:bg-zinc-800 text-slate-400'}`}>
                        {text.length} / {MAX_CHARS}
                      </span>
                      {text.length > 0 && (
                        <>
                          <span className="text-xs text-slate-400 px-2 py-1 bg-slate-100 dark:bg-zinc-800 rounded-full">
                            {text.trim().split(/\s+/).filter(w => w).length} words
                          </span>
                          <span className="text-xs text-slate-400 px-2 py-1 bg-slate-100 dark:bg-zinc-800 rounded-full">
                            {text.split(/[.!?]+/).filter(s => s.trim()).length} sentences
                          </span>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => { setText(""); setResult(null); setError(null); }}
                            className="text-slate-400 hover:text-red-500"
                          >
                            Clear
                          </Button>
                        </>
                      )}
                    </div>
                  <Button 
                    onClick={handleAnalyze} 
                    disabled={loading || text.length === 0}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 h-14 rounded-2xl shadow-xl shadow-indigo-200 dark:shadow-none transition-all duration-300 font-bold text-lg"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Zap className="mr-3 h-5 w-5" />
                        Analyze Now
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </motion.div>
          </section>

          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="border-slate-200 dark:border-zinc-800 rounded-3xl overflow-hidden">
                    <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 border-b border-slate-100 dark:border-zinc-800 py-4">
                      <div className="h-4 w-24 bg-slate-200 dark:bg-zinc-700 rounded animate-pulse" />
                    </CardHeader>
                    <CardContent className="pt-8 space-y-4">
                      <div className="h-8 w-20 mx-auto bg-slate-200 dark:bg-zinc-700 rounded-full animate-pulse" />
                      <div className="h-4 w-full bg-slate-100 dark:bg-zinc-800 rounded animate-pulse" />
                      <div className="h-4 w-3/4 bg-slate-100 dark:bg-zinc-800 rounded animate-pulse" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {error && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-red-500 shrink-0" />
                <div>
                  <h3 className="font-bold text-red-700 dark:text-red-400 mb-1">Analysis Failed</h3>
                  <p className="text-red-600 dark:text-red-300">{error}</p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="mt-4 border-red-200 text-red-600 hover:bg-red-50"
                    onClick={handleAnalyze}
                  >
                    Try Again
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          <AnimatePresence>
            {result && !loading && (
              <motion.div
                ref={resultRef}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="space-y-8"
              >
                <div className="flex justify-end gap-3">
                  <Button variant="outline" size="sm" onClick={exportResults} className="rounded-full">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                  <Button variant="outline" size="sm" onClick={shareResults} className="rounded-full">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>

                <Card className="border-slate-200 dark:border-zinc-800 rounded-3xl overflow-hidden">
                  <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border-b border-slate-100 dark:border-zinc-800 py-6">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-indigo-600" />
                      <CardTitle className="text-lg">Summary</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                      {result.summary}
                    </p>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="border-slate-200 dark:border-zinc-800 shadow-sm rounded-3xl overflow-hidden hover:shadow-md transition-shadow">
                    <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 border-b border-slate-100 dark:border-zinc-800 py-4">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-blue-600" />
                        <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-500">Tone</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-4">
                      <div className="flex flex-col items-center justify-center">
                        <Badge className={`text-lg px-6 py-2 rounded-2xl ${
                          result.tone === 'Polite' ? 'bg-green-100 text-green-700 dark:bg-green-900/30' : 
                          result.tone === 'Aggressive' ? 'bg-red-100 text-red-700 dark:bg-red-900/30' : 
                          'bg-blue-100 text-blue-700 dark:bg-blue-900/30'
                        } border-none shadow-sm`}>
                          {result.tone}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-slate-500">
                          <span>Confidence</span>
                          <span className="font-bold">{result.tone_confidence}%</span>
                        </div>
                        <Progress value={result.tone_confidence} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-slate-200 dark:border-zinc-800 shadow-sm rounded-3xl overflow-hidden hover:shadow-md transition-shadow">
                    <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 border-b border-slate-100 dark:border-zinc-800 py-4">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-purple-600" />
                        <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-500">Sentiment</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-4">
                      <div className="text-center">
                        <div className={`text-4xl font-black ${getSentimentColor(result.sentiment_score)}`}>
                          {result.sentiment_score > 0 ? '+' : ''}{result.sentiment_score}
                        </div>
                        <div className="text-sm text-slate-500 mt-1">{result.sentiment_label}</div>
                      </div>
                      <div className="relative h-3 bg-slate-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div 
                          className={`absolute top-0 h-full ${getSentimentBgColor(result.sentiment_score)} transition-all rounded-full`}
                          style={{ 
                            left: '50%',
                            width: `${Math.abs(result.sentiment_score) / 2}%`,
                            transform: result.sentiment_score < 0 ? 'translateX(-100%)' : 'none'
                          }}
                        />
                        <div className="absolute top-0 left-1/2 w-0.5 h-full bg-slate-300 dark:bg-zinc-600" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-slate-200 dark:border-zinc-800 shadow-sm rounded-3xl overflow-hidden hover:shadow-md transition-shadow">
                    <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 border-b border-slate-100 dark:border-zinc-800 py-4">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-amber-600" />
                        <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-500">Clarity</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6 text-center">
                      <Badge className={`text-lg px-6 py-2 rounded-2xl ${
                        result.clarity_feedback.verdict === 'Clear' ? 'bg-green-100 text-green-700 dark:bg-green-900/30' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30'
                      } border-none mb-4 shadow-sm`}>
                        {result.clarity_feedback.verdict}
                      </Badge>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {result.clarity_feedback.explanation}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-slate-200 dark:border-zinc-800 shadow-sm rounded-3xl overflow-hidden hover:shadow-md transition-shadow">
                    <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 border-b border-slate-100 dark:border-zinc-800 py-4">
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-cyan-600" />
                        <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-500">Language</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6 text-center space-y-3">
                      <div className="text-2xl font-bold text-slate-900 dark:text-white">
                        {result.language.detected}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {result.language.code.toUpperCase()}
                      </Badge>
                      <div className="space-y-1">
                        <div className="text-xs text-slate-500">Confidence: {result.language.confidence}%</div>
                        <Progress value={result.language.confidence} className="h-1" />
                      </div>
                    </CardContent>
                    </Card>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="border-slate-200 dark:border-zinc-800 shadow-sm rounded-3xl overflow-hidden hover:shadow-md transition-shadow">
                      <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 border-b border-slate-100 dark:border-zinc-800 py-4">
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-emerald-600" />
                          <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-500">Readability</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-6 space-y-4">
                        <div className="text-center">
                          <div className="text-4xl font-black text-emerald-600">
                            {result.readability?.score || 0}
                          </div>
                          <div className="text-sm text-slate-500 mt-1">Flesch Score</div>
                        </div>
                        <div className="flex items-center justify-center gap-2">
                          <GraduationCap className="w-4 h-4 text-slate-400" />
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                            {result.readability?.grade_level || "N/A"}
                          </span>
                        </div>
                        <div className="text-center">
                          <Badge variant="outline" className="text-xs">
                            {result.readability?.description || "Analysis pending"}
                          </Badge>
                        </div>
                        <Progress value={result.readability?.score || 0} className="h-2" />
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-zinc-800 shadow-sm rounded-3xl overflow-hidden hover:shadow-md transition-shadow">
                      <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 border-b border-slate-100 dark:border-zinc-800 py-4">
                        <div className="flex items-center gap-2">
                          <Type className="w-4 h-4 text-violet-600" />
                          <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-500">Formality</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-6 space-y-4">
                        <div className="text-center">
                          <Badge className={`text-lg px-6 py-2 rounded-2xl border-none shadow-sm ${
                            result.formality_level?.includes('Formal') ? 'bg-violet-100 text-violet-700 dark:bg-violet-900/30' :
                            result.formality_level?.includes('Informal') ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30' :
                            'bg-slate-100 text-slate-700 dark:bg-slate-900/30'
                          }`}>
                            {result.formality_level || "Neutral"}
                          </Badge>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs text-slate-500">
                            <span>Informal</span>
                            <span>Formal</span>
                          </div>
                          <div className="relative h-3 bg-slate-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                            <div 
                              className="absolute top-0 left-0 h-full bg-gradient-to-r from-orange-400 via-slate-400 to-violet-500 rounded-full"
                              style={{ width: '100%' }}
                            />
                            <div 
                              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white dark:bg-zinc-900 border-2 border-violet-500 rounded-full shadow-md transition-all"
                              style={{ left: `calc(${result.formality_score || 50}% - 8px)` }}
                            />
                          </div>
                          <div className="text-center text-xs text-slate-500">
                            Score: {result.formality_score || 50}/100
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {result.writing_suggestions && result.writing_suggestions.length > 0 && (
                    <Card className="border-amber-200 dark:border-amber-900/50 shadow-sm rounded-3xl overflow-hidden bg-amber-50/50 dark:bg-amber-950/10">
                      <CardHeader className="bg-amber-50 dark:bg-amber-950/20 border-b border-amber-100 dark:border-amber-900/30 py-4">
                        <div className="flex items-center gap-2">
                          <Lightbulb className="w-4 h-4 text-amber-600" />
                          <CardTitle className="text-xs font-bold uppercase tracking-widest text-amber-600">Writing Suggestions</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="p-6">
                        <ul className="space-y-3">
                          {result.writing_suggestions.map((suggestion, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <div className="w-6 h-6 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0 mt-0.5">
                                <span className="text-xs font-bold text-amber-600">{i + 1}</span>
                              </div>
                              <p className="text-slate-700 dark:text-slate-300">{suggestion}</p>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  )}

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="border-slate-200 dark:border-zinc-800 shadow-sm rounded-3xl overflow-hidden">
                    <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 border-b border-slate-100 dark:border-zinc-800 py-4">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-indigo-600" />
                        <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-500">Keywords</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="flex flex-wrap gap-2">
                        {result.keywords.map((keyword, i) => (
                          <Badge 
                            key={i} 
                            variant="outline" 
                            className="px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 cursor-pointer hover:bg-indigo-100 transition-colors"
                            onClick={() => copyToClipboard(keyword)}
                          >
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {result.entities && result.entities.length > 0 && (
                    <Card className="border-slate-200 dark:border-zinc-800 shadow-sm rounded-3xl overflow-hidden">
                      <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 border-b border-slate-100 dark:border-zinc-800 py-4">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-green-600" />
                          <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-500">Entities (NER)</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="p-6">
                        <div className="flex flex-wrap gap-2">
                          {result.entities.map((entity, i) => (
                            <Badge 
                              key={i} 
                              variant="outline" 
                              className="px-3 py-1.5 rounded-full flex items-center gap-1.5"
                            >
                              {entityIcons[entity.type] || entityIcons.OTHER}
                              <span>{entity.text}</span>
                              <span className="text-[10px] opacity-60">{entity.type}</span>
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>

                {result.risky_words && result.risky_words.length > 0 && (
                  <Card className="border-red-200 dark:border-red-900/50 shadow-sm rounded-3xl overflow-hidden bg-red-50/50 dark:bg-red-950/10">
                    <CardHeader className="bg-red-50 dark:bg-red-950/20 border-b border-red-100 dark:border-red-900/30 py-4">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-600" />
                        <CardTitle className="text-xs font-bold uppercase tracking-widest text-red-600">Risky Words Detected</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {result.risky_words.map((word, i) => (
                          <Badge 
                            key={i} 
                            className="px-3 py-1.5 rounded-full bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300 border-none"
                          >
                            {word}
                          </Badge>
                        ))}
                      </div>
                      <div className="p-4 bg-white dark:bg-zinc-900 rounded-xl border border-red-100 dark:border-red-900/30">
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2 font-medium">Your message with highlights:</p>
                        <p 
                          className="text-slate-700 dark:text-slate-300"
                          dangerouslySetInnerHTML={{ __html: highlightRiskyWords(text, result.risky_words) }}
                        />
                      </div>
                    </CardContent>
                  </Card>
                )}

                <Card className="border-slate-200 dark:border-zinc-800 shadow-sm rounded-3xl overflow-hidden">
                  <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 border-b border-slate-100 dark:border-zinc-800 py-4">
                    <div className="flex items-center gap-2">
                      <ShieldAlert className="w-4 h-4 text-red-600" />
                      <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-500">Risk Warning</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="flex gap-3 p-4 rounded-2xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20">
                      <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                      <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                        {result.risk_warning}
                      </p>
                    </div>
                    <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-50 dark:border-zinc-800">
                      <span className="text-sm text-slate-500">Emotional Risk Level</span>
                      <Badge variant="outline" className={`rounded-full px-4 ${
                        result.emotional_risk === 'Low' ? 'border-green-200 text-green-600 bg-green-50 dark:bg-green-950/30' : 
                        result.emotional_risk === 'High' ? 'border-red-200 text-red-600 bg-red-50 dark:bg-red-950/30' : 
                        'border-yellow-200 text-yellow-600 bg-yellow-50 dark:bg-yellow-950/30'
                      }`}>
                        {result.emotional_risk}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-slate-200 dark:border-zinc-800 shadow-xl rounded-[2.5rem] overflow-hidden">
                  <CardHeader className="border-b border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div>
                        <CardTitle className="text-2xl font-black flex items-center gap-3">
                          <Sparkles className="w-6 h-6 text-indigo-600 animate-pulse" />
                          Smart Rewrites
                        </CardTitle>
                        <CardDescription className="text-base mt-1">AI-suggested improvements in 5 different tones</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-zinc-800">
                      {(Object.keys(result.rewritten_versions) as Array<keyof typeof result.rewritten_versions>).map((style) => (
                        <div key={style} className="p-6 space-y-4 hover:bg-slate-50/50 dark:hover:bg-zinc-900/30 transition-all duration-300 group">
                          <div className="flex justify-between items-center">
                            <Badge variant="outline" className="text-[10px] font-black uppercase tracking-[0.15em] px-2 py-1 bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-800 flex items-center gap-1.5">
                              {rewriteIcons[style]}
                              {style}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 rounded-full text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300"
                              onClick={() => copyToClipboard(result.rewritten_versions[style])}
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                          </div>
                          <div className="relative">
                            <div className="absolute -left-3 top-0 bottom-0 w-0.5 bg-indigo-600/20 rounded-full group-hover:bg-indigo-600 transition-colors duration-300" />
                            <p className="text-sm text-slate-700 dark:text-slate-300 font-medium italic pl-3 leading-relaxed line-clamp-4">
                              &quot;{result.rewritten_versions[style]}&quot;
                            </p>
                          </div>
                          <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Click to copy
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {!result && !loading && !error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center">
                <MessageSquare className="w-12 h-12 text-slate-300 dark:text-zinc-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-400 dark:text-zinc-500 mb-2">
                No Analysis Yet
              </h3>
              <p className="text-slate-400 dark:text-zinc-500 max-w-md mx-auto">
                Enter a message above and click &quot;Analyze Now&quot; to see AI-powered insights about your communication.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
