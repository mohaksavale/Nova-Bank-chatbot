import { Landmark, Twitter, Github, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border/60 py-12 mt-12">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-primary rounded-lg p-1.5">
              <Landmark className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-bold">
              Nova<span className="text-gradient">Bank AI</span>
            </span>
          </div>

          <ul className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-foreground transition-smooth">About</a></li>
            <li><a href="#" className="hover:text-foreground transition-smooth">Security</a></li>
            <li><a href="#" className="hover:text-foreground transition-smooth">Contact</a></li>
            <li><a href="#" className="hover:text-foreground transition-smooth">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-foreground transition-smooth">Terms</a></li>
          </ul>

          <div className="flex items-center gap-2">
            {[Twitter, Github, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="glass p-2.5 rounded-lg hover:bg-secondary hover:text-cyan transition-smooth"
                aria-label="social"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border/40 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} NovaBank AI. All rights reserved. Banking services provided by partner regulated institutions.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
