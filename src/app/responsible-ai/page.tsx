import { 
  Shield, 
  Brain, 
  Users, 
  Scale, 
  Eye, 
  Heart,
  AlertTriangle,
  CheckCircle
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const principles = [
  {
    icon: Shield,
    title: "Privacy First",
    description: "We never store your messages. All analysis happens in real-time and your data is immediately discarded after processing.",
    color: "text-blue-600",
    bg: "bg-blue-50 dark:bg-blue-950/30"
  },
  {
    icon: Brain,
    title: "Transparency",
    description: "We're open about how our AI works, its limitations, and when you should seek human judgment over AI suggestions.",
    color: "text-purple-600",
    bg: "bg-purple-50 dark:bg-purple-950/30"
  },
  {
    icon: Users,
    title: "Human-Centered",
    description: "AI assists, humans decide. Our tool empowers you to make better choices, but the final decision is always yours.",
    color: "text-green-600",
    bg: "bg-green-50 dark:bg-green-950/30"
  },
  {
    icon: Scale,
    title: "Fairness",
    description: "We continuously work to identify and mitigate biases in our AI to ensure fair treatment across all users and contexts.",
    color: "text-amber-600",
    bg: "bg-amber-50 dark:bg-amber-950/30"
  },
  {
    icon: Eye,
    title: "Accountability",
    description: "We take responsibility for our AI's outputs and provide clear channels for feedback and concerns.",
    color: "text-indigo-600",
    bg: "bg-indigo-50 dark:bg-indigo-950/30"
  },
  {
    icon: Heart,
    title: "Beneficence",
    description: "Our AI is designed to help improve communication and reduce misunderstandings, contributing positively to human interaction.",
    color: "text-red-600",
    bg: "bg-red-50 dark:bg-red-950/30"
  }
];

const limitations = [
  "May not correctly interpret sarcasm, irony, or humor",
  "Cultural nuances may not be fully understood",
  "Context from previous conversations is not considered",
  "Specialized jargon or technical terms may be misinterpreted",
  "Cannot understand images, emojis, or non-text content",
  "Real-time events or recent news may not be reflected"
];

const commitments = [
  "Regular audits of AI performance and bias",
  "Transparent communication about AI capabilities",
  "Clear documentation of data handling practices",
  "Responsive feedback channels for user concerns",
  "Continuous improvement based on user input",
  "Ethical guidelines for AI development"
];

export default function ResponsibleAIPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center">
            <Brain className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Responsible AI
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Our commitment to building AI that is ethical, transparent, and beneficial for everyone
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12 text-center">
            Our Guiding Principles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {principles.map((principle) => (
              <Card key={principle.title} className="border-slate-200 dark:border-zinc-800 hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className={`w-12 h-12 rounded-xl ${principle.bg} flex items-center justify-center mb-6`}>
                    <principle.icon className={`w-6 h-6 ${principle.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                    {principle.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {principle.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white dark:bg-zinc-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-6 h-6 text-amber-600" />
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Known Limitations
                </h2>
              </div>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                We believe in being transparent about what our AI can and cannot do. Here are some known limitations:
              </p>
              <ul className="space-y-3">
                {limitations.map((limitation) => (
                  <li key={limitation} className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                    {limitation}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Our Commitments
                </h2>
              </div>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                We are committed to responsible AI development and continuous improvement:
              </p>
              <ul className="space-y-3">
                {commitments.map((commitment) => (
                  <li key={commitment} className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                    {commitment}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            How We Use AI Responsibly
          </h2>
          <div className="prose prose-slate dark:prose-invert max-w-none">
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              MessageIQ AI uses Google Gemini, a state-of-the-art language model, to analyze your messages. 
              We have implemented several safeguards to ensure responsible use:
            </p>
            
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
              Data Minimization
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              We only collect and process the data necessary for analysis. Your messages are not stored, 
              and we do not build profiles based on your usage.
            </p>

            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
              Human Oversight
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Our AI provides suggestions, not commands. We encourage users to review all suggestions 
              and use their own judgment before sending any communication.
            </p>

            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
              Continuous Monitoring
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              We regularly review our AI&apos;s performance to identify and address any issues with 
              accuracy, bias, or unexpected behavior.
            </p>

            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
              Feedback Welcome
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              If you encounter any issues or have concerns about our AI&apos;s behavior, please 
              contact us. Your feedback helps us improve and maintain our commitment to responsible AI.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
