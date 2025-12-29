import { Users, Target, Award, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "We believe everyone deserves to communicate with confidence and clarity.",
  },
  {
    icon: Heart,
    title: "User-First",
    description: "Every feature we build starts with understanding your communication needs.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We leverage cutting-edge AI to deliver the most accurate analysis possible.",
  },
  {
    icon: Users,
    title: "Inclusive",
    description: "Built for everyone—from students to executives, creators to customer service teams.",
  },
];

const team = [
  { name: "Sarah Chen", role: "CEO & Co-founder", image: "SC" },
  { name: "Marcus Johnson", role: "CTO & Co-founder", image: "MJ" },
  { name: "Emily Rodriguez", role: "Head of AI", image: "ER" },
  { name: "David Kim", role: "Head of Product", image: "DK" },
];

export default function AboutPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            About MessageIQ AI
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            We&apos;re on a mission to transform how people communicate by making AI-powered 
            communication analysis accessible to everyone.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-white dark:bg-zinc-900 border-y border-slate-200 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12 text-center">
            Our Story
          </h2>
          <div className="prose prose-lg dark:prose-invert max-w-3xl mx-auto text-slate-600 dark:text-slate-400">
            <p>
              MessageIQ AI was born from a simple observation: in our digital age, the way we 
              communicate can make or break relationships, careers, and opportunities. Yet most 
              people send messages without truly understanding how they might be perceived.
            </p>
            <p>
              Founded in 2024, our team of AI researchers, linguists, and communication experts 
              came together to build a tool that helps anyone communicate with greater clarity, 
              empathy, and impact. Using Google&apos;s advanced Gemini AI, we analyze messages in 
              real-time to provide actionable insights.
            </p>
            <p>
              Today, thousands of professionals, students, and teams use MessageIQ AI to 
              ensure their communications land exactly as intended—building stronger relationships 
              and achieving better outcomes.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12 text-center">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value) => (
              <Card key={value.title} className="border-slate-200 dark:border-zinc-800">
                <CardContent className="p-8">
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center mb-6">
                    <value.icon className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white dark:bg-zinc-900 border-y border-slate-200 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12 text-center">
            Leadership Team
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className="w-24 h-24 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-indigo-600">{member.image}</span>
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white">{member.name}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
