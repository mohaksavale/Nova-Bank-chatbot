import { useEffect, useState } from "react";
import { Menu, X, Landmark } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-smooth ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="container mx-auto">
        <nav
          className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-smooth ${
            scrolled ? "glass-strong shadow-card" : ""
          }`}
        >
          <a href="#" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary rounded-lg blur-md opacity-60 group-hover:opacity-100 transition-smooth" />
              <div className="relative bg-gradient-primary rounded-lg p-1.5">
                <Landmark className="h-4 w-4 text-primary-foreground" />
              </div>
            </div>
            <span className="font-display text-lg font-bold tracking-tight">
              Nova<span className="text-gradient">Bank AI</span>
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="#cta"
              className="hidden sm:inline-flex relative items-center gap-2 bg-gradient-primary text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-medium hover:shadow-glow transition-smooth"
            >
              Try Now
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-lg glass"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="md:hidden mt-2 glass-strong rounded-2xl p-4 animate-fade-up">
            <ul className="flex flex-col gap-1">
              <li>
                <a
                  href="#cta"
                  onClick={() => setOpen(false)}
                  className="block mt-2 text-center bg-gradient-primary text-primary-foreground px-3 py-2.5 rounded-lg text-sm font-medium"
                >
                  Try Now
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
