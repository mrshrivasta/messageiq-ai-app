import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Marketing Director",
    company: "TechStart Inc.",
    content: "MessageIQ AI has transformed how our team handles client communications. We've seen a 40% reduction in email misunderstandings and our client satisfaction scores have improved significantly.",
    rating: 5,
  },
  {
    name: "James Rodriguez",
    role: "Customer Success Manager",
    company: "CloudServe",
    content: "Before MessageIQ, I'd sometimes send emails that came across differently than intended. Now I check every important message. It's like having a communication coach in my pocket.",
    rating: 5,
  },
  {
    name: "Emily Chen",
    role: "HR Manager",
    company: "Global Dynamics",
    content: "The risk warnings have saved us from several potential HR issues. Being able to catch problematic phrasing before it's sent is invaluable for sensitive communications.",
    rating: 5,
  },
  {
    name: "Michael Thompson",
    role: "Sales Executive",
    company: "Revenue Labs",
    content: "My email response rates have improved by 25% since I started using the smart rewrites. The professional tone suggestions are spot-on for B2B communications.",
    rating: 5,
  },
  {
    name: "Lisa Park",
    role: "Project Manager",
    company: "BuildRight Solutions",
    content: "Managing remote teams across time zones is challenging. MessageIQ helps ensure my written communications are clear and don't cause unnecessary confusion.",
    rating: 5,
  },
  {
    name: "David Kumar",
    role: "Startup Founder",
    company: "InnovateTech",
    content: "As a non-native English speaker, MessageIQ gives me confidence that my investor emails and pitch communications hit the right tone. Absolutely essential tool.",
    rating: 5,
  },
];

export default function TestimonialsPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            What Our Users Say
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Join thousands of professionals who trust MessageIQ AI for better communication
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-slate-200 dark:border-zinc-800">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="relative mb-6">
                  <Quote className="w-8 h-8 text-indigo-100 dark:text-indigo-950 absolute -top-2 -left-2" />
                  <p className="text-slate-600 dark:text-slate-400 relative z-10 pl-4">
                    {testimonial.content}
                  </p>
                </div>
                <div className="border-t border-slate-100 dark:border-zinc-800 pt-4">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
