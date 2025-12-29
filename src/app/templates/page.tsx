"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  FileText, 
  Copy, 
  Mail, 
  MessageSquare, 
  Briefcase,
  Heart,
  AlertTriangle,
  ThumbsUp,
  Clock,
  Users,
  Search
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import Link from "next/link";

const templates = [
  {
    id: "1",
    category: "Professional",
    icon: Briefcase,
    color: "text-blue-600",
    bg: "bg-blue-50",
    templates: [
      {
        title: "Meeting Request",
        preview: "Request a meeting professionally",
        content: "Hi [Name],\n\nI hope this email finds you well. I would like to schedule a meeting to discuss [topic]. Would you be available on [date] at [time]?\n\nPlease let me know if this works for you or suggest an alternative time.\n\nBest regards,\n[Your Name]"
      },
      {
        title: "Project Update",
        preview: "Share project progress",
        content: "Hi Team,\n\nI wanted to provide a quick update on our project progress:\n\n- Completed: [list completed items]\n- In Progress: [list ongoing items]\n- Next Steps: [list upcoming tasks]\n\nPlease let me know if you have any questions.\n\nBest,\n[Your Name]"
      },
      {
        title: "Follow-up Email",
        preview: "Professional follow-up",
        content: "Hi [Name],\n\nI wanted to follow up on our previous conversation about [topic]. Have you had a chance to review the information I sent?\n\nI'm happy to provide any additional details or clarification you might need.\n\nLooking forward to hearing from you.\n\nBest regards,\n[Your Name]"
      }
    ]
  },
  {
    id: "2",
    category: "Customer Service",
    icon: Users,
    color: "text-green-600",
    bg: "bg-green-50",
    templates: [
      {
        title: "Welcome Message",
        preview: "Greet new customers",
        content: "Hi [Name],\n\nWelcome to [Company]! We're thrilled to have you on board.\n\nHere's what you can expect:\n- [Benefit 1]\n- [Benefit 2]\n- [Benefit 3]\n\nIf you have any questions, don't hesitate to reach out. We're here to help!\n\nWarm regards,\n[Your Name]"
      },
      {
        title: "Issue Resolution",
        preview: "Respond to customer issues",
        content: "Hi [Name],\n\nThank you for bringing this to our attention. I understand how frustrating this must be, and I sincerely apologize for the inconvenience.\n\nI've looked into your issue and [explain resolution]. This should be resolved within [timeframe].\n\nPlease let me know if there's anything else I can help with.\n\nBest regards,\n[Your Name]"
      },
      {
        title: "Feedback Request",
        preview: "Ask for customer feedback",
        content: "Hi [Name],\n\nWe hope you're enjoying your experience with [Product/Service]. We'd love to hear your thoughts!\n\nWould you mind taking a few minutes to share your feedback? Your input helps us improve and serve you better.\n\n[Feedback Link]\n\nThank you for your time!\n\nBest,\n[Your Name]"
      }
    ]
  },
  {
    id: "3",
    category: "Apologies",
    icon: Heart,
    color: "text-red-600",
    bg: "bg-red-50",
    templates: [
      {
        title: "Service Apology",
        preview: "Apologize for service issues",
        content: "Dear [Name],\n\nI want to sincerely apologize for the [issue] you experienced. This is not the level of service we strive to provide.\n\nWe have taken the following steps to address this:\n- [Action 1]\n- [Action 2]\n\nAs a gesture of goodwill, [compensation if applicable].\n\nThank you for your patience and understanding.\n\nSincerely,\n[Your Name]"
      },
      {
        title: "Delayed Response",
        preview: "Apologize for late reply",
        content: "Hi [Name],\n\nI apologize for the delayed response. Thank you for your patience.\n\nRegarding your inquiry about [topic], [provide answer/information].\n\nPlease don't hesitate to reach out if you need any further assistance.\n\nBest regards,\n[Your Name]"
      }
    ]
  },
  {
    id: "4",
    category: "Reminders",
    icon: Clock,
    color: "text-amber-600",
    bg: "bg-amber-50",
    templates: [
      {
        title: "Deadline Reminder",
        preview: "Remind about upcoming deadline",
        content: "Hi [Name],\n\nThis is a friendly reminder that [task/project] is due on [date].\n\nCurrent status: [status]\nRemaining items: [items]\n\nPlease let me know if you need any assistance meeting this deadline.\n\nBest,\n[Your Name]"
      },
      {
        title: "Payment Reminder",
        preview: "Polite payment reminder",
        content: "Hi [Name],\n\nI hope this message finds you well. This is a gentle reminder that invoice #[number] for [amount] is due on [date].\n\nIf you've already made the payment, please disregard this message. If you have any questions about the invoice, feel free to reach out.\n\nThank you,\n[Your Name]"
      }
    ]
  },
  {
    id: "5",
    category: "Difficult Conversations",
    icon: AlertTriangle,
    color: "text-purple-600",
    bg: "bg-purple-50",
    templates: [
      {
        title: "Declining a Request",
        preview: "Politely say no",
        content: "Hi [Name],\n\nThank you for thinking of me for [request]. I really appreciate the opportunity.\n\nUnfortunately, I'm not able to [accommodate/participate] at this time due to [brief reason].\n\nI'd be happy to [alternative suggestion] if that would be helpful.\n\nThank you for understanding.\n\nBest,\n[Your Name]"
      },
      {
        title: "Constructive Feedback",
        preview: "Give feedback diplomatically",
        content: "Hi [Name],\n\nI wanted to share some thoughts on [topic/project]. Overall, I think you did a great job with [positive aspects].\n\nI have a few suggestions that might help:\n- [Suggestion 1]\n- [Suggestion 2]\n\nI'm confident these adjustments will make [project] even stronger. Let me know if you'd like to discuss further.\n\nBest,\n[Your Name]"
      }
    ]
  },
  {
    id: "6",
    category: "Thank You",
    icon: ThumbsUp,
    color: "text-cyan-600",
    bg: "bg-cyan-50",
    templates: [
      {
        title: "Thank You for Help",
        preview: "Express gratitude for assistance",
        content: "Hi [Name],\n\nI wanted to take a moment to thank you for your help with [task/project]. Your [specific contribution] made a real difference.\n\nI truly appreciate your time and expertise.\n\nBest regards,\n[Your Name]"
      },
      {
        title: "Thank You After Interview",
        preview: "Post-interview thank you",
        content: "Dear [Name],\n\nThank you for taking the time to meet with me today. I enjoyed learning more about [Company] and the [Position] role.\n\nOur conversation about [specific topic discussed] was particularly interesting, and I'm excited about the opportunity to contribute to [specific area].\n\nPlease don't hesitate to reach out if you need any additional information.\n\nBest regards,\n[Your Name]"
      }
    ]
  }
];

export default function TemplatesPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const copyTemplate = (content: string) => {
    navigator.clipboard.writeText(content);
    toast.success("Template copied to clipboard!");
  };

  const filteredTemplates = templates.filter(cat => {
    if (selectedCategory && cat.id !== selectedCategory) return false;
    if (search) {
      const searchLower = search.toLowerCase();
      return cat.category.toLowerCase().includes(searchLower) ||
        cat.templates.some(t => 
          t.title.toLowerCase().includes(searchLower) ||
          t.preview.toLowerCase().includes(searchLower)
        );
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-zinc-950 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center">
            <FileText className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Message Templates
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Pre-written templates for common communication scenarios. Copy, customize, and analyze.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Search templates..."
              className="pl-10 h-12 rounded-xl"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(null)}
              className="rounded-full"
            >
              All
            </Button>
            {templates.map(cat => (
              <Button
                key={cat.id}
                variant={selectedCategory === cat.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(cat.id)}
                className="rounded-full"
              >
                {cat.category}
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {filteredTemplates.map((category, catIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: catIndex * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl ${category.bg} dark:bg-opacity-20 flex items-center justify-center`}>
                  <category.icon className={`w-5 h-5 ${category.color}`} />
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {category.category}
                </h2>
                <Badge variant="outline" className="ml-auto">
                  {category.templates.length} templates
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.templates.map((template, tIndex) => (
                  <Card 
                    key={tIndex} 
                    className="border-slate-200 dark:border-zinc-800 rounded-2xl hover:shadow-lg transition-all duration-300 group"
                  >
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-slate-400" />
                          {template.title}
                        </span>
                      </CardTitle>
                      <p className="text-sm text-slate-500">{template.preview}</p>
                    </CardHeader>
                    <CardContent>
                      <pre className="text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-zinc-900 p-3 rounded-xl overflow-hidden whitespace-pre-wrap line-clamp-4 font-sans mb-4">
                        {template.content}
                      </pre>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 rounded-xl"
                          onClick={() => copyTemplate(template.content)}
                        >
                          <Copy className="w-4 h-4 mr-2" />
                          Copy
                        </Button>
                        <Link href={`/demo?text=${encodeURIComponent(template.content)}`} className="flex-1">
                          <Button
                            size="sm"
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl"
                          >
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Analyze
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-16">
            <FileText className="w-12 h-12 mx-auto mb-4 text-slate-300 dark:text-zinc-600" />
            <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-400 mb-2">
              No templates found
            </h3>
            <p className="text-slate-500">Try a different search term or category</p>
          </div>
        )}
      </div>
    </div>
  );
}
