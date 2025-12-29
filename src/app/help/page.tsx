import Link from "next/link";
import { 
  BookOpen, 
  MessageSquare, 
  FileQuestion, 
  Mail, 
  Video, 
  ArrowRight 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const helpTopics = [
  {
    icon: BookOpen,
    title: "Getting Started",
    description: "Learn the basics of using MessageIQ AI",
    links: [
      { label: "Quick Start Guide", href: "/how-it-works" },
      { label: "Your First Analysis", href: "/app" },
      { label: "Understanding Results", href: "/features" },
    ],
  },
  {
    icon: MessageSquare,
    title: "Using the Analyzer",
    description: "Tips for getting the best results",
    links: [
      { label: "Tone Detection Tips", href: "/features" },
      { label: "Clarity Analysis Guide", href: "/features" },
      { label: "Smart Rewrites", href: "/features" },
    ],
  },
  {
    icon: FileQuestion,
    title: "Common Questions",
    description: "Find answers to frequent inquiries",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Privacy & Data", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export default function HelpPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Help Center
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Find guides, tutorials, and answers to help you get the most out of MessageIQ AI
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {helpTopics.map((topic) => (
            <Card key={topic.title} className="border-slate-200 dark:border-zinc-800">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center mb-6">
                  <topic.icon className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {topic.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  {topic.description}
                </p>
                <ul className="space-y-3">
                  {topic.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 flex items-center gap-2"
                      >
                        <ArrowRight className="w-4 h-4" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-4">
                Still need help?
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Our support team is here to assist you. Reach out and we&apos;ll get back to you within 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                    <Mail className="mr-2 h-4 w-4" />
                    Contact Support
                  </Button>
                </Link>
                <Link href="/faq">
                  <Button variant="outline">
                    <FileQuestion className="mr-2 h-4 w-4" />
                    Browse FAQ
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-32 h-32 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center">
                <Video className="w-16 h-16 text-indigo-600" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
