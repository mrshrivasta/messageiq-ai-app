"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Copy, 
  ShieldAlert, 
  MessageSquare, 
  Sparkles, 
  AlertCircle,
  Loader2,
  Zap,
  Play,
  Users,
  Search,
  CheckCircle2,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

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

interface DemoAccount {
  id: string;
  full_name: string;
  email: string;
  role: string;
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
  const [accounts, setAccounts] = useState<DemoAccount[]>([]);
  const [accountsLoading, setAccountsLoading] = useState(true);

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const { data, error } = await supabase
        .from('demo_accounts')
        .select('*')
        .limit(50);
      
      if (error) throw error;
      setAccounts(data || []);
    } catch (error) {
      console.error('Error fetching accounts:', error);
    } finally {
      setAccountsLoading(false);
    }
  };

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
    <div className="min-h-screen bg-[#fafafa] dark:bg-zinc-950 py-16 px-4 selection:bg-indigo-100 selection:text-indigo-700">
      {/* Background decoration */}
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
              Analyze your communication in real-time. Our AI evaluates tone, detects risks, and suggests better ways to express yourself.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2 space-y-10">
            {/* Input Section */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-indigo-600" />
                  Compose Message
                </h2>
                <div className="flex gap-2">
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
                  />
                  <div className="p-6 border-t border-slate-100 dark:border-zinc-800 flex justify-between items-center bg-slate-50/30 dark:bg-zinc-900/30">
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-medium text-slate-400 bg-slate-100 dark:bg-zinc-800 px-3 py-1 rounded-full">
                        {text.length} characters
                      </span>
                      {text.length > 0 && (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => setText("")}
                          className="text-slate-400 hover:text-red-500"
                        >
                          Clear
                        </Button>
                      )}
                    </div>
                    <Button 
                      onClick={handleAnalyze} 
                      disabled={loading}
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

            {/* Results Section */}
            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="border-slate-200 dark:border-zinc-800 shadow-sm rounded-3xl overflow-hidden hover:shadow-md transition-shadow">
                      <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 border-b border-slate-100 dark:border-zinc-800 py-4">
                        <div className="flex items-center gap-2">
                          <MessageSquare className="w-4 h-4 text-blue-600" />
                          <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-500">Tone Analysis</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-8 space-y-6">
                        <div className="flex flex-col items-center justify-center py-2">
                          <Badge className={`text-lg px-6 py-2 rounded-2xl ${
                            result.tone === 'Polite' ? 'bg-green-100 text-green-700 dark:bg-green-900/30' : 
                            result.tone === 'Aggressive' ? 'bg-red-100 text-red-700 dark:bg-red-900/30' : 
                            'bg-blue-100 text-blue-700 dark:bg-blue-900/30'
                          } border-none shadow-sm`}>
                            {result.tone}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center text-sm pt-2 border-t border-slate-50 dark:border-zinc-900">
                          <span className="text-slate-500 font-medium">Emotional Risk</span>
                          <Badge variant="outline" className={`rounded-full px-3 ${
                            result.emotional_risk === 'Low' ? 'border-green-200 text-green-600' : 
                            result.emotional_risk === 'High' ? 'border-red-200 text-red-600' : 
                            'border-yellow-200 text-yellow-600'
                          }`}>
                            {result.emotional_risk}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-zinc-800 shadow-sm rounded-3xl overflow-hidden hover:shadow-md transition-shadow">
                      <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 border-b border-slate-100 dark:border-zinc-800 py-4">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-amber-600" />
                          <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-500">Clarity Check</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-8 text-center">
                        <Badge className={`text-lg px-6 py-2 rounded-2xl ${
                          result.clarity_feedback.verdict === 'Clear' ? 'bg-green-100 text-green-700 dark:bg-green-900/30' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30'
                        } border-none mb-6 shadow-sm`}>
                          {result.clarity_feedback.verdict}
                        </Badge>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic">
                          "{result.clarity_feedback.explanation}"
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-zinc-800 shadow-sm rounded-3xl overflow-hidden hover:shadow-md transition-shadow">
                      <CardHeader className="bg-slate-50/50 dark:bg-zinc-900/50 border-b border-slate-100 dark:border-zinc-800 py-4">
                        <div className="flex items-center gap-2">
                          <ShieldAlert className="w-4 h-4 text-red-600" />
                          <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-500">Safety Alert</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-8">
                        <div className="flex gap-3 p-4 rounded-2xl bg-red-50/50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20">
                          <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                          <p className="text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                            {result.risk_warning}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="border-slate-200 dark:border-zinc-800 shadow-xl rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="border-b border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-2xl font-black flex items-center gap-3">
                            <Sparkles className="w-6 h-6 text-indigo-600 animate-pulse" />
                            Smart Rewrites
                          </CardTitle>
                          <CardDescription className="text-base mt-1">AI-suggested improvements for your message</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 dark:divide-zinc-800">
                        {(Object.keys(result.rewritten_versions) as Array<keyof typeof result.rewritten_versions>).map((style) => (
                          <div key={style} className="p-8 space-y-6 hover:bg-slate-50/50 dark:hover:bg-zinc-900/30 transition-all duration-300 group">
                            <div className="flex justify-between items-center">
                              <Badge variant="outline" className="text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-800">
                                {style}
                              </Badge>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-10 w-10 rounded-full text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300"
                                onClick={() => copyToClipboard(result.rewritten_versions[style])}
                              >
                                <Copy className="h-5 w-5" />
                              </Button>
                            </div>
                            <div className="relative">
                              <div className="absolute -left-4 top-0 bottom-0 w-1 bg-indigo-600/20 rounded-full group-hover:bg-indigo-600 transition-colors duration-300" />
                              <p className="text-lg text-slate-700 dark:text-slate-300 font-medium italic pl-4 leading-relaxed">
                                &quot;{result.rewritten_versions[style]}&quot;
                              </p>
                            </div>
                            <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Ready to use
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-600" />
                Demo Accounts
                <Badge className="ml-2 bg-indigo-100 text-indigo-600 border-none px-2 py-0 text-[10px]">
                  {accounts.length}
                </Badge>
              </h2>
              
              <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-xl overflow-hidden">
                <div className="p-4 border-b border-slate-50 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/50">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Search accounts..." 
                      className="w-full bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                    />
                  </div>
                </div>
                
                <div className="max-h-[600px] overflow-y-auto scrollbar-hide divide-y divide-slate-50 dark:divide-zinc-800">
                  {accountsLoading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="p-4 flex items-center gap-3 animate-pulse">
                        <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-zinc-800" />
                        <div className="flex-1 space-y-2">
                          <div className="h-4 w-24 bg-slate-100 dark:bg-zinc-800 rounded" />
                          <div className="h-3 w-32 bg-slate-50 dark:bg-zinc-900 rounded" />
                        </div>
                      </div>
                    ))
                  ) : accounts.length > 0 ? (
                    accounts.map((account, index) => (
                      <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        key={account.id} 
                        className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-zinc-800/50 transition-colors group cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-md">
                            {account.full_name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                              {account.full_name}
                            </p>
                            <p className="text-xs text-slate-400 font-medium">
                              {account.role}
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                      </motion.div>
                    ))
                  ) : (
                    <div className="p-8 text-center">
                      <p className="text-sm text-slate-500">No accounts found</p>
                    </div>
                  )}
                </div>
                
                <div className="p-4 bg-slate-50 dark:bg-zinc-900/50 border-t border-slate-50 dark:border-zinc-800 text-center">
                  <Button variant="link" className="text-xs text-indigo-600 font-bold p-0 h-auto">
                    View all 50 accounts
                  </Button>
                </div>
              </div>
            </section>

            <Card className="bg-gradient-to-br from-indigo-600 to-purple-700 border-none text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-20">
                <Sparkles className="w-24 h-24" />
              </div>
              <CardContent className="p-8 relative z-10">
                <h3 className="text-xl font-bold mb-2">Need API Access?</h3>
                <p className="text-indigo-100 text-sm mb-6 leading-relaxed">
                  Get high-volume access to our tone analysis engine for your own applications.
                </p>
                <Button className="bg-white text-indigo-600 hover:bg-indigo-50 w-full rounded-xl font-bold">
                  Contact Sales
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
