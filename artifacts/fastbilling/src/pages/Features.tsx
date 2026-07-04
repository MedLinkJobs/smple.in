import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Zap, 
  CreditCard, 
  FileText, 
  BellRing, 
  BarChart, 
  Globe2, 
  ShieldCheck, 
  Smartphone 
} from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: "Beautiful Invoices",
      desc: "Customize invoices with your logo and brand colors. Look professional without the effort."
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "Lightning Fast Creation",
      desc: "Auto-fill client details and line items. Duplicate past invoices in one click."
    },
    {
      icon: <CreditCard className="h-8 w-8 text-primary" />,
      title: "Accept Payments Anywhere",
      desc: "Let clients pay via credit card, ACH, or Apple Pay directly from the invoice link."
    },
    {
      icon: <BellRing className="h-8 w-8 text-primary" />,
      title: "Automated Reminders",
      desc: "Stop chasing clients. We'll automatically send gentle nudges when invoices are past due."
    },
    {
      icon: <BarChart className="h-8 w-8 text-primary" />,
      title: "Actionable Insights",
      desc: "See your cash flow at a glance. Know who owes you what, when it's due, and how you're growing."
    },
    {
      icon: <Globe2 className="h-8 w-8 text-primary" />,
      title: "Multi-Currency",
      desc: "Bill clients anywhere in the world. We handle the currency conversion seamlessly."
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: "Bank-Grade Security",
      desc: "Your data is encrypted and backed up securely. We never sell your information."
    },
    {
      icon: <Smartphone className="h-8 w-8 text-primary" />,
      title: "Mobile Apps",
      desc: "Run your business from anywhere with our native iOS and Android applications."
    }
  ];

  return (
    <div className="pt-24 pb-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Features that work <span className="text-muted-foreground">for you.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            Everything you need to run your freelance business or agency smoothly, 
            without the bloat of traditional accounting software.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-card border rounded-2xl p-6 hover:shadow-md transition-shadow"
            >
              <div className="mb-6 bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-primary/5 rounded-3xl p-12 text-center border border-primary/10">
          <h2 className="text-3xl font-bold mb-6">See FastBilling in action</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Book a personalized 15-minute walkthrough to see how FastBilling can streamline your specific workflow.
          </p>
          <Button size="lg" className="rounded-full px-8 h-14 text-base" asChild>
            <Link href="/book-demo">Book a Demo</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
