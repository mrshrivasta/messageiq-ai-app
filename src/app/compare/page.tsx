"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  ArrowLeftRight, 
  Loader2, 
  MessageSquare,
  Zap,
  TrendingUp,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";

interface AnalysisResult {
  tone: string;
  tone_confidence: number;
  sentiment_score: number;
  sentiment_label: string;
  emotional_risk: string;
  summary: string;
  keywords: string[];
}

export default function ComparePage() {
  const [text1, setText1] = useState("");
  const [text2, setText2] = useState("");
  const [result1, setResult1] = useState<AnalysisResult | null>(null);
  const [result2, setResult2] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const analyze = async (text: string): Promise<AnalysisResult | null> => {
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    if (!response.ok) throw new Error("Analysis failed");
    return response.json();
  };

  const handleCompare = async () => {
    if (!text1.trim() || !text2.trim()) {
      toast.error("Please enter both messages to compare");
      return;
    }

    setLoading(true);
    setResult1(null);
    setResult2(null);

    try {
      const [r1, r2] = await Promise.all([analyze(text1), analyze(text2)]);
      setResult1(r1);
      setResult2(r2);
      toast.success("Comparison complete!");
    } catch {
      toast.error("Failed to analyze messages");
    } finally {
      setLoading(false);
    }
  };

  const getToneColor = (tone: string) => {
    switch (tone?.toLowerCase()) {
      case 'polite': return 'bg-green-100 text-green-700 dark:bg-green-900/30';
      case 'aggressive': return 'bg-red-100 text-red-700 dark:bg-red-900/30';
      default: return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30';
    }
  };

  const getSentimentColor = (score: number) => {
    if (score >= 50) return "text-green-600";
    if (score >= 0) return "text-blue-600";
    if (score >= -50) return "text-orange-600";
    return "text-red-600";
  };

  const getRiskColor = (risk: string) => {
    switch (risk?.toLowerCase()) {
      case 'low': return 'border-green-200 text-green-600 bg-green-50';
      case 'high': return 'border-red-200 text-red-600 bg-red-50';
      default: return 'border-amber-200 text-amber-600 bg-amber-50';
    }
  };

  const ResultCard = ({ result, label }: { result: AnalysisResult | null; label: string }) => (
    <Card className="border-slate-200 dark:border-zinc-800 rounded-2xl">
      <CardHeader className="bg-slate-50 dark:bg-zinc-900 border-b border-slate-100 dark:border-zinc-800">
        <CardTitle className="text-sm font-medium text-slate-500">{label}</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        {result ? (
          <div className="space-y-6">
            <div className="text-center">
              <Badge className={`text-lg px-4 py-2 ${getToneColor(result.tone)}`}>
                {result.tone}
              </Badge>
              <div className="mt-2 text-sm text-slate-500">
                {result.tone_confidence}% confident
              </div>
              <Progress value={result.tone_confidence} className="h-1.5 mt-2" />
            </div>

            <div className="text-center">
              <div className={`text-4xl font-black ${getSentimentColor(result.sentiment_score)}`}>
                {result.sentiment_score > 0 ? '+' : ''}{result.sentiment_score}
              </div>
              <div className="text-sm text-slate-500 mt-1">{result.sentiment_label}</div>
            </div>

            <div className="flex justify-center">
              <Badge variant="outline" className={getRiskColor(result.emotional_risk)}>
                <AlertCircle className="w-3 h-3 mr-1" />
                {result.emotional_risk} Risk
              </Badge>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-zinc-800">
              <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3">
                {result.summary}
              </p>
            </div>

            {result.keywords && result.keywords.length > 0 && (
              <div className="flex flex-wrap gap-1 justify-center">
                {result.keywords.slice(0, 5).map((kw, i) => (
                  <Badge key={i} variant="outline" className="text-xs">
                    {kw}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-400">
            <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">Results will appear here</p>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-zinc-950 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center">
            <ArrowLeftRight className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Compare Messages
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Analyze two messages side-by-side to see which one communicates better.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Message A
            </label>
            <Textarea
              placeholder="Enter your first message..."
              className="min-h-[150px] resize-none rounded-xl"
              value={text1}
              onChange={(e) => setText1(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Message B
            </label>
            <Textarea
              placeholder="Enter your second message..."
              className="min-h-[150px] resize-none rounded-xl"
              value={text2}
              onChange={(e) => setText2(e.target.value)}
            />
          </div>
        </div>

        <div className="text-center mb-12">
          <Button
            onClick={handleCompare}
            disabled={loading || !text1.trim() || !text2.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-12 h-14 rounded-xl text-lg"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Comparing...
              </>
            ) : (
              <>
                <Zap className="mr-2 h-5 w-5" />
                Compare Messages
              </>
            )}
          </Button>
        </div>

        {(result1 || result2 || loading) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            <ResultCard result={result1} label="Message A Results" />
            <ResultCard result={result2} label="Message B Results" />
          </motion.div>
        )}

        {result1 && result2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8"
          >
            <Card className="border-indigo-200 dark:border-indigo-900 bg-indigo-50 dark:bg-indigo-950/30 rounded-2xl">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-indigo-900 dark:text-indigo-300 mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Comparison Summary
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Better Tone</div>
                    <Badge className={result1.tone === 'Polite' && result2.tone !== 'Polite' ? 'bg-green-500 text-white' : result2.tone === 'Polite' && result1.tone !== 'Polite' ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-700'}>
                      {result1.tone === 'Polite' && result2.tone !== 'Polite' ? 'Message A' : result2.tone === 'Polite' && result1.tone !== 'Polite' ? 'Message B' : 'Tie'}
                    </Badge>
                  </div>
                  <div>
                    <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Higher Sentiment</div>
                    <Badge className={result1.sentiment_score > result2.sentiment_score ? 'bg-green-500 text-white' : result2.sentiment_score > result1.sentiment_score ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-700'}>
                      {result1.sentiment_score > result2.sentiment_score ? 'Message A' : result2.sentiment_score > result1.sentiment_score ? 'Message B' : 'Tie'}
                    </Badge>
                  </div>
                  <div>
                    <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Lower Risk</div>
                    <Badge className={
                      (result1.emotional_risk === 'Low' && result2.emotional_risk !== 'Low') ? 'bg-green-500 text-white' : 
                      (result2.emotional_risk === 'Low' && result1.emotional_risk !== 'Low') ? 'bg-green-500 text-white' : 
                      'bg-slate-200 text-slate-700'
                    }>
                      {(result1.emotional_risk === 'Low' && result2.emotional_risk !== 'Low') ? 'Message A' : 
                       (result2.emotional_risk === 'Low' && result1.emotional_risk !== 'Low') ? 'Message B' : 'Tie'}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
