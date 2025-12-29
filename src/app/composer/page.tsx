"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { 
  Mail, 
  Loader2, 
  Zap,
  Copy,
  Send,
  RotateCcw,
  Sparkles,
  User,
  AtSign,
  FileText,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const toneOptions = [
  { value: "professional", label: "Professional" },
  { value: "friendly", label: "Friendly" },
  { value: "formal", label: "Formal" },
  { value: "casual", label: "Casual" },
  { value: "persuasive", label: "Persuasive" },
  { value: "apologetic", label: "Apologetic" },
];

const purposeOptions = [
  { value: "request", label: "Request Something" },
  { value: "inform", label: "Share Information" },
  { value: "follow-up", label: "Follow Up" },
  { value: "thank", label: "Thank Someone" },
  { value: "apologize", label: "Apologize" },
  { value: "introduce", label: "Introduce Yourself" },
  { value: "negotiate", label: "Negotiate" },
  { value: "decline", label: "Decline/Say No" },
];

export default function ComposerPage() {
  const [recipient, setRecipient] = useState("");
  const [subject, setSubject] = useState("");
  const [context, setContext] = useState("");
  const [tone, setTone] = useState("professional");
  const [purpose, setPurpose] = useState("request");
  const [generatedEmail, setGeneratedEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<{
    tone: string;
    sentiment_score: number;
    emotional_risk: string;
  } | null>(null);

  const generateEmail = async () => {
    if (!context.trim()) {
      toast.error("Please provide some context for the email");
      return;
    }

    setLoading(true);
    setGeneratedEmail("");
    setAnalysis(null);

    try {
      const prompt = `Write a ${tone} email for the following purpose: ${purpose}.
${recipient ? `Recipient: ${recipient}` : ""}
${subject ? `Subject: ${subject}` : ""}

Context/Key Points: ${context}

Write only the email body, no subject line. Make it concise and effective.`;

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: prompt }),
      });

      if (!response.ok) throw new Error("Generation failed");
      
      const data = await response.json();
      
      const emailContent = data.rewritten_versions?.professional || 
        data.rewritten_versions?.friendly || 
        `Dear ${recipient || "[Recipient]"},\n\n${context}\n\nBest regards`;
      
      setGeneratedEmail(emailContent);
      setAnalysis({
        tone: data.tone,
        sentiment_score: data.sentiment_score,
        emotional_risk: data.emotional_risk
      });
      
      toast.success("Email generated!");
    } catch {
      toast.error("Failed to generate email");
    } finally {
      setLoading(false);
    }
  };

  const improveEmail = async () => {
    if (!generatedEmail.trim()) return;

    setLoading(true);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: generatedEmail }),
      });

      if (!response.ok) throw new Error("Analysis failed");
      
      const data = await response.json();
      
      const improvedVersion = data.rewritten_versions?.[tone] || 
        data.rewritten_versions?.professional;
      
      if (improvedVersion) {
        setGeneratedEmail(improvedVersion);
        setAnalysis({
          tone: data.tone,
          sentiment_score: data.sentiment_score,
          emotional_risk: data.emotional_risk
        });
        toast.success("Email improved!");
      }
    } catch {
      toast.error("Failed to improve email");
    } finally {
      setLoading(false);
    }
  };

  const copyEmail = useCallback(() => {
    const fullEmail = subject 
      ? `Subject: ${subject}\n\n${generatedEmail}`
      : generatedEmail;
    navigator.clipboard.writeText(fullEmail);
    toast.success("Email copied to clipboard!");
  }, [generatedEmail, subject]);

  const reset = () => {
    setRecipient("");
    setSubject("");
    setContext("");
    setGeneratedEmail("");
    setAnalysis(null);
    setTone("professional");
    setPurpose("request");
  };

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-zinc-950 py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center">
            <Mail className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            AI Email Composer
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Let AI help you write the perfect email. Just provide context and preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-slate-200 dark:border-zinc-800 rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                Email Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="recipient">Recipient Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                      id="recipient"
                      placeholder="John Doe"
                      className="pl-10 rounded-xl"
                      value={recipient}
                      onChange={(e) => setRecipient(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject Line</Label>
                  <div className="relative">
                    <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                      id="subject"
                      placeholder="Meeting Request"
                      className="pl-10 rounded-xl"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Tone</Label>
                  <Select value={tone} onValueChange={setTone}>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {toneOptions.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Purpose</Label>
                  <Select value={purpose} onValueChange={setPurpose}>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {purposeOptions.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="context">What do you want to say?</Label>
                <Textarea
                  id="context"
                  placeholder="Describe the key points you want to include in your email. E.g., 'I need to schedule a meeting with the team to discuss Q1 results. I want to propose meeting next Tuesday at 2pm.'"
                  className="min-h-[150px] resize-none rounded-xl"
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                />
                <p className="text-xs text-slate-500">
                  {context.length}/1000 characters
                </p>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={generateEmail}
                  disabled={loading || !context.trim()}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl h-12"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Email
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={reset}
                  className="rounded-xl h-12"
                >
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-zinc-800 rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-indigo-600" />
                  Generated Email
                </span>
                {analysis && (
                  <div className="flex gap-2">
                    <Badge className={
                      analysis.tone === 'Polite' ? 'bg-green-100 text-green-700' :
                      analysis.tone === 'Aggressive' ? 'bg-red-100 text-red-700' :
                      'bg-blue-100 text-blue-700'
                    }>
                      {analysis.tone}
                    </Badge>
                    <Badge variant="outline" className={
                      analysis.emotional_risk === 'Low' ? 'border-green-200 text-green-600' :
                      analysis.emotional_risk === 'High' ? 'border-red-200 text-red-600' :
                      'border-amber-200 text-amber-600'
                    }>
                      {analysis.emotional_risk} Risk
                    </Badge>
                  </div>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {generatedEmail ? (
                <>
                  {subject && (
                    <div className="bg-slate-50 dark:bg-zinc-900 p-3 rounded-xl">
                      <span className="text-xs font-medium text-slate-500">Subject:</span>
                      <p className="text-slate-700 dark:text-slate-300 font-medium">{subject}</p>
                    </div>
                  )}
                  <Textarea
                    value={generatedEmail}
                    onChange={(e) => setGeneratedEmail(e.target.value)}
                    className="min-h-[250px] resize-none rounded-xl"
                  />
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={improveEmail}
                      disabled={loading}
                      className="flex-1 rounded-xl"
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      Improve
                    </Button>
                    <Button
                      variant="outline"
                      onClick={copyEmail}
                      className="flex-1 rounded-xl"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </Button>
                    <Button
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white rounded-xl"
                      onClick={() => {
                        const mailtoLink = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(generatedEmail)}`;
                        window.location.href = mailtoLink;
                      }}
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send
                    </Button>
                  </div>
                </>
              ) : (
                <div className="text-center py-16">
                  <Mail className="w-12 h-12 mx-auto mb-4 text-slate-300 dark:text-zinc-600" />
                  <h3 className="text-lg font-semibold text-slate-500 dark:text-slate-400 mb-2">
                    Your email will appear here
                  </h3>
                  <p className="text-sm text-slate-400">
                    Fill in the details and click &quot;Generate Email&quot;
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8"
        >
          <Card className="border-indigo-200 dark:border-indigo-900 bg-indigo-50 dark:bg-indigo-950/30 rounded-2xl">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-indigo-900 dark:text-indigo-300 mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Tips for Better Emails
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-1">Be Specific</h4>
                  <p className="text-slate-600 dark:text-slate-400">Include specific dates, numbers, and details in your context.</p>
                </div>
                <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-1">Set the Right Tone</h4>
                  <p className="text-slate-600 dark:text-slate-400">Choose a tone that matches your relationship with the recipient.</p>
                </div>
                <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-1">Review & Edit</h4>
                  <p className="text-slate-600 dark:text-slate-400">Always review the generated email and personalize it further.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
