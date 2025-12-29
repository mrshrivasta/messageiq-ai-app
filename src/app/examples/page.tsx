import Link from "next/link";
import { ArrowRight, MessageSquare, AlertTriangle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const examples = [
  {
    category: "Professional Email",
    original: "I need this done ASAP. You've been slacking and it's affecting the whole team. Get it together.",
    analysis: {
      tone: "Aggressive",
      risk: "High",
      clarity: "Clear",
    },
    rewrite: "I wanted to follow up on the project timeline. I've noticed some delays that are impacting our team's overall progress. Could we schedule a quick chat to discuss how I can help remove any blockers?",
    insight: "The original message is confrontational and accusatory, which could damage the working relationship. The rewrite maintains urgency while being respectful.",
  },
  {
    category: "Customer Service",
    original: "Your product broke after one week. This is ridiculous. I want my money back NOW.",
    analysis: {
      tone: "Aggressive",
      risk: "High",
      clarity: "Clear",
    },
    rewrite: "I'm disappointed that the product stopped working after just one week of use. I'd like to request a refund or replacement. Please let me know the next steps.",
    insight: "The original expresses frustration in a way that may reduce the likelihood of a positive resolution. The rewrite is assertive but professional.",
  },
  {
    category: "Team Slack Message",
    original: "Why wasn't I invited to the meeting? I should have been there. This keeps happening.",
    analysis: {
      tone: "Aggressive",
      risk: "Medium",
      clarity: "Unclear",
    },
    rewrite: "I noticed I wasn't included in today's meeting about [topic]. I'd like to be looped in on these discussions going forward—could you add me to future invites?",
    insight: "The original sounds accusatory and doesn't specify which meeting. The rewrite is specific, solution-oriented, and maintains team harmony.",
  },
  {
    category: "Feedback to Colleague",
    original: "Your presentation was fine I guess. Could have been better.",
    analysis: {
      tone: "Neutral",
      risk: "Medium",
      clarity: "Unclear",
    },
    rewrite: "Good job on the presentation! I think adding a few data visualizations could make the insights even more impactful. Happy to help brainstorm ideas if useful.",
    insight: "The original is vague and potentially discouraging. The rewrite provides specific, constructive feedback while being supportive.",
  },
  {
    category: "Social Media Reply",
    original: "That's the dumbest thing I've ever heard. Do your research before posting.",
    analysis: {
      tone: "Aggressive",
      risk: "High",
      clarity: "Clear",
    },
    rewrite: "I have a different perspective on this. From what I've read, [alternative viewpoint]. Would love to hear your thoughts on these sources.",
    insight: "The original is insulting and could escalate into an argument. The rewrite expresses disagreement respectfully and invites dialogue.",
  },
  {
    category: "Sales Follow-up",
    original: "I've sent you 3 emails already. Are you going to respond or not? Time is running out on this deal.",
    analysis: {
      tone: "Aggressive",
      risk: "High",
      clarity: "Clear",
    },
    rewrite: "Hi [Name], I wanted to circle back on my previous messages. I understand you're busy, but I wanted to let you know the current pricing is available until [date]. Happy to answer any questions when you have a moment.",
    insight: "The original sounds desperate and pushy. The rewrite maintains urgency professionally while respecting the prospect's time.",
  },
];

export default function ExamplesPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Real Examples
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            See how MessageIQ AI transforms common messages across different contexts
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          {examples.map((example, index) => (
            <Card key={index} className="border-slate-200 dark:border-zinc-800 overflow-hidden">
              <CardHeader className="bg-slate-50 dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{example.category}</CardTitle>
                  <div className="flex gap-2">
                    <Badge className={`${
                      example.analysis.tone === 'Aggressive' ? 'bg-red-100 text-red-700' : 
                      example.analysis.tone === 'Polite' ? 'bg-green-100 text-green-700' : 
                      'bg-blue-100 text-blue-700'
                    } border-none`}>
                      {example.analysis.tone}
                    </Badge>
                    <Badge variant="outline" className={`${
                      example.analysis.risk === 'High' ? 'border-red-200 text-red-600' : 
                      example.analysis.risk === 'Low' ? 'border-green-200 text-green-600' : 
                      'border-yellow-200 text-yellow-600'
                    }`}>
                      {example.analysis.risk} Risk
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Original Message</span>
                  </div>
                  <div className="p-4 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/50">
                    <p className="text-slate-700 dark:text-slate-300 italic">&quot;{example.original}&quot;</p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Improved Version</span>
                  </div>
                  <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-100 dark:border-green-900/50">
                    <p className="text-slate-700 dark:text-slate-300 italic">&quot;{example.rewrite}&quot;</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-lg bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/50">
                  <MessageSquare className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    <span className="font-medium text-indigo-600">AI Insight:</span> {example.insight}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="py-20 px-4 bg-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Try it with your own messages
          </h2>
          <p className="text-xl text-indigo-100 mb-10">
            See how MessageIQ AI can help improve your communications.
          </p>
          <Link href="/app">
            <Button size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50 px-8 h-14 text-lg rounded-xl">
              Analyze Your Message
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
