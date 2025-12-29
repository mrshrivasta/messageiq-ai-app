"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Layers, 
  Plus, 
  Trash2, 
  Loader2, 
  Zap,
  Download,
  MessageSquare,
  TrendingUp,
  AlertCircle,
  CheckCircle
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
  rewritten_versions: {
    professional: string;
    friendly: string;
  };
}

interface MessageItem {
  id: string;
  text: string;
  result: AnalysisResult | null;
  loading: boolean;
  error: string | null;
}

export default function BulkAnalyzePage() {
  const [messages, setMessages] = useState<MessageItem[]>([
    { id: "1", text: "", result: null, loading: false, error: null }
  ]);
  const [analyzing, setAnalyzing] = useState(false);

  const addMessage = () => {
    if (messages.length >= 10) {
      toast.error("Maximum 10 messages at once");
      return;
    }
    setMessages([
      ...messages,
      { id: Date.now().toString(), text: "", result: null, loading: false, error: null }
    ]);
  };

  const removeMessage = (id: string) => {
    if (messages.length === 1) {
      toast.error("At least one message required");
      return;
    }
    setMessages(messages.filter(m => m.id !== id));
  };

  const updateMessageText = (id: string, text: string) => {
    setMessages(messages.map(m => 
      m.id === id ? { ...m, text, result: null, error: null } : m
    ));
  };

  const analyzeAll = async () => {
    const validMessages = messages.filter(m => m.text.trim());
    if (validMessages.length === 0) {
      toast.error("Enter at least one message");
      return;
    }

    setAnalyzing(true);
    setMessages(msgs => msgs.map(m => ({ 
      ...m, 
      loading: m.text.trim() ? true : false,
      result: null,
      error: null 
    })));

    const results = await Promise.allSettled(
      messages.map(async (msg) => {
        if (!msg.text.trim()) return { id: msg.id, result: null, error: null };
        
        try {
          const response = await fetch("/api/analyze", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: msg.text }),
          });
          
          if (!response.ok) throw new Error("Analysis failed");
          const data = await response.json();
          return { id: msg.id, result: data, error: null };
        } catch {
          return { id: msg.id, result: null, error: "Failed to analyze" };
        }
      })
    );

    setMessages(msgs => msgs.map((m, i) => {
      const res = results[i];
      if (res.status === "fulfilled") {
        const { result, error } = res.value;
        return { ...m, result, error, loading: false };
      }
      return { ...m, error: "Analysis failed", loading: false };
    }));

    setAnalyzing(false);
    toast.success("Bulk analysis complete!");
  };

  const exportResults = () => {
    const data = messages
      .filter(m => m.result)
      .map(m => ({
        message: m.text,
        tone: m.result?.tone,
        sentiment: m.result?.sentiment_score,
        risk: m.result?.emotional_risk,
        summary: m.result?.summary
      }));
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bulk-analysis-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Results exported");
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

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-zinc-950 py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center">
            <Layers className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Bulk Analysis
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Analyze up to 10 messages at once. Perfect for reviewing multiple emails, messages, or responses.
          </p>
        </div>

        <div className="space-y-6 mb-8">
          <AnimatePresence>
            {messages.map((msg, index) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="border-slate-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
                  <CardHeader className="bg-slate-50 dark:bg-zinc-900 py-3 px-4 border-b border-slate-100 dark:border-zinc-800">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-slate-500 flex items-center gap-2">
                        <MessageSquare className="w-4 h-4" />
                        Message {index + 1}
                      </CardTitle>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-slate-400 hover:text-red-500"
                        onClick={() => removeMessage(msg.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <Textarea
                      placeholder="Enter your message here..."
                      className="min-h-[100px] resize-none rounded-xl mb-4"
                      value={msg.text}
                      onChange={(e) => updateMessageText(msg.id, e.target.value)}
                    />
                    
                    {msg.loading && (
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Analyzing...
                      </div>
                    )}

                    {msg.error && (
                      <div className="flex items-center gap-2 text-sm text-red-500">
                        <AlertCircle className="w-4 h-4" />
                        {msg.error}
                      </div>
                    )}

                    {msg.result && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-4 pt-4 border-t border-slate-100 dark:border-zinc-800"
                      >
                        <div className="flex flex-wrap gap-3">
                          <Badge className={getToneColor(msg.result.tone)}>
                            {msg.result.tone}
                          </Badge>
                          <Badge className={`${getSentimentColor(msg.result.sentiment_score)} bg-opacity-10`}>
                            <TrendingUp className="w-3 h-3 mr-1" />
                            {msg.result.sentiment_score > 0 ? '+' : ''}{msg.result.sentiment_score}
                          </Badge>
                          <Badge variant="outline" className={
                            msg.result.emotional_risk === 'Low' ? 'border-green-200 text-green-600' :
                            msg.result.emotional_risk === 'High' ? 'border-red-200 text-red-600' :
                            'border-amber-200 text-amber-600'
                          }>
                            {msg.result.emotional_risk} Risk
                          </Badge>
                        </div>

                        <div className="space-y-1">
                          <div className="text-xs text-slate-500">Confidence</div>
                          <Progress value={msg.result.tone_confidence} className="h-1.5" />
                        </div>

                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {msg.result.summary}
                        </p>

                        {msg.result.rewritten_versions?.professional && (
                          <div className="bg-indigo-50 dark:bg-indigo-950/30 p-3 rounded-xl">
                            <div className="text-xs font-medium text-indigo-600 mb-1 flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" />
                              Professional Version
                            </div>
                            <p className="text-sm text-slate-700 dark:text-slate-300 italic">
                              &quot;{msg.result.rewritten_versions.professional}&quot;
                            </p>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          <Button
            variant="outline"
            onClick={addMessage}
            disabled={messages.length >= 10}
            className="rounded-xl"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Message ({messages.length}/10)
          </Button>
          
          <Button
            onClick={analyzeAll}
            disabled={analyzing || !messages.some(m => m.text.trim())}
            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-8"
          >
            {analyzing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing All...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 mr-2" />
                Analyze All
              </>
            )}
          </Button>

          {messages.some(m => m.result) && (
            <Button
              variant="outline"
              onClick={exportResults}
              className="rounded-xl"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Results
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
