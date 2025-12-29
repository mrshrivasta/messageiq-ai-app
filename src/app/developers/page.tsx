import Link from "next/link";
import { Github, Linkedin, Mail, Globe, Code, Award, Briefcase, GraduationCap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const developer = {
  name: "Karanam Shrivasta",
  title: "Full Stack Developer & AI Enthusiast",
  location: "India",
  bio: "Passionate software developer with expertise in building modern web applications and AI-powered solutions. Creator of MessageIQ AI, bringing intelligent communication analysis to users worldwide.",
  linkedin: "https://www.linkedin.com/in/karanam-shrivasta/",
  skills: [
    "JavaScript/TypeScript",
    "React.js",
    "Next.js",
    "Node.js",
    "Python",
    "AI/ML Integration",
    "Google Cloud",
    "Tailwind CSS",
    "PostgreSQL",
    "REST APIs",
  ],
  projects: [
    {
      name: "MessageIQ AI",
      description: "AI-powered communication analysis tool using Google Gemini",
      tech: ["Next.js", "TypeScript", "Gemini AI", "Tailwind CSS"],
    },
  ],
};

export default function DevelopersPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Meet the Developer
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            The mind behind MessageIQ AI
          </p>
        </div>

        <Card className="border-slate-200 dark:border-zinc-800 overflow-hidden mb-12">
          <CardContent className="p-0">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 h-32" />
            <div className="px-8 pb-8">
              <div className="flex flex-col md:flex-row gap-6 -mt-16">
                <div className="w-32 h-32 rounded-full bg-white dark:bg-zinc-900 border-4 border-white dark:border-zinc-900 flex items-center justify-center shadow-lg shrink-0">
                  <span className="text-4xl font-bold text-indigo-600">KS</span>
                </div>
                <div className="pt-4 md:pt-8">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                    {developer.name}
                  </h2>
                  <p className="text-indigo-600 font-medium mb-2">{developer.title}</p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm flex items-center gap-1">
                    <Globe className="w-4 h-4" />
                    {developer.location}
                  </p>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-400 mt-6 leading-relaxed">
                {developer.bio}
              </p>

              <div className="flex gap-3 mt-6">
                <Link href={developer.linkedin} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm">
                    <Linkedin className="w-4 h-4 mr-2" />
                    LinkedIn
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" size="sm">
                    <Mail className="w-4 h-4 mr-2" />
                    Contact
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <Card className="border-slate-200 dark:border-zinc-800">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center">
                  <Code className="w-5 h-5 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Technical Skills
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {developer.skills.map((skill) => (
                  <Badge key={skill} variant="outline" className="bg-slate-50 dark:bg-zinc-900">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-zinc-800">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Featured Project
                </h3>
              </div>
              {developer.projects.map((project) => (
                <div key={project.name}>
                  <h4 className="font-medium text-slate-900 dark:text-white mb-2">
                    {project.name}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {project.tech.map((t) => (
                      <Badge key={t} className="bg-indigo-100 text-indigo-700 border-none text-xs">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card className="border-slate-200 dark:border-zinc-800">
          <CardContent className="p-8 text-center">
            <Award className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              Want to collaborate?
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
              I&apos;m always interested in new projects and opportunities. Feel free to reach out!
            </p>
            <div className="flex justify-center gap-4">
              <Link href={developer.linkedin} target="_blank" rel="noopener noreferrer">
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                  <Linkedin className="w-4 h-4 mr-2" />
                  Connect on LinkedIn
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
