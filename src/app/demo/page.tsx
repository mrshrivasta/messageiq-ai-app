"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Copy, 
  ShieldAlert, 
  MessageSquare, 
  Sparkles, 
  AlertCircle,
  Loader2,
  Zap,
  Play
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

export default function DemoPage() {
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

  const loadSample = (sample: typeof sampleMessages[0]) => {
    setText(sample.text);
    setResult(null);
    toast.success(`Loaded: ${sample.label}`);
  };

  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <Badge variant="outline" className="mb-4 border-indigo-200 bg-indigo-50/50 text-indigo-600">
            Live Demo
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3">
            Try MessageIQ AI
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            See how our AI analyzes messages in real-time. Try a sample or write your own.
          </p>
        </div>

        <div className="mb-8">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-3">
            Quick samples:
          </p>
          <div className="flex flex-wrap gap-2">
            {sampleMessages.map((sample) => (
              <Button
                key={sample.label}
                variant="outline"
                size="sm"
                onClick={() => loadSample(sample)}
                className="text-sm"
              >
                <Play className="w-3 h-3 mr-2" />
                {sample.label}
              </Button>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200 dark:border-zinc-800 p-1">
            <Textarea
              placeholder="Type or paste a message here..."
              className="min-h-[200px] w-full resize-none border-none focus-visible:ring-0 text-lg p-6 bg-transparent placeholder:text-slate-400"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <div className="p-4 border-t border-slate-100 dark:border-zinc-800 flex justify-between items-center bg-slate-50/50 dark:bg-zinc-900/50 rounded-b-2xl">
              <span className="text-sm text-slate-400">{text.length} characters</span>
              <Button 
                onClick={handleAnalyze} 
                disabled={loading}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 h-12 rounded-xl"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-4 w-4" />
                    Analyze
                  </>
                )}
              </Button>
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-12 space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-slate-200 dark:border-zinc-800 shadow-sm">
                  <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 pb-4">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-indigo-600" />
                      <CardTitle className="text-sm font-medium uppercase tracking-wider text-slate-500">Tone</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Label</span>
                      <Badge className={`${
                        result.tone === 'Polite' ? 'bg-green-100 text-green-700' : 
                        result.tone === 'Aggressive' ? 'bg-red-100 text-red-700' : 
                        'bg-blue-100 text-blue-700'
                      } border-none`}>
                        {result.tone}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Risk</span>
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

                <Card className="border-slate-200 dark:border-zinc-800 shadow-sm">
                  <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 pb-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-600" />
                      <CardTitle className="text-sm font-medium uppercase tracking-wider text-slate-500">Clarity</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <Badge className={`${
                      result.clarity_feedback.verdict === 'Clear' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    } border-none mb-3`}>
                      {result.clarity_feedback.verdict}
                    </Badge>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {result.clarity_feedback.explanation}
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-slate-200 dark:border-zinc-800 shadow-sm">
                  <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 pb-4">
                    <div className="flex items-center gap-2">
                      <ShieldAlert className="w-4 h-4 text-red-600" />
                      <CardTitle className="text-sm font-medium uppercase tracking-wider text-slate-500">Warning</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="flex gap-2 p-3 rounded-lg bg-slate-50 dark:bg-zinc-900/50 border border-slate-100 dark:border-zinc-800">
                      <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {result.risk_warning}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-slate-200 dark:border-zinc-800 shadow-lg">
                <CardHeader className="border-b border-slate-100 dark:border-zinc-800">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-600" />
                    Smart Rewrites
                  </CardTitle>
                  <CardDescription>Click to copy any version</CardDescription>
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
                        <p className="text-slate-600 dark:text-slate-300 italic">
                          &quot;{result.rewritten_versions[style]}&quot;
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
    </div>
  );
}
