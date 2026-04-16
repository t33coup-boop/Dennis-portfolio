import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, Linkedin, Twitter, Instagram, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import React, { useState } from "react";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const text = `Hello Dennis, my name is ${formData.firstName} ${formData.lastName}. 
Email: ${formData.email}
Message: ${formData.message}`;
      const encodedText = encodeURIComponent(text);
      window.open(`https://wa.me/254702516980?text=${encodedText}`, "_blank");
    }
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-[100px]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-primary mb-4 inline-block">
              Contact
            </span>
            <h2 className="text-[3rem] font-bold tracking-[-0.04em] leading-[1.1] mb-6 text-foreground">
              Let's Build <br />
              Something Great.
            </h2>
            <p className="text-[1.1rem] leading-[1.6] text-muted-foreground mb-12 max-w-[440px]">
              Ready to streamline your business and reclaim your time? Send me a message, and I'll get back to you within 24 hours.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-[0.7rem] font-bold uppercase tracking-[0.05em] text-muted-foreground mb-1">Email</div>
                  <a href="mailto:mmbuguahh@gmai.com" className="text-[1rem] font-semibold text-foreground hover:text-primary transition-colors">
                    mmbuguahh@gmai.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-[0.7rem] font-bold uppercase tracking-[0.05em] text-muted-foreground mb-1">Phone</div>
                  <a href="tel:+254702516980" className="text-[1rem] font-semibold text-foreground hover:text-primary transition-colors">
                    +254 702 516 980
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <Button variant="outline" size="icon" className="rounded-lg border-border" asChild>
                <a href="https://wa.me/254702516980" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="icon" className="rounded-lg border-border" asChild>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="icon" className="rounded-lg border-border" asChild>
                <a href="mailto:mmbuguahh@gmai.com">
                  <Mail className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="border border-border shadow-xl bg-card rounded-[16px]">
              <CardContent className="p-8">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[0.7rem] font-bold uppercase tracking-[0.05em] text-muted-foreground">First Name</label>
                      <Input 
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="John" 
                        className={`bg-slate-50 border-border h-12 ${errors.firstName ? 'border-destructive' : ''}`} 
                      />
                      {errors.firstName && <p className="text-[0.7rem] text-destructive font-medium">{errors.firstName}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-[0.7rem] font-bold uppercase tracking-[0.05em] text-muted-foreground">Last Name</label>
                      <Input 
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Doe" 
                        className={`bg-slate-50 border-border h-12 ${errors.lastName ? 'border-destructive' : ''}`} 
                      />
                      {errors.lastName && <p className="text-[0.7rem] text-destructive font-medium">{errors.lastName}</p>}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[0.7rem] font-bold uppercase tracking-[0.05em] text-muted-foreground">Email Address</label>
                    <Input 
                      name="email"
                      type="email" 
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com" 
                      className={`bg-slate-50 border-border h-12 ${errors.email ? 'border-destructive' : ''}`} 
                    />
                    {errors.email && <p className="text-[0.7rem] text-destructive font-medium">{errors.email}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[0.7rem] font-bold uppercase tracking-[0.05em] text-muted-foreground">Message</label>
                    <Textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project..." 
                      className={`min-h-[150px] bg-slate-50 border-border resize-none p-4 ${errors.message ? 'border-destructive' : ''}`} 
                    />
                    {errors.message && <p className="text-[0.7rem] text-destructive font-medium">{errors.message}</p>}
                  </div>
                  <Button type="submit" className="w-full h-14 text-lg font-bold rounded-lg bg-primary hover:bg-primary/90 text-white">
                    Send Message
                    <Send className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

