import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    quote: "Dennis has been an absolute game-changer for our operations. His attention to detail and ability to handle complex technical tasks at Blue Sky Innovations allowed our developers to focus entirely on coding.",
    author: "Sarah Jenkins",
    role: "Operations Director",
    company: "Blue Sky Innovations",
    rating: 5,
  },
  {
    quote: "Working with Dennis was the best decision for our gym. He managed our member inquiries and scheduling with such professionalism that our client satisfaction scores improved significantly.",
    author: "Mark Thompson",
    role: "Founder",
    company: "Core Performance",
    rating: 5,
  },
  {
    quote: "The efficiency Dennis brought to our clinic was remarkable. He's not just a VA; he's a strategic partner who understands the nuances of client communication in the cosmetic industry.",
    author: "Dr. Elena Rossi",
    role: "Medical Director",
    company: "Pore Skin Lasers",
    rating: 5,
  },
  {
    quote: "Dennis's project management skills are top-tier. He kept our complex software launch on track and handled every technical hurdle with ease.",
    author: "David Chen",
    role: "CTO",
    company: "TechFlow Systems",
    rating: 5
  },
  {
    quote: "I've worked with many VAs, but Dennis stands out for his proactive approach. He doesn't just wait for tasks; he suggests improvements.",
    author: "Jessica Williams",
    role: "CEO",
    company: "Lumina Marketing",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-background overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[60px]">
        <div className="mb-16">
          <span className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-primary mb-4 inline-block">
            Success Stories
          </span>
          <h2 className="text-[3rem] font-bold tracking-[-0.04em] leading-[1.1] mb-4 text-foreground">
            Client Feedback
          </h2>
          <p className="text-[1.1rem] text-muted-foreground max-w-2xl">
            Don't just take my word for it. Here's what my long-term partners have to say about our collaboration.
          </p>
        </div>

        <div className="relative px-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={testimonial.author} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="h-full"
                  >
                    <Card className="h-full border border-border shadow-sm bg-card rounded-[16px] relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                      <CardContent className="pt-12 pb-8 px-8">
                        <Quote className="absolute top-6 left-6 h-8 w-8 text-primary/10" />
                        <div className="flex gap-1 mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                          ))}
                        </div>
                        <p className="text-[1rem] italic leading-[1.6] mb-8 relative z-10 text-muted-foreground">
                          "{testimonial.quote}"
                        </p>
                        <div>
                          <div className="font-bold text-foreground text-[1rem]">{testimonial.author}</div>
                          <div className="text-[0.85rem] text-muted-foreground">
                            {testimonial.role}, {testimonial.company}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-12 h-10 w-10 border-border bg-background hover:bg-accent" />
            <CarouselNext className="-right-12 h-10 w-10 border-border bg-background hover:bg-accent" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}


