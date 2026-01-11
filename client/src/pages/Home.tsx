import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, BarChart2, Database, Zap, Settings, Shield, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/SectionHeader";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-secondary/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-semibold mb-8">
              Data Analytics & Automation Agency
            </span>
            <h1 className="text-4xl md:text-7xl font-heading font-extrabold tracking-tight mb-8 leading-tight">
              One Stop For All Your <br />
              <span className="text-gradient-cyan">Data Problems</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              We help businesses unlock the true potential of their data through modern engineering,
              insightful dashboards, and powerful automation workflows.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 rounded-full">
                  Book a Consultation
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-primary/20 hover:bg-primary/5 rounded-full group">
                  View Services <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Logo Ticker Placeholder */}
      <div className="border-y border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto py-8">
          <p className="text-center text-muted-foreground text-sm font-semibold uppercase tracking-widest mb-6">
            Trusted by forward-thinking companies
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Using text for logos to keep it simple but you could use SVGs */}
            <span className="text-xl font-bold font-heading">ACME Corp</span>
            <span className="text-xl font-bold font-heading">Globex</span>
            <span className="text-xl font-bold font-heading">Soylent</span>
            <span className="text-xl font-bold font-heading">Initech</span>
            <span className="text-xl font-bold font-heading">Umbrella</span>
          </div>
        </div>
      </div>

      {/* Services Highlight */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="What We Do"
            subtitle="Our Expertise"
            description="We bridge the gap between complex data and actionable business insights."
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard
              icon={<BarChart2 className="w-10 h-10 text-cyan-400" />}
              title="Dashboards & Reporting"
              description="Visualize your KPIs in real-time. We build custom dashboards that tell the story behind your numbers."
            />
            <ServiceCard
              icon={<Database className="w-10 h-10 text-indigo-400" />}
              title="Data Engineering"
              description="Robust pipelines that collect, clean, and store your data securely and efficiently."
            />
            <ServiceCard
              icon={<Zap className="w-10 h-10 text-purple-400" />}
              title="Workflow Automation"
              description="Eliminate manual tasks. We automate your business processes to save time and reduce errors."
            />
          </div>
        </div>
      </section>

      {/* Why Datum */}
      <section className="py-24 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader
                centered={false}
                title="Why Choose Datum?"
                subtitle="The Difference"
                description="We don't just deliver code; we deliver outcomes. Our team acts as an extension of your business."
              />
              
              <div className="space-y-6">
                <FeatureRow
                  icon={<Settings className="w-6 h-6 text-primary" />}
                  title="Tailored Solutions"
                  text="No cookie-cutter templates. We build exactly what your business needs to grow."
                />
                <FeatureRow
                  icon={<Shield className="w-6 h-6 text-primary" />}
                  title="Enterprise Grade"
                  text="Security and scalability are built-in from day one, not added as an afterthought."
                />
                <FeatureRow
                  icon={<Globe className="w-6 h-6 text-primary" />}
                  title="End-to-End Support"
                  text="From strategy to implementation and maintenance, we're with you every step."
                />
              </div>

              <div className="mt-10">
                <Link href="/about">
                  <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10">
                    More About Us
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              {/* Abstract Visual Representation */}
              <div className="relative aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10 p-8 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
                {/* HTML Comment for Image: Dashboard analytics abstract visual */}
                
                <div className="grid grid-cols-2 gap-4 w-full h-full p-4">
                  <motion.div 
                    whileHover={{ scale: 1.05 }} 
                    className="bg-background/80 backdrop-blur-md rounded-xl p-6 border border-white/5 shadow-xl flex flex-col justify-between"
                  >
                    <div className="h-2 w-12 bg-primary/50 rounded-full mb-4"></div>
                    <div className="space-y-2">
                      <div className="h-12 w-full bg-primary/20 rounded-lg"></div>
                      <div className="h-8 w-3/4 bg-primary/10 rounded-lg"></div>
                    </div>
                  </motion.div>
                  <motion.div 
                    whileHover={{ scale: 1.05 }} 
                    className="bg-background/80 backdrop-blur-md rounded-xl p-6 border border-white/5 shadow-xl flex flex-col justify-between mt-8"
                  >
                     <div className="flex gap-2 mb-4">
                       <div className="w-3 h-3 rounded-full bg-red-400"></div>
                       <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                       <div className="w-3 h-3 rounded-full bg-green-400"></div>
                     </div>
                     <div className="h-20 w-full bg-secondary/10 rounded-lg border border-secondary/20"></div>
                  </motion.div>
                  <motion.div 
                    whileHover={{ scale: 1.05 }} 
                    className="col-span-2 bg-background/80 backdrop-blur-md rounded-xl p-6 border border-white/5 shadow-xl flex items-center gap-6"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center">
                      <Zap className="text-white w-6 h-6" />
                    </div>
                    <div>
                      <div className="h-4 w-32 bg-white/20 rounded mb-2"></div>
                      <div className="h-3 w-48 bg-white/10 rounded"></div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Ready to transform your data?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Let's discuss how we can build the perfect data solution for your business.
          </p>
          <Link href="/contact">
            <Button size="lg" className="h-16 px-10 text-xl rounded-full bg-white text-background hover:bg-gray-100 shadow-xl">
              Start Your Project
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-colors shadow-lg shadow-black/20 group"
    >
      <div className="mb-6 bg-background/50 w-20 h-20 rounded-2xl flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold font-heading mb-3 text-foreground group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}

function FeatureRow({ icon, title, text }: { icon: React.ReactNode, title: string, text: string }) {
  return (
    <div className="flex gap-4">
      <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
        {icon}
      </div>
      <div>
        <h4 className="text-lg font-bold font-heading mb-1">{title}</h4>
        <p className="text-muted-foreground text-sm">{text}</p>
      </div>
    </div>
  );
}
