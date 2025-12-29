import Link from "next/link";
import { MessageSquare, Sparkles, Shield, Wand2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Paste Your Message",
    description: "Copy and paste your email, text, social media post, or any message you want to analyze into our editor.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "AI Analysis",
    description: "Our advanced Gemini AI instantly analyzes your message for tone, clarity, emotional impact, and potential risks.",
  },
  {
    number: "03",
    icon: Shield,
    title: "Get Insights",
    description: "Receive detailed feedback including tone labels, clarity scores, risk warnings, and actionable suggestions.",
  },
  {
    number: "04",
    icon: Wand2,
    title: "Smart Rewrites",
    description: "Choose from AI-generated rewrites optimized for professional, friendly, or neutral contexts.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            How MessageIQ Works
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Four simple steps to better communication
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div 
                key={step.number}
                className={`flex flex-col md:flex-row gap-8 items-center ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="flex-1">
                  <div className="bg-white dark:bg-zinc-900 rounded-2xl p-8 border border-slate-200 dark:border-zinc-800 shadow-sm">
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-5xl font-bold text-indigo-100 dark:text-indigo-950">
                        {step.number}
                      </span>
                      <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center">
                        <step.icon className="w-6 h-6 text-indigo-600" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-lg">
                      {step.description}
                    </p>
                  </div>
                </div>
                <div className="hidden md:flex items-center justify-center w-16">
                  {index < steps.length - 1 && (
                    <div className="w-0.5 h-24 bg-indigo-200 dark:bg-indigo-900" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to try it yourself?
          </h2>
          <p className="text-xl text-indigo-100 mb-10">
            Experience the power of AI-driven communication analysis in seconds.
          </p>
          <Link href="/app">
            <Button size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50 px-8 h-14 text-lg rounded-xl">
              Try MessageIQ Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
