import { CheckCircle, Circle, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const roadmapItems = [
  {
    quarter: "Q4 2024",
    status: "completed",
    items: [
      { title: "Core Analysis Engine", description: "Launch tone, clarity, and risk detection", done: true },
      { title: "Smart Rewrites", description: "AI-generated message alternatives", done: true },
      { title: "Web Application", description: "Full-featured web interface", done: true },
    ],
  },
  {
    quarter: "Q1 2025",
    status: "in-progress",
    items: [
      { title: "User Accounts", description: "Save analysis history and preferences", done: false },
      { title: "Browser Extension", description: "Analyze messages directly in Gmail, Slack, etc.", done: false },
      { title: "API Access", description: "Developer API for integrations", done: false },
    ],
  },
  {
    quarter: "Q2 2025",
    status: "planned",
    items: [
      { title: "Team Workspaces", description: "Collaborate with team members", done: false },
      { title: "Custom Tone Profiles", description: "Train AI on your brand voice", done: false },
      { title: "Analytics Dashboard", description: "Track communication improvements", done: false },
    ],
  },
  {
    quarter: "Q3 2025",
    status: "planned",
    items: [
      { title: "Multi-language Support", description: "Analyze messages in 10+ languages", done: false },
      { title: "Mobile Apps", description: "iOS and Android applications", done: false },
      { title: "Enterprise Features", description: "SSO, admin controls, compliance", done: false },
    ],
  },
];

export default function RoadmapPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Product Roadmap
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            See what we&apos;re building and what&apos;s coming next
          </p>
        </div>

        <div className="space-y-12">
          {roadmapItems.map((quarter) => (
            <div key={quarter.quarter}>
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {quarter.quarter}
                </h2>
                <Badge className={`${
                  quarter.status === 'completed' ? 'bg-green-100 text-green-700' :
                  quarter.status === 'in-progress' ? 'bg-indigo-100 text-indigo-700' :
                  'bg-slate-100 text-slate-700'
                } border-none`}>
                  {quarter.status === 'completed' ? 'Completed' :
                   quarter.status === 'in-progress' ? 'In Progress' : 'Planned'}
                </Badge>
              </div>
              <Card className="border-slate-200 dark:border-zinc-800">
                <CardContent className="p-0 divide-y divide-slate-100 dark:divide-zinc-800">
                  {quarter.items.map((item) => (
                    <div key={item.title} className="p-6 flex items-start gap-4">
                      {item.done ? (
                        <CheckCircle className="w-6 h-6 text-green-500 shrink-0" />
                      ) : quarter.status === 'in-progress' ? (
                        <Clock className="w-6 h-6 text-indigo-500 shrink-0" />
                      ) : (
                        <Circle className="w-6 h-6 text-slate-300 dark:text-slate-600 shrink-0" />
                      )}
                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
