"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ArrowLeft, Search, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-zinc-950 flex items-center justify-center px-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-100 dark:bg-indigo-950/30 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-100 dark:bg-purple-950/30 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="text-[150px] md:text-[200px] font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 leading-none">
            404
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Page Not Found
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-md mx-auto">
            Oops! The page you&apos;re looking for doesn&apos;t exist or has been moved. 
            Let&apos;s get you back on track.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          <Link href="/">
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 h-12 rounded-xl">
              <Home className="mr-2 h-4 w-4" />
              Go Home
            </Button>
          </Link>
          <Button 
            variant="outline" 
            className="px-8 h-12 rounded-xl"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="pt-8 border-t border-slate-200 dark:border-zinc-800"
        >
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
            Here are some helpful links:
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/demo" className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 text-sm font-medium">
              <MessageSquare className="h-4 w-4" />
              Try Demo
            </Link>
            <Link href="/faq" className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 text-sm font-medium">
              <Search className="h-4 w-4" />
              FAQ
            </Link>
            <Link href="/help" className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 text-sm font-medium">
              <Search className="h-4 w-4" />
              Help Center
            </Link>
            <Link href="/contact" className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 text-sm font-medium">
              <Search className="h-4 w-4" />
              Contact
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
