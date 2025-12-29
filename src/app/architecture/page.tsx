import { Server, Cloud, Database, Shield, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function ArchitecturePage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Architecture Overview
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            How MessageIQ AI processes and analyzes your messages
          </p>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">
            System Architecture
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
            <Card className="border-slate-200 dark:border-zinc-800 p-6 text-center flex-1 max-w-[200px]">
              <Server className="w-10 h-10 text-indigo-600 mx-auto mb-3" />
              <p className="font-medium text-slate-900 dark:text-white">Client</p>
              <p className="text-xs text-slate-500">Next.js Frontend</p>
            </Card>
            <ArrowRight className="w-6 h-6 text-slate-400 rotate-90 md:rotate-0" />
            <Card className="border-slate-200 dark:border-zinc-800 p-6 text-center flex-1 max-w-[200px]">
              <Cloud className="w-10 h-10 text-indigo-600 mx-auto mb-3" />
              <p className="font-medium text-slate-900 dark:text-white">API Layer</p>
              <p className="text-xs text-slate-500">Next.js API Routes</p>
            </Card>
            <ArrowRight className="w-6 h-6 text-slate-400 rotate-90 md:rotate-0" />
            <Card className="border-slate-200 dark:border-zinc-800 p-6 text-center flex-1 max-w-[200px]">
              <Database className="w-10 h-10 text-indigo-600 mx-auto mb-3" />
              <p className="font-medium text-slate-900 dark:text-white">AI Engine</p>
              <p className="text-xs text-slate-500">Google Gemini</p>
            </Card>
          </div>
        </div>

        <div className="space-y-8">
          <Card className="border-slate-200 dark:border-zinc-800">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                Frontend Layer
              </h3>
              <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-600 mt-2" />
                  <span><strong>Next.js 15</strong> with App Router for server-side rendering and optimal performance</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-600 mt-2" />
                  <span><strong>React 19</strong> with modern hooks for state management</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-600 mt-2" />
                  <span><strong>Tailwind CSS</strong> for responsive, utility-first styling</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-600 mt-2" />
                  <span><strong>Framer Motion</strong> for smooth animations and transitions</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-zinc-800">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                API Layer
              </h3>
              <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-600 mt-2" />
                  <span><strong>Next.js API Routes</strong> for serverless API endpoints</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-600 mt-2" />
                  <span><strong>Request validation</strong> and sanitization for security</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-600 mt-2" />
                  <span><strong>Error handling</strong> with graceful fallbacks</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-zinc-800">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                AI Processing Layer
              </h3>
              <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-600 mt-2" />
                  <span><strong>Google Gemini 1.5 Flash</strong> for fast, accurate language analysis</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-600 mt-2" />
                  <span><strong>Structured prompts</strong> for consistent JSON output</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-600 mt-2" />
                  <span><strong>Real-time processing</strong> with no data retention</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-zinc-800">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-green-600" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Security Measures
                </h3>
              </div>
              <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-600 mt-2" />
                  <span><strong>TLS encryption</strong> for all data in transit</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-600 mt-2" />
                  <span><strong>No message storage</strong> - data is processed and discarded</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-600 mt-2" />
                  <span><strong>Environment variable protection</strong> for API keys</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-600 mt-2" />
                  <span><strong>Input sanitization</strong> to prevent injection attacks</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
