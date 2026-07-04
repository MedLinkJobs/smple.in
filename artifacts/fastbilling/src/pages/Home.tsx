import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Zap, BarChart3, Shield, Clock } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 md:pt-36 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-background to-background -z-10" />
        <div className="container px-4 mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary mb-8 font-medium text-sm">
              <Zap className="h-4 w-4" />
              <span>FastBilling 2.0 is now live</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
              Billing so fast, <br className="hidden md:block" />
              <span className="text-muted-foreground">it feels like cheating.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Stop fighting with clunky accounting software. Create, send, and track professional invoices in seconds, not hours. Get paid faster and get back to what you love.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="rounded-full px-8 w-full sm:w-auto h-14 text-base" asChild>
                <Link href="/book-demo">
                  Start free trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 w-full sm:w-auto h-14 text-base" asChild>
                <Link href="/features">See how it works</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-20 relative mx-auto max-w-5xl rounded-2xl border border-border/50 bg-card/50 backdrop-blur-xl shadow-2xl p-2 md:p-4"
          >
            <div className="rounded-xl overflow-hidden bg-background border shadow-sm aspect-[16/9] flex items-center justify-center relative">
              {/* Abstract Dashboard Mockup */}
              <div className="absolute inset-0 bg-secondary/30" />
              <div className="absolute inset-x-0 top-0 h-12 border-b bg-card flex items-center px-4 gap-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive/50" />
                  <div className="w-3 h-3 rounded-full bg-primary/50" />
                  <div className="w-3 h-3 rounded-full bg-accent/50" />
                </div>
              </div>
              <div className="absolute inset-y-0 left-0 top-12 w-48 border-r bg-card/50 hidden md:block p-4 space-y-4">
                <div className="h-6 bg-secondary rounded w-3/4" />
                <div className="h-6 bg-secondary rounded w-1/2" />
                <div className="h-6 bg-secondary rounded w-2/3" />
                <div className="h-6 bg-secondary rounded w-5/6" />
              </div>
              <div className="absolute inset-0 top-12 md:left-48 p-6 md:p-8 flex flex-col gap-6">
                <div className="flex justify-between items-center">
                  <div className="h-8 bg-secondary rounded w-40" />
                  <div className="h-8 bg-primary/20 rounded w-24" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="h-24 bg-card border rounded-xl" />
                  <div className="h-24 bg-card border rounded-xl" />
                  <div className="h-24 bg-card border rounded-xl" />
                </div>
                <div className="flex-1 bg-card border rounded-xl" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-secondary/30">
        <div className="container px-4 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Everything you need. <br />Nothing you don't.</h2>
            <p className="text-lg text-muted-foreground">We stripped away the complexity of traditional accounting software to give you exactly what matters: getting paid quickly and easily.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Clock className="h-6 w-6 text-primary" />,
                title: "Instant Invoicing",
                desc: "Create and send professional invoices in under 30 seconds. Save templates for recurring clients."
              },
              {
                icon: <BarChart3 className="h-6 w-6 text-primary" />,
                title: "Clear Analytics",
                desc: "Know exactly what's paid, what's pending, and what's overdue with zero accounting jargon."
              },
              {
                icon: <Shield className="h-6 w-6 text-primary" />,
                title: "Secure Payments",
                desc: "Accept credit cards and bank transfers instantly. Bank-level security built in automatically."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card p-8 rounded-2xl border shadow-sm"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="container px-4 mx-auto relative">
          <div className="max-w-4xl mx-auto text-center bg-card rounded-3xl p-12 md:p-20 border shadow-lg">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to stop dreading your books?</h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Join thousands of freelancers and small businesses who have switched to a better way of billing.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="rounded-full px-8 h-14 text-base w-full sm:w-auto" asChild>
                <Link href="/pricing">View Pricing</Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base w-full sm:w-auto" asChild>
                <Link href="/book-demo">Talk to Sales</Link>
              </Button>
            </div>
            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> 14-day free trial</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> No credit card required</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
