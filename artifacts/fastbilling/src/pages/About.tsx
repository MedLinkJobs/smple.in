import React from "react";
import { motion } from "framer-motion";
import { Heart, Users, Target } from "lucide-react";

export default function About() {
  return (
    <div className="pt-24 pb-32">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About FastBilling</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We're on a mission to rid the world of complicated accounting software.
          </p>
        </motion.div>

        <div className="prose prose-lg dark:prose-invert mx-auto mb-20">
          <p>
            FastBilling started in 2023 with a simple frustration: why does getting paid have to be so difficult?
            As freelancers ourselves, we spent hours every month wrestling with bloated accounting platforms 
            that were designed for massive corporations with dedicated finance teams, not independent creators.
          </p>
          <p>
            We wanted a tool that let us create an invoice, send it, and get paid—all in under a minute. 
            When we couldn't find one that didn't look like it was built in 1998, we built it ourselves.
          </p>
          <p>
            Today, FastBilling helps thousands of freelancers, agencies, and small businesses look professional, 
            stay organized, and get paid faster. We believe software should be opinionated, beautiful, and 
            get out of your way.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-card border rounded-2xl p-8 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Simplicity First</h3>
            <p className="text-muted-foreground text-sm">We say no to feature bloat so you can focus on your work.</p>
          </div>
          <div className="bg-card border rounded-2xl p-8 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Built for You</h3>
            <p className="text-muted-foreground text-sm">Designed specifically for independents, not massive enterprises.</p>
          </div>
          <div className="bg-card border rounded-2xl p-8 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Independent</h3>
            <p className="text-muted-foreground text-sm">We're proudly bootstrapped and answer only to our customers.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
