import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border h-20 flex items-center">
      <div className="max-w-[1440px] w-full mx-auto px-6 lg:px-[60px]">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-[1.25rem] font-extrabold tracking-[-0.02em] text-foreground">DENNIS MBUGUA</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-10 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[0.9rem] font-medium text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-[1.02]"
              >
                {link.name}
              </a>
            ))}
            <Button variant="default" size="sm" className="bg-primary hover:bg-primary/90 rounded-lg px-6 h-10 font-semibold" asChild>
              <a href="mailto:mmbuguahh@gmai.com">Hire Me</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-[1.02] active:scale-95"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-background border-b border-border px-4 pt-2 pb-6 space-y-1"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-md"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4">
            <Button className="w-full" asChild>
              <a href="mailto:mmbuguahh@gmai.com">Hire Me</a>
            </Button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
