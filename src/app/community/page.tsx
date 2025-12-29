import Link from "next/link";
import { Users, MessageCircle, Github, Twitter, Linkedin, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const communityLinks = [
  {
    icon: MessageCircle,
    title: "Discord",
    description: "Join our Discord server to chat with other users and the team",
    link: "#",
    members: "2.5K members",
  },
  {
    icon: Github,
    title: "GitHub",
    description: "Follow our open-source projects and contribute to development",
    link: "#",
    members: "500 stars",
  },
  {
    icon: Twitter,
    title: "Twitter/X",
    description: "Stay updated with the latest news and tips",
    link: "#",
    members: "5K followers",
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    description: "Connect with us for professional updates and insights",
    link: "#",
    members: "3K followers",
  },
];

const discussions = [
  {
    title: "Best practices for customer service emails",
    author: "Sarah M.",
    replies: 24,
    category: "Tips & Tricks",
  },
  {
    title: "How I reduced email misunderstandings by 50%",
    author: "James R.",
    replies: 18,
    category: "Success Stories",
  },
  {
    title: "Feature request: Slack integration",
    author: "Emily C.",
    replies: 42,
    category: "Feature Requests",
  },
  {
    title: "Tips for non-native English speakers",
    author: "David K.",
    replies: 31,
    category: "Tips & Tricks",
  },
];

export default function CommunityPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="w-16 h-16 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center mx-auto mb-6">
            <Users className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Community
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Connect with other MessageIQ users, share tips, and help shape the future of the product
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {communityLinks.map((platform) => (
            <Card key={platform.title} className="border-slate-200 dark:border-zinc-800 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center mx-auto mb-4">
                  <platform.icon className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                  {platform.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  {platform.description}
                </p>
                <Badge variant="outline" className="mb-4">
                  {platform.members}
                </Badge>
                <Button variant="outline" size="sm" className="w-full">
                  Join <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
            Popular Discussions
          </h2>
          <div className="space-y-4">
            {discussions.map((discussion, index) => (
              <Card key={index} className="border-slate-200 dark:border-zinc-800 hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center text-sm font-medium text-slate-600 dark:text-slate-400">
                      {discussion.author.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <h3 className="font-medium text-slate-900 dark:text-white hover:text-indigo-600 transition-colors">
                        {discussion.title}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        by {discussion.author}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant="outline" className="text-xs">
                      {discussion.category}
                    </Badge>
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      {discussion.replies} replies
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="p-8 bg-indigo-600 rounded-2xl text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Share Your Story
          </h3>
          <p className="text-indigo-100 mb-6 max-w-xl mx-auto">
            Has MessageIQ AI helped improve your communications? We&apos;d love to hear about it!
          </p>
          <Link href="/contact">
            <Button className="bg-white text-indigo-600 hover:bg-indigo-50">
              Share Your Experience
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
