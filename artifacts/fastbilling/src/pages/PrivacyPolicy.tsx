import React from "react";
import { motion } from "framer-motion";

export default function PrivacyPolicy() {
  return (
    <div className="pt-24 pb-32">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground">Last updated: October 24, 2023</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-display prose-headings:font-semibold"
        >
          <p>
            At FastBilling, we take your privacy seriously. This Privacy Policy describes how your personal information is collected, used, and shared when you visit or make a purchase from fastbilling.example.com (the "Site") or use our web and mobile applications (the "Service").
          </p>

          <h2>1. Information We Collect</h2>
          <p>When you use the Service, we collect certain information automatically, including:</p>
          <ul>
            <li><strong>Device Information:</strong> Information about your web browser, IP address, time zone, and some of the cookies that are installed on your device.</li>
            <li><strong>Account Information:</strong> When you create an account, we collect your name, email address, and company details.</li>
            <li><strong>Billing Data:</strong> Information you enter to use the service, such as client details, invoice line items, and business financial data.</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>We use the collected information generally to fulfill any orders placed through the Site and to provide the Service to you. Additionally, we use this information to:</p>
          <ul>
            <li>Communicate with you regarding your account or our Service.</li>
            <li>Screen our orders and accounts for potential risk or fraud.</li>
            <li>Improve and optimize our Service (for example, by generating analytics about how our customers browse and interact with the Service).</li>
          </ul>

          <h2>3. Data Security and Storage</h2>
          <p>
            Your business data is yours. We encrypt your data at rest and in transit. We do not sell your personal information or your clients' information to third parties. We use secure, industry-standard cloud providers to host our infrastructure.
          </p>

          <h2>4. Your Rights</h2>
          <p>
            If you are a European resident, you have the right to access personal information we hold about you and to ask that your personal information be corrected, updated, or deleted. If you would like to exercise this right, please contact us.
          </p>

          <h2>5. Changes</h2>
          <p>
            We may update this privacy policy from time to time in order to reflect, for example, changes to our practices or for other operational, legal or regulatory reasons.
          </p>

          <h2>6. Contact Us</h2>
          <p>
            For more information about our privacy practices, if you have questions, or if you would like to make a complaint, please contact us by e-mail at privacy@fastbilling.example.com.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
