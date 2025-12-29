"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  History, 
  Trash2, 
  MessageSquare, 
  TrendingUp,
  Clock,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface AnalysisRecord {
  id: string;
  original_text: string;
  tone: string;
  tone_confidence: number;
  sentiment_score: number;
  sentiment_label: string;
  emotional_risk: string;
  summary: string;
  keywords: string[];
  created_at: string;
}

export default function HistoryPage() {
  const [history, setHistory] = useState<AnalysisRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/history?limit=50');
      const data = await response.json();
      if (data.success) {
        setHistory(data.data || []);
      }
    } catch {
      toast.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  const deleteRecord = async (id: string) => {
    try {
      const response = await fetch(`/api/history?id=${id}`, { method: 'DELETE' });
      const data = await response.json();
      if (data.success) {
        setHistory(history.filter(h => h.id !== id));
        toast.success('Record deleted');
      }
    } catch {
      toast.error('Failed to delete');
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleString();
  };

  const getSentimentColor = (score: number) => {
    if (score >= 50) return "text-green-600 bg-green-50";
    if (score >= 0) return "text-blue-600 bg-blue-50";
    if (score >= -50) return "text-orange-600 bg-orange-50";
    return "text-red-600 bg-red-50";
  };

  const getToneColor = (tone: string) => {
    switch (tone?.toLowerCase()) {
      case 'polite': return 'bg-green-100 text-green-700';
      case 'aggressive': return 'bg-red-100 text-red-700';
      default: return 'bg-blue-100 text-blue-700';
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-zinc-950 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center">
            <History className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Analysis History
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            View your past message analyses. All data is stored securely and can be deleted anytime.
          </p>
        </div>

        <div className="flex justify-end mb-6">
          <Button variant="outline" onClick={fetchHistory} disabled={loading}>
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-4 bg-slate-200 dark:bg-zinc-800 rounded w-3/4 mb-4" />
                  <div className="h-3 bg-slate-100 dark:bg-zinc-800 rounded w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : history.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="p-12 text-center">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 text-slate-300 dark:text-zinc-600" />
              <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-400 mb-2">
                No History Yet
              </h3>
              <p className="text-slate-500 dark:text-slate-500">
                Your message analyses will appear here once you start using the demo.
              </p>
              <Button className="mt-6" asChild>
                <a href="/demo">Try the Demo</a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {history.map((record, index) => (
              <motion.div
                key={record.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="border-slate-200 dark:border-zinc-800 hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-900 dark:text-white line-clamp-2 font-medium">
                          {record.original_text}
                        </p>
                        <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
                          <Clock className="w-3 h-3" />
                          {formatDate(record.created_at)}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-slate-400 hover:text-red-500 shrink-0"
                        onClick={() => deleteRecord(record.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex flex-wrap gap-2 mb-3">
                      <Badge className={getToneColor(record.tone)}>
                        {record.tone}
                      </Badge>
                      <Badge className={getSentimentColor(record.sentiment_score)}>
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {record.sentiment_score > 0 ? '+' : ''}{record.sentiment_score}
                      </Badge>
                      <Badge variant="outline" className={
                        record.emotional_risk === 'Low' ? 'border-green-200 text-green-600' :
                        record.emotional_risk === 'High' ? 'border-red-200 text-red-600' :
                        'border-amber-200 text-amber-600'
                      }>
                        <AlertCircle className="w-3 h-3 mr-1" />
                        {record.emotional_risk} Risk
                      </Badge>
                    </div>

                    {expandedId === record.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-4 pt-4 border-t border-slate-100 dark:border-zinc-800"
                      >
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                          <strong>Summary:</strong> {record.summary}
                        </p>
                        {record.keywords && record.keywords.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {record.keywords.map((kw, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {kw}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}

                    <Button
                      variant="ghost"
                      size="sm"
                      className="mt-2 text-xs text-slate-500"
                      onClick={() => setExpandedId(expandedId === record.id ? null : record.id)}
                    >
                      {expandedId === record.id ? (
                        <>
                          <ChevronUp className="w-3 h-3 mr-1" /> Show Less
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3 h-3 mr-1" /> Show More
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
