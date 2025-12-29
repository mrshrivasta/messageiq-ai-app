import Link from "next/link";
import { Zap } from "lucide-react";

const footerLinks = {
  Product: [
    { href: "/demo", label: "Demo" },
    { href: "/bulk", label: "Bulk Analysis" },
    { href: "/composer", label: "Email Composer" },
    { href: "/compare", label: "Compare" },
    { href: "/templates", label: "Templates" },
    { href: "/history", label: "History" },
  ],
  Company: [
    { href: "/about", label: "About" },
    { href: "/pricing", label: "Pricing" },
    { href: "/roadmap", label: "Roadmap" },
    { href: "/changelog", label: "Changelog" },
    { href: "/testimonials", label: "Testimonials" },
    { href: "/blog", label: "Blog" },
  ],
  Resources: [
    { href: "/resources", label: "Downloads" },
    { href: "/faq", label: "FAQ" },
    { href: "/help", label: "Help Center" },
    { href: "/contact", label: "Contact" },
    { href: "/use-cases", label: "Use Cases" },
    { href: "/examples", label: "Examples" },
  ],
  Developers: [
    { href: "/developers", label: "Meet the Developer" },
    { href: "/api-info", label: "API Info" },
    { href: "/features", label: "Features" },
    { href: "/architecture", label: "Architecture" },
    { href: "/security", label: "Security" },
  ],
  Legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
    { href: "/disclaimer", label: "Disclaimer" },
    { href: "/data-usage", label: "Data Usage" },
    { href: "/responsible-ai", label: "Responsible AI" },
    { href: "/accessibility", label: "Accessibility" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-zinc-900 border-t border-slate-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Zap className="h-6 w-6 text-indigo-600" />
              <span className="font-bold text-xl text-slate-900 dark:text-white">MessageIQ</span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">
              AI-powered communication analysis for smarter, safer messaging.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3 text-sm">
                {category}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-zinc-800">
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              © {new Date().getFullYear()} MessageIQ AI. All rights reserved.
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Developed by{" "}
              <Link
                href="/developers"
                className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium"
              >
                Karanam Shrivasta
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
