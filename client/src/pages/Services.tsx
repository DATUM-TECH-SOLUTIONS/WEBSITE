import { motion } from "framer-motion";
import { Link } from "wouter";
import { LayoutDashboard, Workflow, Database, ArrowRight, Code2, LineChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/SectionHeader";

export default function Services() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Our Services"
          subtitle="Expertise"
          description="Comprehensive data solutions tailored to your business goals."
        />

        <div className="grid gap-12 mt-16">
          <ServiceBlock
            id="dashboards"
            icon={<LayoutDashboard className="w-8 h-8 text-cyan-400" />}
            title="Dashboard & Reporting"
            description="Stop guessing and start knowing. We create intuitive, real-time dashboards that bring your data to life. Whether it's Executive Summaries, Sales Performance, or Operational Metrics, we visualize what matters."
            features={[
              "Real-time KPI tracking",
              "Custom PowerBI / Tableau development",
              "Interactive visualizations",
              "Automated PDF reporting"
            ]}
            image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2070"
            // HTML Comment: Data dashboard on screen
          />

          <ServiceBlock
            id="automation"
            reversed
            icon={<Workflow className="w-8 h-8 text-purple-400" />}
            title="Workflow Automation"
            description="Manual data entry is a waste of human potential. We build automated workflows that connect your apps to streamline operations, building websites, and customize software."
            features={[
              "Building websites",
              "Customize software",
              "Custom API connectors",
              "Error handling & logging"
            ]}
            image="https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?auto=format&fit=crop&q=80&w=2070"
            // HTML Comment: Software development abstract
          />

          <ServiceBlock
            id="engineering"
            icon={<Database className="w-8 h-8 text-indigo-400" />}
            title="Data Engineering"
            description="Great insights require great data. We build the pipelines and warehouses that serve as the foundation for your analytics. Clean, reliable, and secure."
            features={[
              "ETL/ELT Pipeline development",
              "Data Warehousing (Snowflake, BigQuery)",
              "Data cleaning & transformation",
              "Database migration"
            ]}
            image="https://cdn.prod.website-files.com/64fef88ee8b22d3d21b715a2/657c2bfd9d07f76a47c70ce8_64c0dfda42c1ee625bb4640c_Blog%2520image%2520(1).webp"
            // HTML Comment: Data engineering visualization
          />
        </div>

        <div className="mt-24 text-center bg-primary/5 rounded-3xl p-12 border border-primary/10">
          <h2 className="text-3xl font-heading font-bold mb-6">Need a custom solution?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Every business is unique. We love solving complex, non-standard data problems.
          </p>
          <Link href="/contact">
            <Button size="lg" className="rounded-full">Get in Touch</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

function ServiceBlock({ 
  id,
  title, 
  description, 
  features, 
  image, 
  icon,
  reversed = false 
}: { 
  id: string,
  title: string, 
  description: string, 
  features: string[], 
  image: string,
  icon: React.ReactNode,
  reversed?: boolean
}) {
  return (
    <div id={id} className={`flex flex-col ${reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center bg-card rounded-3xl p-8 lg:p-12 border border-border shadow-lg`}>
      <div className="flex-1 space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-background border border-border flex items-center justify-center shadow-inner">
          {icon}
        </div>
        <h2 className="text-3xl font-heading font-bold">{title}</h2>
        <p className="text-muted-foreground text-lg leading-relaxed">{description}</p>
        
        <ul className="space-y-3 pt-4">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="font-medium text-foreground/80">{feature}</span>
            </li>
          ))}
        </ul>

        <div className="pt-6">
          <Link href="/contact">
            <Button variant="outline" className="group border-primary/30 hover:border-primary hover:bg-primary/5">
              Discuss {title.split(' ')[0]} 
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
      
      <div className="flex-1 w-full">
        <div className="relative aspect-video rounded-2xl overflow-hidden border border-border shadow-2xl group">
          <div className="absolute inset-0 bg-primary/20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500 z-10" />
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
          />
        </div>
      </div>
    </div>
  );
}
