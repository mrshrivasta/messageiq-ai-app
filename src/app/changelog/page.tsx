import { Sparkles, Bug, Zap, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const changelogEntries = [
  {
    version: "1.2.0",
    date: "December 28, 2024",
    changes: [
      { type: "feature", description: "Added smart rewrites in Professional, Friendly, and Neutral tones" },
      { type: "feature", description: "Introduced clarity analysis with detailed explanations" },
      { type: "improvement", description: "Enhanced tone detection accuracy by 15%" },
      { type: "fix", description: "Fixed edge case where very short messages weren't analyzed properly" },
    ],
  },
  {
    version: "1.1.0",
    date: "December 15, 2024",
    changes: [
      { type: "feature", description: "Added emotional risk assessment" },
      { type: "feature", description: "Introduced risk warnings for potentially offensive content" },
      { type: "improvement", description: "Improved response time from 3s to under 2s" },
      { type: "security", description: "Enhanced data encryption for message processing" },
    ],
  },
  {
    version: "1.0.0",
    date: "December 1, 2024",
    changes: [
      { type: "feature", description: "Initial release of MessageIQ AI" },
      { type: "feature", description: "Core tone analysis (Polite, Neutral, Aggressive)" },
      { type: "feature", description: "Real-time message processing with Google Gemini" },
      { type: "feature", description: "Modern, responsive web interface" },
    ],
  },
];

const typeIcons = {
  feature: Sparkles,
  improvement: Zap,
  fix: Bug,
  security: Shield,
};

const typeColors = {
  feature: "bg-indigo-100 text-indigo-700",
  improvement: "bg-green-100 text-green-700",
  fix: "bg-amber-100 text-amber-700",
  security: "bg-red-100 text-red-700",
};

export default function ChangelogPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Changelog
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Track all updates, improvements, and fixes to MessageIQ AI
          </p>
        </div>

        <div className="space-y-8">
          {changelogEntries.map((entry) => (
            <Card key={entry.version} className="border-slate-200 dark:border-zinc-800">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-indigo-600 text-white border-none text-sm">
                      v{entry.version}
                    </Badge>
                    <span className="text-slate-500 dark:text-slate-400">
                      {entry.date}
                    </span>
                  </div>
                </div>
                <ul className="space-y-4">
                  {entry.changes.map((change, index) => {
                    const Icon = typeIcons[change.type as keyof typeof typeIcons];
                    const colorClass = typeColors[change.type as keyof typeof typeColors];
                    return (
                      <li key={index} className="flex items-start gap-3">
                        <div className={`w-6 h-6 rounded flex items-center justify-center shrink-0 ${colorClass}`}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-slate-600 dark:text-slate-400">
                          {change.description}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
