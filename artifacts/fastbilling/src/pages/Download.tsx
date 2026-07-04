import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Smartphone, Monitor, Apple, Command } from "lucide-react";

export default function Download() {
  return (
    <div className="pt-24 pb-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            FastBilling, wherever you are.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            Download our native apps for the best performance and deepest OS integration.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Desktop App */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card border rounded-3xl p-10 flex flex-col h-full"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <Monitor className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Desktop App</h2>
            <p className="text-muted-foreground mb-8 flex-grow">
              Power through your invoicing with keyboard shortcuts, offline mode, and native OS notifications. The fastest way to manage your billing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="w-full" size="lg">
                <Apple className="mr-2 h-5 w-5" /> Download for Mac
              </Button>
              <Button variant="outline" className="w-full" size="lg">
                <Command className="mr-2 h-5 w-5" /> Download for Windows
              </Button>
            </div>
          </motion.div>

          {/* Mobile App */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card border rounded-3xl p-10 flex flex-col h-full"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <Smartphone className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Mobile App</h2>
            <p className="text-muted-foreground mb-8 flex-grow">
              Send invoices from the coffee shop, check payment status on the train, and snap photos of receipts on the go. Your business in your pocket.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="w-full" size="lg">
                <Apple className="mr-2 h-5 w-5" /> App Store
              </Button>
              <Button variant="outline" className="w-full" size="lg">
                Google Play
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
