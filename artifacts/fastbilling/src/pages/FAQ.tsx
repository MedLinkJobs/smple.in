import React from "react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "wouter";

export default function FAQ() {
  const faqs = [
    {
      question: "Is there a free trial?",
      answer: "Yes! Every new account comes with a 14-day full-featured free trial of our Professional plan. No credit card is required to start your trial."
    },
    {
      question: "Can I use FastBilling completely for free?",
      answer: "Absolutely. Our Starter plan is 100% free forever. It's limited to 3 invoices per month and doesn't include online payment processing, but it's a great way to start out if you have a low volume of clients."
    },
    {
      question: "How do I get paid?",
      answer: "On our Professional plan, you can connect your Stripe or PayPal account to accept credit cards, Apple Pay, Google Pay, and bank transfers directly from the invoice link. Funds are deposited directly into your linked bank account."
    },
    {
      question: "What are the transaction fees?",
      answer: "FastBilling does not charge any additional transaction fees. You only pay standard payment processor fees (typically 2.9% + 30¢ for credit cards, less for ACH/bank transfers via Stripe or PayPal)."
    },
    {
      question: "Can I customize the look of my invoices?",
      answer: "Yes. You can upload your logo, choose your brand color, and select from several clean, professional templates to ensure your invoices match your brand identity."
    },
    {
      question: "Do you support multiple currencies?",
      answer: "Yes, you can create invoices in over 135 currencies. If you accept online payments, the funds can be converted to your home currency automatically by the payment processor."
    },
    {
      question: "Can I cancel at any time?",
      answer: "Yes, you can cancel your subscription at any time from your account settings. If you cancel, you'll still have access to your account through the end of your current billing period, after which you'll be downgraded to the free Starter plan."
    },
    {
      question: "Is my data secure?",
      answer: "We take security extremely seriously. All data is encrypted at rest and in transit using industry-standard protocols. We utilize secure, top-tier cloud providers and regularly audit our security practices."
    }
  ];

  return (
    <div className="pt-24 pb-32">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-muted-foreground">
            Everything you need to know about FastBilling.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card border rounded-2xl p-6 md:p-8"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-medium text-lg">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground">
            Still have questions? <Link href="/contact" className="text-primary hover:underline font-medium">Contact our support team.</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
