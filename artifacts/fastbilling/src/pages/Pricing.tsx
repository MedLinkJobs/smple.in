import React from "react";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Pricing() {
  return (
    <div className="pt-24 pb-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Simple, transparent pricing</h1>
          <p className="text-xl text-muted-foreground">
            No hidden fees. No confusing tiers. Just one plan that gives you everything.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Free Tier */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-card border rounded-3xl p-8 md:p-12"
          >
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-2">Starter</h2>
              <p className="text-muted-foreground">Perfect for testing the waters.</p>
            </div>
            <div className="mb-8">
              <span className="text-5xl font-bold">$0</span>
              <span className="text-muted-foreground">/mo</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3"><Check className="h-5 w-5 text-primary" /> Up to 3 invoices/month</li>
              <li className="flex items-center gap-3"><Check className="h-5 w-5 text-primary" /> Basic templates</li>
              <li className="flex items-center gap-3 text-muted-foreground"><X className="h-5 w-5" /> No online payments</li>
              <li className="flex items-center gap-3 text-muted-foreground"><X className="h-5 w-5" /> FastBilling branding</li>
            </ul>
            <Button variant="outline" className="w-full rounded-full h-12" asChild>
              <Link href="/contact">Get Started</Link>
            </Button>
          </motion.div>

          {/* Pro Tier */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 bg-primary-foreground text-primary px-4 py-1 rounded-bl-xl rounded-tr-3xl text-sm font-bold">
              Most Popular
            </div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-2">Professional</h2>
              <p className="text-primary-foreground/80">Everything you need to grow.</p>
            </div>
            <div className="mb-8">
              <span className="text-5xl font-bold">$15</span>
              <span className="text-primary-foreground/80">/mo</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3"><Check className="h-5 w-5" /> Unlimited invoices</li>
              <li className="flex items-center gap-3"><Check className="h-5 w-5" /> Accept online payments (2.9% + 30¢)</li>
              <li className="flex items-center gap-3"><Check className="h-5 w-5" /> Custom branding</li>
              <li className="flex items-center gap-3"><Check className="h-5 w-5" /> Automated reminders</li>
              <li className="flex items-center gap-3"><Check className="h-5 w-5" /> Multi-currency support</li>
            </ul>
            <Button variant="secondary" className="w-full rounded-full h-12 text-primary hover:bg-white" asChild>
              <Link href="/contact">Start 14-Day Free Trial</Link>
            </Button>
          </motion.div>
        </div>
        
        <div className="mt-20 text-center text-muted-foreground">
          <p>Need custom terms or API access? <Link href="/contact" className="text-primary hover:underline">Contact our sales team</Link></p>
        </div>
      </div>
    </div>
  );
}
