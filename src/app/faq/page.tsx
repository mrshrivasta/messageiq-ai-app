"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const faqs = [
  {
    question: "What is MessageIQ AI?",
    answer: "MessageIQ AI is an AI-powered communication analysis tool that helps you understand how your messages will be perceived. It analyzes tone, clarity, and potential risks, and provides smart rewrites for different contexts.",
  },
  {
    question: "How does the tone analysis work?",
    answer: "Our AI uses Google Gemini to analyze linguistic patterns, word choice, sentence structure, and emotional indicators to classify your message's tone as polite, neutral, or aggressive. It also assesses the emotional risk level.",
  },
  {
    question: "Is my data stored or used for training?",
    answer: "No. Your messages are processed in real-time and are NOT stored on our servers. We do not retain your message content or use it to train AI models. Your privacy is our priority.",
  },
  {
    question: "How accurate is the analysis?",
    answer: "Our AI achieves approximately 95% accuracy for tone detection in standard communications. However, AI may not perfectly interpret sarcasm, cultural nuances, or highly specialized contexts. Always review suggestions before sending.",
  },
  {
    question: "Is MessageIQ AI free to use?",
    answer: "Yes! We offer a free tier that allows you to analyze messages without creating an account. Premium features for teams and high-volume users are coming soon.",
  },
  {
    question: "What types of messages can I analyze?",
    answer: "You can analyze any text-based communication including emails, text messages, social media posts, customer service responses, professional correspondence, and more.",
  },
  {
    question: "How do the smart rewrites work?",
    answer: "Based on your original message, our AI generates three alternative versions: Professional (formal and business-appropriate), Friendly (warm and approachable), and Neutral (balanced and objective). You can copy any version with one click.",
  },
  {
    question: "Can I use MessageIQ for business communications?",
    answer: "Absolutely! MessageIQ is perfect for business communications. Many users analyze emails to clients, team messages, and customer service responses to ensure professional and clear communication.",
  },
  {
    question: "What languages are supported?",
    answer: "Currently, MessageIQ AI works best with English text. We're working on expanding language support in future updates.",
  },
  {
    question: "How do I report an issue or give feedback?",
    answer: "We'd love to hear from you! Visit our Contact page to submit feedback, report issues, or suggest new features. Our team reviews all submissions.",
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card className="border-slate-200 dark:border-zinc-800">
      <CardContent className="p-0">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-zinc-900/50 transition-colors"
        >
          <span className="font-medium text-slate-900 dark:text-white pr-4">
            {question}
          </span>
          {isOpen ? (
            <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
          )}
        </button>
        {isOpen && (
          <div className="px-6 pb-5 text-slate-600 dark:text-slate-400">
            {answer}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function FAQPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Find answers to common questions about MessageIQ AI
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </div>
  );
}
