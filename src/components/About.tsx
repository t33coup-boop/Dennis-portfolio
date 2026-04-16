import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";

export default function About() {
  return (
    <section id="about" className="py-20 overflow-hidden bg-background">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-video rounded-[16px] overflow-hidden shadow-xl border border-border">
              <img
                src="https://picsum.photos/seed/workspace/1200/800"
                alt="Workspace"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <span className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-primary mb-4 inline-block">
              About Me
            </span>
            <h2 className="text-[3rem] font-bold tracking-[-0.04em] leading-[1.1] mb-4 text-foreground">
              More than just <br />
              an assistant.
            </h2>
            <p className="text-[1.1rem] leading-[1.6] text-muted-foreground">
              For the past three years, I've dedicated myself to helping entrepreneurs and businesses reclaim their most valuable asset: time. My journey has taken me from the fast-paced tech world of New York to the wellness industry in London and specialized clinics in Los Angeles.
            </p>
            <p className="text-[1.1rem] leading-[1.6] text-muted-foreground">
              I don't just complete tasks; I build systems. My core strengths in project management and client communication ensure that every project I touch is handled with the highest level of professionalism and care.
            </p>
            
            <div className="grid grid-cols-2 gap-10 pt-6">
              <div className="stat-item">
                <h3 className="text-[1.5rem] font-bold text-foreground">50+</h3>
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.05em] text-muted-foreground">Projects Completed</p>
              </div>
              <div className="stat-item">
                <h3 className="text-[1.5rem] font-bold text-foreground">100%</h3>
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.05em] text-muted-foreground">Client Satisfaction</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

