import Link from "next/link";
import { FileText, Video, BookOpen, Download, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const resources = [
  {
    category: "Guides",
    icon: BookOpen,
    items: [
      { 
        title: "Getting Started Guide", 
        description: "Learn the basics of MessageIQ AI", 
        type: "PDF",
        downloadUrl: "/downloads/guides/getting-started-guide.pdf"
      },
      { 
        title: "Tone Analysis Deep Dive", 
        description: "Understanding how tone detection works", 
        type: "PDF",
        downloadUrl: "/downloads/guides/tone-analysis-deep-dive.pdf"
      },
      { 
        title: "Best Practices for Email", 
        description: "Professional email communication tips", 
        type: "PDF",
        downloadUrl: "/downloads/guides/best-practices-email.pdf"
      },
    ],
  },
  {
    category: "Templates",
    icon: FileText,
    items: [
      { 
        title: "Professional Email Templates", 
        description: "10 templates for common business scenarios", 
        type: "TXT",
        downloadUrl: "/downloads/templates/professional-email-templates.txt"
      },
      { 
        title: "Customer Service Scripts", 
        description: "Response templates for support teams", 
        type: "TXT",
        downloadUrl: "/downloads/templates/customer-service-scripts.txt"
      },
      { 
        title: "Meeting Follow-up Templates", 
        description: "Effective post-meeting communication", 
        type: "TXT",
        downloadUrl: "/downloads/templates/meeting-followup-templates.txt"
      },
    ],
  },
  {
    category: "Videos",
    icon: Video,
    items: [
      { 
        title: "Product Tour", 
        description: "5-minute overview of all features", 
        type: "Video",
        videoUrl: "/demo"
      },
      { 
        title: "Tone Analysis Tutorial", 
        description: "How to interpret analysis results", 
        type: "Video",
        videoUrl: "/how-it-works"
      },
      { 
        title: "Smart Rewrites Demo", 
        description: "Using AI-generated alternatives", 
        type: "Video",
        videoUrl: "/features"
      },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Resources
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Guides, templates, and tutorials to help you communicate better
          </p>
        </div>

        <div className="space-y-12">
          {resources.map((section) => (
            <div key={section.category}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center">
                  <section.icon className="w-5 h-5 text-indigo-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {section.category}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {section.items.map((item) => (
                  <Card key={item.title} className="border-slate-200 dark:border-zinc-800 hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="font-semibold text-slate-900 dark:text-white">
                          {item.title}
                        </h3>
                        <Badge variant="outline" className="text-xs">
                          {item.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                        {item.description}
                      </p>
                      {item.type === "Video" ? (
                        <Link href={item.videoUrl || "#"}>
                          <Button variant="outline" size="sm" className="w-full">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Watch
                          </Button>
                        </Link>
                      ) : (
                        <a href={item.downloadUrl} download>
                          <Button variant="outline" size="sm" className="w-full">
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                        </a>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-indigo-50 dark:bg-indigo-950/30 rounded-2xl border border-indigo-100 dark:border-indigo-900 text-center">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Need something specific?
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-xl mx-auto">
            Can&apos;t find what you&apos;re looking for? Let us know and we&apos;ll create resources to help.
          </p>
          <Link href="/contact">
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
              Request a Resource
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
