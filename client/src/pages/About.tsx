import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="About Datum"
          subtitle="Our Mission"
          centered={false}
        />
        
        <div className="grid lg:grid-cols-2 gap-16 mt-8">
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              <strong className="text-foreground">Datum</strong> was founded on a simple belief: data shouldn't be a burden; it should be a superpower.
            </p>
            <p>
              In today's digital landscape, businesses are drowning in data but starving for insights. We saw too many companies struggle with messy spreadsheets, disjointed tools, and broken workflows.
            </p>
            <p>
              We built Datum to be the partner we wished we had. We are a team of data engineers, analysts, and automation experts dedicated to bringing clarity to chaos.
            </p>
            <p>
              Our philosophy is simple: <strong>Build it right, build it to last.</strong> We don't believe in band-aid fixes. We architect robust data ecosystems that grow with your business.
            </p>
          </div>
          
          <div className="relative">
             <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative">
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10"></div>
                <img 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2070" 
                    alt="Team collaboration" 
                    className="w-full h-full object-cover"
                />
                {/* HTML Comment: Team working together in modern office */}
             </div>
             
             {/* Float Card */}
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2 }}
               className="absolute -bottom-8 -left-8 bg-card p-6 rounded-xl border border-border shadow-xl max-w-xs hidden md:block"
             >
               <p className="font-heading font-bold text-xl mb-1">Extended Team</p>
               <p className="text-sm text-muted-foreground">
                 Think of us not as vendors, but as your internal data department—just remote.
               </p>
             </motion.div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-32">
            <h2 className="text-3xl font-heading font-bold mb-12 text-center">Our Core Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
                <ValueCard 
                    number="01" 
                    title="Clarity First" 
                    text="If the data isn't easy to understand, it's useless. We prioritize clean design and clear communication." 
                />
                <ValueCard 
                    number="02" 
                    title="Automation" 
                    text="If you do it more than twice, automate it. We hate manual repetitive work as much as you do." 
                />
                <ValueCard 
                    number="03" 
                    title="Transparency" 
                    text="No black boxes. We document everything and ensure you own your data and your code." 
                />
            </div>
        </div>
      </div>
    </div>
  );
}

function ValueCard({ number, title, text }: { number: string, title: string, text: string }) {
    return (
        <div className="p-8 rounded-2xl bg-muted/30 border border-white/5 hover:bg-muted/50 transition-colors">
            <span className="text-4xl font-bold text-primary/20 font-heading mb-4 block">{number}</span>
            <h3 className="text-xl font-bold font-heading mb-3">{title}</h3>
            <p className="text-muted-foreground">{text}</p>
        </div>
    )
}
