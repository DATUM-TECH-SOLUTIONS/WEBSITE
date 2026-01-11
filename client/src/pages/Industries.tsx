import { motion } from "framer-motion";
import { TrendingUp, ShoppingBag, Rocket, Settings, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { SectionHeader } from "@/components/SectionHeader";

const industries = [
  {
    icon: <TrendingUp className="w-8 h-8 text-green-400" />,
    title: "Finance",
    description: "Automate reporting, track portfolio performance in real-time, and ensure data compliance.",
    tags: ["Risk Analysis", "Automated Reporting", "Compliance"]
  },
  {
    icon: <ShoppingBag className="w-8 h-8 text-pink-400" />,
    title: "Retail & E-commerce",
    description: "Analyze customer behavior, optimize inventory levels, and predict sales trends.",
    tags: ["Customer Segmentation", "Inventory Management", "Sales Forecasting"]
  },
  {
    icon: <Rocket className="w-8 h-8 text-orange-400" />,
    title: "Startups",
    description: "Set up your data infrastructure right from day one. Scalable solutions for high-growth teams.",
    tags: ["Growth Metrics", "Investor Dashboards", "Scalable Stack"]
  },
  {
    icon: <Settings className="w-8 h-8 text-blue-400" />,
    title: "Operations",
    description: "Streamline logistics, track manufacturing efficiency, and identify bottlenecks.",
    tags: ["Supply Chain", "Efficiency Tracking", "Process Mining"]
  },
  {
    icon: <Users className="w-8 h-8 text-purple-400" />,
    title: "Sales & Marketing",
    description: "Connect your CRM to marketing platforms for unified attribution and ROI tracking.",
    tags: ["Attribution", "Lead Scoring", "CRM Integration"]
  }
];

export default function Industries() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Industries We Serve"
          subtitle="Sectors"
          description="We bring domain expertise across various sectors to deliver relevant, high-impact solutions."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {industries.map((industry, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 shadow-lg hover:shadow-primary/5 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors pointer-events-none" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 bg-background rounded-xl flex items-center justify-center border border-border mb-6 shadow-sm">
                  {industry.icon}
                </div>
                
                <h3 className="text-2xl font-bold font-heading mb-3">{industry.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {industry.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {industry.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
          
          {/* Call to Action Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex flex-col justify-center items-center text-center p-8 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/20"
          >
            <h3 className="text-2xl font-bold font-heading mb-3">Your Industry?</h3>
            <p className="text-muted-foreground mb-8">
              Don't see your sector? Data principles apply universally. Let's talk about your specific needs.
            </p>
            <Link href="/contact">
              <Button className="w-full">
                Contact Us <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
