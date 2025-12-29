import { Shield, Lock, Eye, Server, CheckCircle, Clock, FileText, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const securityFeatures = [
  {
    icon: Lock,
    title: "Encryption in Transit",
    description: "All data transmitted between your browser and our servers is encrypted using TLS 1.3, the latest encryption protocol.",
  },
  {
    icon: Eye,
    title: "No Data Retention",
    description: "Your messages are processed in real-time and immediately discarded. We never store the content of your messages on our servers.",
  },
  {
    icon: Server,
    title: "Secure Infrastructure",
    description: "Our application is hosted on enterprise-grade cloud infrastructure with SOC 2 compliance and regular security audits.",
  },
  {
    icon: Shield,
    title: "API Key Protection",
    description: "All API keys and credentials are stored as encrypted environment variables, never exposed in client-side code.",
  },
];

const backendFeatures = [
  {
    icon: Clock,
    title: "Rate Limiting",
    description: "20 requests per minute per IP address to prevent abuse and ensure fair usage for all users.",
    badge: "Active",
  },
  {
    icon: FileText,
    title: "Input Validation & Sanitization",
    description: "All user inputs are validated for type, length (max 5000 chars), and sanitized to remove HTML/script tags.",
    badge: "Active",
  },
  {
    icon: Zap,
    title: "Security Headers",
    description: "X-Content-Type-Options, X-Frame-Options, and X-XSS-Protection headers on all API responses.",
    badge: "Active",
  },
  {
    icon: Shield,
    title: "Error Handling",
    description: "Secure error handling that never exposes internal system details or stack traces to clients.",
    badge: "Active",
  },
];

const practices = [
  "Regular security audits and penetration testing",
  "Dependency vulnerability scanning",
  "Input validation and sanitization",
  "Rate limiting to prevent abuse",
  "CORS configuration to prevent cross-origin attacks",
  "Content Security Policy headers",
  "XSS protection measures",
  "CSRF token validation",
];

export default function SecurityPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Security
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Your privacy and security are our top priorities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {securityFeatures.map((feature) => (
            <Card key={feature.title} className="border-slate-200 dark:border-zinc-800">
              <CardContent className="p-6">
                <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-950 flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-slate-200 dark:border-zinc-800 mb-12">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Backend Security Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {backendFeatures.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center shrink-0">
                    <feature.icon className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        {feature.title}
                      </h3>
                      <Badge className="bg-green-100 text-green-700 border-none text-xs">
                        {feature.badge}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-zinc-800 mb-12">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Security Best Practices
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {practices.map((practice) => (
                <div key={practice} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                  <span className="text-slate-600 dark:text-slate-400">{practice}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-zinc-800 mb-12">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Third-Party Security
            </h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-400">
              <p>
                MessageIQ AI uses Google Gemini for AI processing. Google Cloud maintains 
                extensive security certifications including SOC 1/2/3, ISO 27001, and GDPR compliance.
              </p>
              <p>
                When you submit a message for analysis, it is sent to Google&apos;s API with TLS encryption. 
                According to Google&apos;s API terms, data sent through the Gemini API is not used to train 
                their models without explicit consent.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-zinc-800">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Report a Vulnerability
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              We take security seriously. If you discover a security vulnerability, 
              please report it responsibly by emailing us at:
            </p>
            <p className="font-mono text-indigo-600 dark:text-indigo-400">
              security@messageiq.ai
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-4">
              We commit to acknowledging receipt within 24 hours and providing updates 
              on our investigation and remediation timeline.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
