import { motion } from "motion/react";
import { Linkedin, MessageCircle, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-12 border-t border-border bg-card">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[60px]">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-[1.25rem] font-extrabold tracking-[-0.02em] text-foreground">DENNIS MBUGUA</span>
            <p className="text-[0.85rem] text-muted-foreground">
              Professional Virtual Assistant & Operational Partner
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-[0.9rem] font-semibold">
            <a href="#about" className="text-muted-foreground hover:text-primary transition-all duration-300 relative group py-1 hover:scale-[1.02]">
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#services" className="text-muted-foreground hover:text-primary transition-all duration-300 relative group py-1 hover:scale-[1.02]">
              Expertise
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#portfolio" className="text-muted-foreground hover:text-primary transition-all duration-300 relative group py-1 hover:scale-[1.02]">
              Portfolio
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-primary transition-all duration-300 relative group py-1 hover:scale-[1.02]">
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://wa.me/254702516980" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:scale-110 transition-all duration-300">
              <MessageCircle className="h-5 w-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:scale-110 transition-all duration-300">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="mailto:mmbuguahh@gmai.com" className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:scale-110 transition-all duration-300">
              <Mail className="h-5 w-5" />
            </a>
          </div>
          
          <div className="text-[0.85rem] text-muted-foreground">
            © {currentYear} Dennis Mbugua. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

