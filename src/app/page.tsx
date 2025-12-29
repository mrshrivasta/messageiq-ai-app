"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, 
  Copy, 
  Check, 
  ShieldAlert, 
  MessageSquare, 
  Sparkles, 
  AlertCircle,
  Loader2,
  Zap,
  Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface AnalysisResult {
  tone: string;
  emotional_risk: string;
  clarity_feedback: {
    verdict: string;
    explanation: string;
  };
  risk_warning: string;
  rewritten_versions: {
    professional: string;
    friendly: string;
    neutral: string;
  };
}

export default function MessageIQPage() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async () => {
    if (!text.trim()) {
      toast.error("Please enter some text to analyze");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) throw new Error("Analysis failed");

      const data = await response.json();
      setResult(data);
      toast.success("Analysis complete");
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
    toast.success("Copied to clipboard");
  };

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-zinc-950 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Hero Section */}
      <section className="pt-20 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="outline" className="px-3 py-1 mb-4 border-indigo-200 bg-indigo-50/50 text-indigo-600 dark:border-indigo-900 dark:bg-indigo-950/30 dark:text-indigo-400">
              Powered by Google Gemini
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              MessageIQ <span className="text-indigo-600">AI</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Smarter, Safer, Clearer Communication with AI
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Analysis Input */}
      <section className="px-4 pb-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative"
          >
            <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200 dark:border-zinc-800 p-1">
              <Textarea
                placeholder="Paste your message, email, or post here..."
                className="min-h-[240px] w-full resize-none border-none focus-visible:ring-0 text-lg p-6 bg-transparent placeholder:text-slate-400"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <div className="p-4 border-t border-slate-100 dark:border-zinc-800 flex justify-between items-center bg-slate-50/50 dark:bg-zinc-900/50 rounded-b-2xl">
                <span className="text-sm text-slate-400">{text.length} characters</span>
                <Button 
                  onClick={handleAnalyze} 
                  disabled={loading}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 h-12 rounded-xl transition-all shadow-lg shadow-indigo-200 dark:shadow-none"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Zap className="mr-2 h-4 w-4" />
                      Analyze Message
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Results Section */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="mt-12 space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Tone Analysis */}
                  <Card className="border-slate-200 dark:border-zinc-800 shadow-sm overflow-hidden group">
                    <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 pb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <MessageSquare className="w-4 h-4 text-indigo-600" />
                        <CardTitle className="text-sm font-medium uppercase tracking-wider text-slate-500">Tone Analysis</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500">Tone Label</span>
                        <Badge className={`${
                          result.tone === 'Polite' ? 'bg-green-100 text-green-700' : 
                          result.tone === 'Aggressive' ? 'bg-red-100 text-red-700' : 
                          'bg-blue-100 text-blue-700'
                        } border-none`}>
                          {result.tone}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500">Emotional Risk</span>
                        <Badge variant="outline" className={`${
                          result.emotional_risk === 'Low' ? 'border-green-200 text-green-600' : 
                          result.emotional_risk === 'High' ? 'border-red-200 text-red-600' : 
                          'border-yellow-200 text-yellow-600'
                        }`}>
                          {result.emotional_risk}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Clarity Assessment */}
                  <Card className="border-slate-200 dark:border-zinc-800 shadow-sm overflow-hidden">
                    <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 pb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-amber-600" />
                        <CardTitle className="text-sm font-medium uppercase tracking-wider text-slate-500">Clarity Verdict</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <div className="mb-3">
                        <Badge className={`${
                          result.clarity_feedback.verdict === 'Clear' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                        } border-none`}>
                          {result.clarity_feedback.verdict}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {result.clarity_feedback.explanation}
                      </p>
                    </CardContent>
                  </Card>

                  {/* Risk Warning */}
                  <Card className="border-slate-200 dark:border-zinc-800 shadow-sm overflow-hidden md:col-span-2 lg:col-span-1">
                    <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 pb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <ShieldAlert className="w-4 h-4 text-red-600" />
                        <CardTitle className="text-sm font-medium uppercase tracking-wider text-slate-500">Risk Warning</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <div className="flex gap-3 p-3 rounded-lg bg-slate-50 dark:bg-zinc-900/50 border border-slate-100 dark:border-zinc-800">
                        <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {result.risk_warning}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Smart Rewrites */}
                <Card className="border-slate-200 dark:border-zinc-800 shadow-lg shadow-slate-200/40 dark:shadow-none overflow-hidden">
                  <CardHeader className="border-b border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-indigo-600" />
                      Smart Rewrites
                    </CardTitle>
                    <CardDescription>Optimized versions for different contexts</CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 dark:divide-zinc-800">
                      {(Object.keys(result.rewritten_versions) as Array<keyof typeof result.rewritten_versions>).map((style) => (
                        <div key={style} className="p-6 space-y-4 hover:bg-slate-50/50 dark:hover:bg-zinc-900/30 transition-colors group">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{style}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-slate-400 group-hover:text-indigo-600"
                              onClick={() => copyToClipboard(result.rewritten_versions[style])}
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                          </div>
                          <p className="text-slate-600 dark:text-slate-300 italic leading-relaxed">
                            "{result.rewritten_versions[style]}"
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200 dark:border-zinc-800">
        <div className="max-w-4xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© 2025 MessageIQ AI. Professional Communication Analysis.</p>
        </div>
      </footer>
    </div>
  );
}
