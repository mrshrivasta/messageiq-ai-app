import Link from "next/link";
import { Calendar, ArrowRight, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const blogPosts = [
  {
    title: "The Psychology of Written Communication",
    excerpt: "Understanding how tone affects message reception and why clarity matters in digital communication.",
    date: "December 28, 2024",
    readTime: "5 min read",
    category: "Communication",
  },
  {
    title: "AI in Professional Writing: A New Era",
    excerpt: "How artificial intelligence is transforming the way we craft and review our professional messages.",
    date: "December 20, 2024",
    readTime: "4 min read",
    category: "AI & Technology",
  },
  {
    title: "5 Email Mistakes That Damage Relationships",
    excerpt: "Common pitfalls in business email communication and how to avoid them for better outcomes.",
    date: "December 15, 2024",
    readTime: "6 min read",
    category: "Best Practices",
  },
  {
    title: "Remote Work Communication Guide",
    excerpt: "Best practices for clear, effective messaging when working with distributed teams.",
    date: "December 10, 2024",
    readTime: "7 min read",
    category: "Remote Work",
  },
  {
    title: "Understanding Emotional Intelligence in Text",
    excerpt: "Why EQ matters even more in written communication where body language is absent.",
    date: "December 5, 2024",
    readTime: "5 min read",
    category: "Communication",
  },
  {
    title: "Introducing MessageIQ AI",
    excerpt: "Announcing our AI-powered communication analysis tool to help you communicate with confidence.",
    date: "December 1, 2024",
    readTime: "3 min read",
    category: "Product News",
  },
];

export default function BlogPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Blog
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Insights on communication, AI, and professional writing
          </p>
        </div>

        <div className="space-y-6">
          {blogPosts.map((post, index) => (
            <Card key={index} className="border-slate-200 dark:border-zinc-800 hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Badge variant="outline" className="text-xs">
                    {post.category}
                  </Badge>
                  <span className="text-sm text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {post.date}
                  </span>
                  <span className="text-sm text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2 hover:text-indigo-600 transition-colors">
                  {post.title}
                </h2>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  {post.excerpt}
                </p>
                <span className="text-indigo-600 dark:text-indigo-400 text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
                  Read more <ArrowRight className="w-4 h-4" />
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
