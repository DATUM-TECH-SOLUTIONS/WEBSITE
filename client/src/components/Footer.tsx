import { Terminal, Linkedin, Phone } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 cursor-pointer">
              <div className="bg-primary/10 p-2 rounded-lg">
                <Terminal className="w-6 h-6 text-primary" />
              </div>
              <span className="text-xl font-bold font-heading tracking-wide">DATUM</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Helping businesses make sense of their data. Your partner in analytics, automation, and growth.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4 text-foreground">Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/services" className="hover:text-primary transition-colors">Data Dashboards</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Workflow Automation</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Data Engineering</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Consulting</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4 text-foreground">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/process" className="hover:text-primary transition-colors">Our Process</Link></li>
              <li><Link href="/industries" className="hover:text-primary transition-colors">Industries</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4 text-foreground">Connect</h3>
            <div className="flex flex-col gap-3">
              <a href="https://www.linkedin.com/feed/update/urn:li:activity:7416001482518347776" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
                <span>LinkedIn</span>
              </a>
              <a href="tel:+919330106601" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone className="w-5 h-5" />
                <span>+91 93301 06601</span>
              </a>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              © {new Date().getFullYear()} Datum Analytics.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
