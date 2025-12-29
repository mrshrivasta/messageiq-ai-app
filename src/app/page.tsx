"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  Zap, 
  Shield, 
  Sparkles, 
  MessageSquare, 
  ArrowRight,
  CheckCircle,
  Users,
  Globe,
  Star,
  ShieldCheck,
  Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useRef } from "react";

const features = [
  {
    icon: MessageSquare,
    title: "Tone Analysis",
    description: "Detect emotional undertones and communication style instantly with AI precision.",
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-950/30"
  },
  {
    icon: Sparkles,
    title: "Clarity Check",
    description: "Ensure your message is clear and easy to understand for any audience.",
    color: "text-amber-500",
    bg: "bg-amber-50 dark:bg-amber-950/30"
  },
  {
    icon: Shield,
    title: "Risk Detection",
    description: "Identify potential misunderstandings or risks before you hit send.",
    color: "text-red-500",
    bg: "bg-red-50 dark:bg-red-950/30"
  },
];

const stats = [
  { value: "50K+", label: "Messages Analyzed", icon: Activity },
  { value: "99%", label: "Accuracy Rate", icon: ShieldCheck },
  { value: "2s", label: "Avg Response Time", icon: Zap },
  { value: "4.9/5", label: "User Rating", icon: Star },
];

export default function HomePage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 selection:bg-indigo-100 selection:text-indigo-700">
      {/* Abstract Background Pattern */}
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #4f46e5 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      </div>

      <section ref={containerRef} className="relative pt-24 pb-32 px-4 overflow-hidden">
        {/* Animated Orbs */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" 
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], x: [0, -40, 0], y: [0, 60, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 -right-24 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" 
        />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-block"
            >
              <Badge variant="outline" className="px-4 py-1.5 mb-8 border-indigo-200 bg-indigo-50/50 text-indigo-600 dark:bg-indigo-900/20 dark:border-indigo-800/50 backdrop-blur-sm shadow-sm">
                <Sparkles className="w-3.5 h-3.5 mr-2 animate-pulse" />
                Powered by Google Gemini AI
              </Badge>
            </motion.div>
            
            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-slate-900 dark:text-white mb-8 leading-[1.1]">
              Communicate with
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 animate-gradient-x">Confidence</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed">
              MessageIQ AI analyzes your messages for tone, clarity, and potential risks—helping you communicate smarter, safer, and more effectively.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <Link href="/demo">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 h-16 text-xl rounded-2xl shadow-xl shadow-indigo-200 dark:shadow-none transition-all duration-300">
                    Try Live Demo
                    <Zap className="ml-2 h-6 w-6" />
                  </Button>
                </motion.div>
              </Link>
              <Link href="/how-it-works">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" variant="outline" className="h-16 text-xl rounded-2xl px-10 border-slate-200 dark:border-zinc-800 hover:bg-white dark:hover:bg-zinc-900 shadow-sm transition-all duration-300">
                    Learn More
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4 border-y border-slate-200/60 dark:border-zinc-800/60 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="mb-4 inline-flex p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-5xl font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight">{stat.value}</div>
                <div className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6"
            >
              Master Your Communication
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
            >
              Powerful AI-driven features designed to make every message you send impactful and professional.
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <Card className="h-full border-slate-200/60 dark:border-zinc-800/60 bg-white dark:bg-zinc-900 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 rounded-3xl overflow-hidden group">
                  <CardContent className="p-10">
                    <div className={`w-16 h-16 rounded-2xl ${feature.bg} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                      <feature.icon className={`w-8 h-8 ${feature.color}`} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto rounded-[3rem] bg-indigo-600 p-16 md:p-24 text-center relative overflow-hidden shadow-2xl shadow-indigo-300 dark:shadow-none"
        >
          {/* Abstract background shapes for CTA */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-900/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">
              Ready to elevate your
              <br />
              conversations?
            </h2>
            <p className="text-xl md:text-2xl text-indigo-100 mb-12 max-w-2xl mx-auto font-medium">
              Join thousands of professionals who trust MessageIQ AI for flawless communication.
            </p>
            <Link href="/demo">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50 px-12 h-16 text-xl rounded-2xl shadow-lg font-bold">
                  Get Started Free
                  <ArrowRight className="ml-2 h-6 w-6" />
                </Button>
              </motion.div>
            </Link>
          </div>
        </motion.div>
      </section>

      <footer className="py-20 px-4 border-t border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">M</div>
            <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">MessageIQ</span>
          </div>
          <div className="text-slate-500 dark:text-slate-400 text-sm">
            © 2025 MessageIQ AI. All rights reserved.
          </div>
          <div className="flex gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
            <Link href="/privacy" className="hover:text-indigo-600 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-indigo-600 transition-colors">Terms</Link>
            <Link href="/contact" className="hover:text-indigo-600 transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
