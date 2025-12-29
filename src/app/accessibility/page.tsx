import { 
  Accessibility, 
  Eye, 
  Keyboard, 
  Monitor, 
  Volume2, 
  MousePointer,
  CheckCircle,
  Mail
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const features = [
  {
    icon: Keyboard,
    title: "Keyboard Navigation",
    description: "Full keyboard support for all interactive elements. Navigate the entire application without a mouse."
  },
  {
    icon: Eye,
    title: "Screen Reader Compatible",
    description: "Semantic HTML and ARIA labels ensure compatibility with screen readers like NVDA, JAWS, and VoiceOver."
  },
  {
    icon: Monitor,
    title: "Responsive Design",
    description: "Fully responsive layouts that work across all devices and screen sizes, from mobile to desktop."
  },
  {
    icon: Volume2,
    title: "No Audio Requirements",
    description: "All functionality is available without audio. No sounds are required to use any features."
  },
  {
    icon: MousePointer,
    title: "Clear Focus Indicators",
    description: "Visible focus indicators help users understand which element is currently selected."
  },
  {
    icon: Accessibility,
    title: "Color Contrast",
    description: "Text and interactive elements meet WCAG 2.1 AA contrast requirements for readability."
  }
];

const wcagChecklist = [
  "Text alternatives for non-text content",
  "Captions and alternatives for multimedia",
  "Content adaptable to different presentations",
  "Distinguishable content with sufficient contrast",
  "Keyboard accessible functionality",
  "Sufficient time to read content",
  "No content that causes seizures",
  "Navigable and findable content",
  "Readable and understandable text",
  "Predictable and consistent behavior",
  "Input assistance and error prevention",
  "Compatible with assistive technologies"
];

export default function AccessibilityPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center">
            <Accessibility className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Accessibility Statement
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            MessageIQ AI is committed to ensuring digital accessibility for people of all abilities
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            Our Commitment
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            We believe that everyone should have equal access to information and functionality. 
            MessageIQ AI is designed and developed with accessibility as a core principle, not an afterthought.
          </p>
          <p className="text-slate-600 dark:text-slate-400">
            We strive to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards 
            and continuously work to improve the accessibility of our platform.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-white dark:bg-zinc-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12 text-center">
            Accessibility Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="border-slate-200 dark:border-zinc-800">
                <CardContent className="p-6">
                  <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center mb-4">
                    <feature.icon className="w-5 h-5 text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            WCAG 2.1 Compliance
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            We work to meet the following WCAG 2.1 Level AA success criteria:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {wcagChecklist.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <span className="text-slate-600 dark:text-slate-400 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white dark:bg-zinc-900">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            Known Issues
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            While we strive for full accessibility, we acknowledge that some areas may need improvement:
          </p>
          <ul className="space-y-3 text-slate-600 dark:text-slate-400">
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
              Some complex interactive components may have limited screen reader support
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
              PDF exports may not be fully accessible
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
              Some animations may not respect reduced motion preferences
            </li>
          </ul>
          <p className="text-slate-600 dark:text-slate-400 mt-6">
            We are actively working to address these issues. Please contact us if you encounter any barriers.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            Assistive Technology Support
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            MessageIQ AI is tested with the following assistive technologies:
          </p>
          <ul className="space-y-2 text-slate-600 dark:text-slate-400">
            <li>• NVDA with Firefox and Chrome</li>
            <li>• VoiceOver with Safari on macOS and iOS</li>
            <li>• TalkBack with Chrome on Android</li>
            <li>• Windows Narrator with Edge</li>
            <li>• Various screen magnification tools</li>
          </ul>
        </div>
      </section>

      <section className="py-16 px-4 bg-indigo-600">
        <div className="max-w-3xl mx-auto text-center">
          <Mail className="w-12 h-12 text-white mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-white mb-4">
            Feedback & Assistance
          </h2>
          <p className="text-indigo-100 mb-8">
            We welcome your feedback on the accessibility of MessageIQ AI. If you encounter any 
            accessibility barriers or have suggestions for improvement, please contact us.
          </p>
          <Link href="/contact">
            <Button className="bg-white text-indigo-600 hover:bg-indigo-50">
              Contact Us
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
