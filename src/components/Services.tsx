import { motion } from "motion/react";
import { 
  Briefcase, 
  Code, 
  Palette, 
  MessageSquare, 
  Calendar, 
  Settings,
  BarChart3,
  Mail
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const services = [
  {
    title: "Administrative Support",
    description: "Email management, scheduling, data entry, and travel arrangements to keep your business running smoothly.",
    icon: Calendar,
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    title: "Technical Assistance",
    description: "CRM management, basic web updates, software troubleshooting, and technical documentation.",
    icon: Settings,
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    title: "Creative Services",
    description: "Social media graphics, basic video editing, copywriting, and presentation design.",
    icon: Palette,
    color: "bg-pink-500/10 text-pink-500",
  },
  {
    title: "Project Management",
    description: "Overseeing timelines, coordinating teams, and ensuring deliverables are met on time and within budget.",
    icon: Briefcase,
    color: "bg-orange-500/10 text-orange-500",
  },
  {
    title: "Client Communication",
    description: "Managing customer inquiries, handling support tickets, and maintaining professional client relationships.",
    icon: MessageSquare,
    color: "bg-green-500/10 text-green-500",
  },
  {
    title: "Data Analysis",
    description: "Generating reports, tracking KPIs, and providing actionable insights for business decisions.",
    icon: BarChart3,
    color: "bg-cyan-500/10 text-cyan-500",
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-accent/30">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[60px]">
        <div className="mb-16">
          <span className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-primary mb-4 inline-block">
            Expertise
          </span>
          <h2 className="text-[3rem] font-bold tracking-[-0.04em] leading-[1.1] mb-4 text-foreground">
            Comprehensive VA Solutions
          </h2>
          <p className="text-[1.1rem] text-muted-foreground max-w-2xl">
            I provide a wide range of services tailored to your business needs, allowing you to focus on what matters most.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border border-border shadow-sm hover:shadow-md transition-shadow bg-card rounded-[16px] p-2">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${service.color}`}>
                    <service.icon size={24} />
                  </div>
                  <CardTitle className="text-[1.25rem] font-bold">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-[0.9rem] leading-[1.6]">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

