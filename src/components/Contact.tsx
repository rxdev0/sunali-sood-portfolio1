import { useState } from "react";
import { Send, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    details: "",
    timeline: "",
    budget: ""
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. I'll get back to you soon."
    });
    setFormData({
      name: "",
      email: "",
      details: "",
      timeline: "",
      budget: ""
    });
  };
  return <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-primary/10 blur-3xl opacity-30" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 space-y-4">
            <p className="text-primary font-medium text-sm tracking-wider uppercase">
              Let's collaborate
            </p>
            <h2 className="text-4xl md:text-5xl font-heading font-bold">
              Get in touch
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Have a product in mind? Let's build the experience together. 
              I'm always excited to discuss new projects and opportunities.
            </p>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Your name
                </label>
                <Input placeholder="John Doe" value={formData.name} onChange={e => setFormData({
                ...formData,
                name: e.target.value
              })} className="bg-secondary/50 border-border/50 focus:border-primary/50 h-12 rounded-xl" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Email address
                </label>
                <Input type="email" placeholder="john@company.com" value={formData.email} onChange={e => setFormData({
                ...formData,
                email: e.target.value
              })} className="bg-secondary/50 border-border/50 focus:border-primary/50 h-12 rounded-xl" required />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Timeline
                </label>
                <Select value={formData.timeline} onValueChange={value => setFormData({
                ...formData,
                timeline: value
              })}>
                  <SelectTrigger className="bg-secondary/50 border-border/50 focus:border-primary/50 h-12 rounded-xl">
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="asap">ASAP</SelectItem>
                    <SelectItem value="1-2-weeks">1-2 weeks</SelectItem>
                    <SelectItem value="1-month">Within a month</SelectItem>
                    <SelectItem value="flexible">Flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Budget range
                </label>
                <Select value={formData.budget} onValueChange={value => setFormData({
                ...formData,
                budget: value
              })}>
                  <SelectTrigger className="bg-secondary/50 border-border/50 focus:border-primary/50 h-12 rounded-xl">
                    <SelectValue placeholder="Select budget" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-5k">₹1,000 - ₹5,000</SelectItem>
                    <SelectItem value="5-10k">₹5,000 - ₹10,000</SelectItem>
                    <SelectItem value="10-25k">₹10,000 - ₹25,000</SelectItem>
                    <SelectItem value="25k+">₹25,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Project details
              </label>
              <Textarea placeholder="Tell me about your project, goals, and what success looks like for you..." value={formData.details} onChange={e => setFormData({
              ...formData,
              details: e.target.value
            })} className="bg-secondary/50 border-border/50 focus:border-primary/50 min-h-[150px] rounded-xl resize-none" required />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4">
              <div className="flex items-center gap-4">
                <a href="mailto:Sood.Sunali@gmail.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="w-5 h-5" />
                  <span className="text-sm">sood.sunali@gmail.com</span>
                </a>
                <a href="https://www.linkedin.com/in/sunalisood/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                  <Linkedin className="w-5 h-5" />
                  <span className="text-sm">LinkedIn</span>
                </a>
                <a href="https://www.behance.net/sunalisood" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/>
                  </svg>
                  <span className="text-sm">Behance</span>
                </a>
              </div>
              
              <Button type="submit" size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 transition-all duration-300 hover:shadow-[0_0_30px_hsl(16_100%_62%/0.4)]">
                Send message
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>;
};
export default Contact;