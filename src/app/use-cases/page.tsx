import Link from "next/link";
import { 
  Briefcase, 
  Users, 
  HeartHandshake, 
  ShoppingCart, 
  GraduationCap, 
  Globe,
  ArrowRight 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const useCases = [
  {
    icon: Briefcase,
    title: "Professional Emails",
    description: "Ensure your business communications strike the right tone. Perfect for executives, managers, and professionals who need to communicate clearly and respectfully.",
    examples: [
      "Client proposals and follow-ups",
      "Team announcements and updates",
      "Performance feedback delivery",
      "Negotiation communications",
    ],
  },
  {
    icon: HeartHandshake,
    title: "Customer Service",
    description: "Handle customer interactions with empathy and professionalism. Reduce escalations and improve satisfaction scores.",
    examples: [
      "Complaint responses",
      "Refund and return communications",
      "Service issue resolutions",
      "Feedback acknowledgments",
    ],
  },
  {
    icon: Users,
    title: "Team Communication",
    description: "Foster better workplace relationships through clear, respectful messaging. Reduce misunderstandings and conflicts.",
    examples: [
      "Project collaboration messages",
      "Cross-team communications",
      "Remote team check-ins",
      "Meeting follow-ups",
    ],
  },
  {
    icon: ShoppingCart,
    title: "Sales & Marketing",
    description: "Craft persuasive yet professional outreach that converts. Avoid coming across as pushy or aggressive.",
    examples: [
      "Cold outreach emails",
      "Follow-up sequences",
      "Proposal presentations",
      "Upsell communications",
    ],
  },
  {
    icon: GraduationCap,
    title: "Academic & Education",
    description: "Help students and educators communicate more effectively in academic settings.",
    examples: [
      "Professor correspondence",
      "Recommendation requests",
      "Group project coordination",
      "Academic appeals",
    ],
  },
  {
    icon: Globe,
    title: "Social Media",
    description: "Maintain a professional online presence while engaging authentically with your audience.",
    examples: [
      "Public responses and comments",
      "Community management",
      "Influencer outreach",
      "Brand voice consistency",
    ],
  },
];

export default function UseCasesPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Use Cases
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Discover how MessageIQ AI helps professionals across industries communicate better
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {useCases.map((useCase) => (
              <Card key={useCase.title} className="border-slate-200 dark:border-zinc-800 hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center mb-6">
                    <useCase.icon className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                    {useCase.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6">
                    {useCase.description}
                  </p>
                  <div className="border-t border-slate-100 dark:border-zinc-800 pt-6">
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-3">
                      Common applications:
                    </p>
                    <ul className="space-y-2">
                      {useCase.examples.map((example) => (
                        <li key={example} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to improve your communications?
          </h2>
          <p className="text-xl text-indigo-100 mb-10">
            Try MessageIQ AI free and see the difference it makes.
          </p>
          <Link href="/app">
            <Button size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50 px-8 h-14 text-lg rounded-xl">
              Start Analyzing Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
