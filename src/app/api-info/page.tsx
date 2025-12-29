import { Code, Zap, Lock, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function APIInfoPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-amber-100 text-amber-700 border-none">Coming Soon</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            API Documentation
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Integrate MessageIQ AI into your applications with our REST API
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card className="border-slate-200 dark:border-zinc-800">
            <CardContent className="p-6">
              <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center mb-4">
                <Zap className="w-5 h-5 text-indigo-600" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Fast Response</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Average response time under 2 seconds for most requests
              </p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 dark:border-zinc-800">
            <CardContent className="p-6">
              <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center mb-4">
                <Lock className="w-5 h-5 text-indigo-600" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Secure</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                All requests encrypted with TLS 1.3, API key authentication
              </p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 dark:border-zinc-800">
            <CardContent className="p-6">
              <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center mb-4">
                <Globe className="w-5 h-5 text-indigo-600" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">RESTful</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Standard REST API with JSON request/response format
              </p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 dark:border-zinc-800">
            <CardContent className="p-6">
              <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center mb-4">
                <Code className="w-5 h-5 text-indigo-600" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">SDKs</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Official SDKs for JavaScript, Python, and more
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-slate-200 dark:border-zinc-800">
          <CardHeader>
            <CardTitle>Example Request</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-slate-900 rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm text-slate-100">
{`POST /api/v1/analyze
Content-Type: application/json
Authorization: Bearer YOUR_API_KEY

{
  "text": "Your message to analyze",
  "options": {
    "include_rewrites": true,
    "rewrite_styles": ["professional", "friendly", "neutral"]
  }
}`}
              </pre>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-zinc-800 mt-6">
          <CardHeader>
            <CardTitle>Example Response</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-slate-900 rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm text-slate-100">
{`{
  "tone": "Neutral",
  "emotional_risk": "Low",
  "clarity_feedback": {
    "verdict": "Clear",
    "explanation": "The message is straightforward..."
  },
  "risk_warning": "No significant risks detected.",
  "rewritten_versions": {
    "professional": "...",
    "friendly": "...",
    "neutral": "..."
  }
}`}
              </pre>
            </div>
          </CardContent>
        </Card>

        <div className="mt-12 p-6 bg-indigo-50 dark:bg-indigo-950/30 rounded-xl border border-indigo-100 dark:border-indigo-900">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
            Want early access?
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            The API is currently in private beta. Contact us at api@messageiq.ai to request access.
          </p>
        </div>
      </div>
    </div>
  );
}
