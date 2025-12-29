import { Check, X, Zap, Crown, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for trying out MessageIQ AI",
    icon: Zap,
    color: "text-slate-600",
    bg: "bg-slate-50",
    features: [
      { text: "20 analyses per day", included: true },
      { text: "Basic tone detection", included: true },
      { text: "Sentiment analysis", included: true },
      { text: "1 rewrite suggestion", included: true },
      { text: "Standard response time", included: true },
      { text: "History (7 days)", included: true },
      { text: "Export results", included: false },
      { text: "API access", included: false },
      { text: "Priority support", included: false },
    ],
    cta: "Get Started",
    ctaLink: "/demo",
    popular: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "per month",
    description: "For professionals who communicate daily",
    icon: Crown,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    features: [
      { text: "Unlimited analyses", included: true },
      { text: "Advanced tone detection", included: true },
      { text: "Full sentiment analysis", included: true },
      { text: "5 rewrite suggestions", included: true },
      { text: "Fast response time", included: true },
      { text: "History (unlimited)", included: true },
      { text: "Export results (PDF/TXT)", included: true },
      { text: "API access (1000 req/day)", included: true },
      { text: "Priority support", included: false },
    ],
    cta: "Coming Soon",
    ctaLink: "#",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "contact us",
    description: "For teams and organizations",
    icon: Building,
    color: "text-purple-600",
    bg: "bg-purple-50",
    features: [
      { text: "Unlimited analyses", included: true },
      { text: "Custom AI models", included: true },
      { text: "Full sentiment analysis", included: true },
      { text: "Unlimited rewrites", included: true },
      { text: "Fastest response time", included: true },
      { text: "History (unlimited)", included: true },
      { text: "All export formats", included: true },
      { text: "Unlimited API access", included: true },
      { text: "24/7 Priority support", included: true },
    ],
    cta: "Contact Sales",
    ctaLink: "/contact",
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-1.5 border-indigo-200 bg-indigo-50/50 text-indigo-600">
            Pricing
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Start for free and upgrade as you grow. No hidden fees, no surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <Card 
              key={plan.name} 
              className={`relative border-slate-200 dark:border-zinc-800 rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-xl ${
                plan.popular ? 'ring-2 ring-indigo-600 shadow-lg scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-indigo-600 text-white text-xs font-bold px-4 py-1 rounded-bl-xl">
                  MOST POPULAR
                </div>
              )}
              <CardHeader className={`${plan.bg} dark:bg-zinc-900 border-b border-slate-100 dark:border-zinc-800`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl ${plan.bg} flex items-center justify-center`}>
                    <plan.icon className={`w-5 h-5 ${plan.color}`} />
                  </div>
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-slate-900 dark:text-white">{plan.price}</span>
                  <span className="text-slate-500">/{plan.period}</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{plan.description}</p>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-green-500 shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-slate-300 dark:text-zinc-600 shrink-0" />
                      )}
                      <span className={feature.included ? 'text-slate-700 dark:text-slate-300' : 'text-slate-400 dark:text-zinc-500'}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href={plan.ctaLink}>
                  <Button 
                    className={`w-full rounded-xl h-12 ${
                      plan.popular 
                        ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-900 dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-white'
                    }`}
                    disabled={plan.cta === "Coming Soon"}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20 text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <div className="max-w-2xl mx-auto space-y-6 text-left mt-8">
            {[
              { q: "Can I change plans anytime?", a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately." },
              { q: "Is there a free trial for Pro?", a: "Yes! Pro comes with a 14-day free trial. No credit card required." },
              { q: "What payment methods do you accept?", a: "We accept all major credit cards, PayPal, and bank transfers for Enterprise plans." },
              { q: "Can I get a refund?", a: "Yes, we offer a 30-day money-back guarantee for all paid plans." },
            ].map((faq, i) => (
              <div key={i} className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-slate-200 dark:border-zinc-800">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">{faq.q}</h3>
                <p className="text-slate-600 dark:text-slate-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
