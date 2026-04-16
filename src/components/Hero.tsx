import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-background">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[60px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-[60px] items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-section"
          >
            <span className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-primary mb-4 inline-block">
              Expert Virtual Assistant
            </span>
            <h1 className="text-[3.5rem] md:text-[4.5rem] font-bold tracking-[-0.04em] leading-[1.1] mb-6 text-foreground">
              Precision in <br />
              Every Task.
            </h1>
            <p className="text-[1.1rem] leading-[1.6] text-muted-foreground mb-8 max-w-[440px]">
              Providing high-tier administrative, technical, and creative support for global businesses for over 3 years.
            </p>
            
            <div className="flex gap-10 mb-10">
              <div className="stat-item">
                <h3 className="text-[1.5rem] font-bold text-foreground">03+</h3>
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.05em] text-muted-foreground">Years Experience</p>
              </div>
              <div className="stat-item">
                <h3 className="text-[1.5rem] font-bold text-foreground">15+</h3>
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.05em] text-muted-foreground">Projects Managed</p>
              </div>
            </div>

            <div className="testimonial pt-8 border-t border-border max-w-[440px]">
              <p className="italic text-[1rem] leading-[1.6] text-muted-foreground mb-3">
                "Dennis transformed our backend operations. His attention to detail and proactive communication is exactly what a scaling company needs."
              </p>
              <p className="text-[0.85rem] font-semibold text-foreground">— CEO, Blue Sky Innovations</p>
            </div>

            <div className="mt-10">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-lg px-8 h-14 font-semibold text-lg" asChild>
                <a href="mailto:mmbuguahh@gmai.com">Hire Dennis Mbugua</a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-5">
              <div className="bg-card p-6 rounded-[16px] border border-border shadow-sm col-span-2 bg-slate-900 text-white border-none">
                <span className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-blue-300 mb-3 inline-block">Software Development</span>
                <h3 className="text-[1.1rem] font-bold mb-2">Blue Sky Innovations</h3>
                <p className="text-[0.85rem] leading-[1.5] opacity-80">Spearheading technical project management and internal workflow optimization for a New York-based development house.</p>
              </div>
              
              <div className="bg-card p-6 rounded-[16px] border border-border shadow-sm">
                <span className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-primary mb-3 inline-block">Beauty & Wellness</span>
                <h3 className="text-[1.1rem] font-bold mb-2">Pore Skin Lasers</h3>
                <p className="text-[0.85rem] leading-[1.5] text-muted-foreground">Managing scheduling, client communications, and administrative ops for LA's premier clinic.</p>
              </div>

              <div className="bg-card p-6 rounded-[16px] border border-border shadow-sm">
                <span className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-primary mb-3 inline-block">Fitness</span>
                <h3 className="text-[1.1rem] font-bold mb-2">Core Performance</h3>
                <p className="text-[0.85rem] leading-[1.5] text-muted-foreground">Overseeing digital strategy and community management for London's leading athletic center.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

