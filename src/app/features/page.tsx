import Link from "next/link";
import { 
  MessageSquare, 
  Sparkles, 
  Shield, 
  Wand2, 
  Zap, 
  Globe, 
  Lock, 
  Clock,
  ArrowRight,
  Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: MessageSquare,
    title: "Tone Detection",
    description: "Instantly identify if your message sounds polite, neutral, or aggressive. Understand how your words will be perceived.",
    highlights: ["Polite/Neutral/Aggressive labels", "Emotional undertone analysis", "Cultural sensitivity hints"],
  },
  {
    icon: Sparkles,
    title: "Clarity Analysis",
    description: "Get clear feedback on whether your message is easy to understand or needs improvement.",
    highlights: ["Readability scoring", "Ambiguity detection", "Sentence structure tips"],
  },
  {
    icon: Shield,
    title: "Risk Assessment",
    description: "Identify potential misunderstandings, offensive language, or communication risks before you send.",
    highlights: ["Misinterpretation warnings", "Sensitive content flags", "Professional tone checks"],
  },
  {
    icon: Wand2,
    title: "Smart Rewrites",
    description: "Get AI-generated alternative versions of your message optimized for different contexts.",
    highlights: ["Professional version", "Friendly version", "Neutral version"],
  },
  {
    icon: Zap,
    title: "Instant Results",
    description: "Get comprehensive analysis in under 2 seconds. No waiting, no delays.",
    highlights: ["Real-time processing", "Immediate feedback", "No queue times"],
  },
  {
    icon: Globe,
    title: "Multi-Context Support",
    description: "Analyze messages for emails, social media, texts, customer service, and more.",
    highlights: ["Email optimization", "Social media tone", "Business communication"],
  },
  {
    icon: Lock,
    title: "Privacy First",
    description: "Your messages are never stored or used for training. Complete privacy guaranteed.",
    highlights: ["No data retention", "Encrypted transmission", "GDPR compliant"],
  },
  {
    icon: Clock,
    title: "History & Export",
    description: "Keep track of your analyzed messages and export reports for team review.",
    highlights: ["Analysis history", "PDF export", "Team sharing"],
  },
];

export default function FeaturesPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Powerful Features
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Everything you need to communicate with confidence
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="border-slate-200 dark:border-zinc-800 hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center mb-6">
                    <feature.icon className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6">
                    {feature.description}
                  </p>
                  <ul className="space-y-2">
                    {feature.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                        <Check className="w-4 h-4 text-green-500" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Experience All Features Free
          </h2>
          <p className="text-xl text-indigo-100 mb-10">
            No credit card required. Start analyzing your messages today.
          </p>
          <Link href="/app">
            <Button size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50 px-8 h-14 text-lg rounded-xl">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
