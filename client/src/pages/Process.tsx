import { motion } from "framer-motion";
import { Search, PenTool, Hammer, RefreshCw, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const steps = [
  {
    icon: <Search className="w-6 h-6" />,
    title: "Understand",
    description: "We dive deep into your business goals, current data stack, and pain points. No coding yet—just listening and strategy."
  },
  {
    icon: <PenTool className="w-6 h-6" />,
    title: "Review & Plan",
    description: "We propose a roadmap. You get a clear scope of work, timeline, and architectural design before we write a single line of SQL."
  },
  {
    icon: <Hammer className="w-6 h-6" />,
    title: "Build",
    description: "Our engineers get to work. We set up pipelines, warehouses, and dashboards. We keep you updated with regular sprints."
  },
  {
    icon: <RefreshCw className="w-6 h-6" />,
    title: "Iterate",
    description: "We review the solution with you. Does it answer your questions? We refine and tweak until it's perfect."
  },
  {
    icon: <CheckCircle2 className="w-6 h-6" />,
    title: "Delivery & Training",
    description: "Handover. We don't just give you a login; we train your team to use the tools effectively. Documentation included."
  }
];

export default function Process() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="How We Work"
          subtitle="Our Process"
          description="A transparent, agile approach to delivering data solutions that work."
        />

        <div className="mt-20 relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block" />
          <div className="absolute left-[28px] top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 md:hidden" />

          <div className="space-y-24">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`flex flex-col md:flex-row gap-8 items-start md:items-center ${
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content Side */}
                <div className="flex-1 md:text-right w-full">
                   <div className={`${idx % 2 === 0 ? "md:text-left" : "md:text-right"} pl-20 md:pl-0 ${idx % 2 === 0 ? "" : "md:pr-20"}`}>
                    <h3 className="text-2xl font-bold font-heading text-primary mb-2">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                   </div>
                </div>

                {/* Icon Center */}
                <div className="absolute left-0 md:left-1/2 -translate-x-0 md:-translate-x-1/2 w-16 h-16 rounded-full bg-card border-4 border-background shadow-xl flex items-center justify-center z-10">
                  <div className="text-primary">{step.icon}</div>
                </div>

                {/* Empty Side for Balance */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="mt-24 text-center">
            <h3 className="text-2xl font-heading font-bold mb-6">Ready to start step 1?</h3>
            <Link href="/contact">
                <Button size="lg" className="rounded-full px-8 shadow-lg shadow-primary/20">
                    Book Discovery Call
                </Button>
            </Link>
        </div>
      </div>
    </div>
  );
}
