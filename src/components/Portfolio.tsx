import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Blue Sky Innovations",
    location: "New York, NY",
    industry: "Software Development",
    role: "Technical Operations Assistant",
    description: "Streamlined internal documentation and managed technical support tickets for a fast-growing software firm. Improved response times by 40% through optimized workflow implementation.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    tags: ["Project Management", "Technical Support", "CRM"],
  },
  {
    title: "Core Performance",
    location: "London, UK",
    industry: "Fitness & Wellness",
    role: "Administrative & Marketing VA",
    description: "Managed member communications, handled scheduling for personal trainers, and coordinated social media campaigns for a premium London gym.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
    tags: ["Scheduling", "Marketing", "Client Relations"],
  },
  {
    title: "Pore Skin Lasers",
    location: "Los Angeles, CA",
    industry: "Cosmetic Clinic",
    role: "Client Experience Coordinator",
    description: "Handled high-volume appointment bookings and patient inquiries for a busy LA clinic. Implemented a new automated follow-up system that increased re-booking rates.",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80",
    tags: ["Customer Service", "Automation", "Admin"],
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[60px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-primary mb-4 inline-block">
              Portfolio
            </span>
            <h2 className="text-[3rem] font-bold tracking-[-0.04em] leading-[1.1] mb-4 text-foreground">
              Featured Partnerships
            </h2>
            <p className="text-[1.1rem] text-muted-foreground max-w-xl">
              A selection of global businesses I've helped scale through dedicated virtual assistance and operational excellence.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-card rounded-[24px] border border-border shadow-sm flex flex-col overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <span className="text-white text-sm font-medium flex items-center gap-2">
                    View Project Details <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>

              <div className="p-8 flex flex-col flex-1">
                <span className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-primary mb-3 inline-block">
                  {project.industry}
                </span>
                <h3 className="text-[1.5rem] font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-[0.95rem] leading-[1.6] text-muted-foreground mb-6 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="bg-accent/50 text-accent-foreground border-none px-3 py-1 rounded-full text-[0.7rem] font-bold uppercase tracking-wider">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

