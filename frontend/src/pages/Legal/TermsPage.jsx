import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';

const TermsPage = () => {
  return (
    <PageTransition>
      <main className="bg-black min-h-screen pt-32 pb-24" data-testid="terms-page">
        <div className="max-w-[800px] mx-auto px-6 lg:px-12">
          <Link to="/" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-12 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Legal)</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Terms of Service</h1>
            <p className="text-white/40 text-sm mb-12">Last updated: February 2026</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="prose prose-invert prose-lg max-w-none"
          >
            <div className="space-y-8 text-white/70">
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">1. Agreement to Terms</h2>
                <p className="leading-relaxed">
                  By accessing or using Ukiyo Productions' services, you agree to be bound by these Terms 
                  of Service and all applicable laws and regulations. If you do not agree with any of 
                  these terms, you are prohibited from using or accessing our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">2. Use License</h2>
                <p className="leading-relaxed mb-4">
                  Permission is granted to temporarily download one copy of the materials on Ukiyo 
                  Productions' website for personal, non-commercial transitory viewing only. This is 
                  the grant of a license, not a transfer of title.
                </p>
                <p className="leading-relaxed mb-4">Under this license you may not:</p>
                <ul className="list-disc list-inside space-y-2 text-white/60">
                  <li>Modify or copy the materials</li>
                  <li>Use the materials for any commercial purpose</li>
                  <li>Attempt to decompile or reverse engineer any software</li>
                  <li>Remove any copyright or proprietary notations</li>
                  <li>Transfer the materials to another person</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">3. Membership & Digital Products</h2>
                <p className="leading-relaxed mb-4">
                  Membership subscriptions provide access to our digital product library. By purchasing 
                  a membership:
                </p>
                <ul className="list-disc list-inside space-y-2 text-white/60">
                  <li>You receive a license to use downloaded products for personal or client projects</li>
                  <li>You may not redistribute, resell, or share downloaded products</li>
                  <li>Access is granted for the duration of your active subscription</li>
                  <li>Downloaded products remain yours even after subscription ends</li>
                  <li>Refunds are available within 14 days if no products have been downloaded</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">4. Service Agreements</h2>
                <p className="leading-relaxed">
                  For custom services (branding, development, automation), separate project agreements 
                  will be provided outlining scope, deliverables, timelines, and payment terms. These 
                  project-specific agreements supplement these general Terms of Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">5. Intellectual Property</h2>
                <p className="leading-relaxed">
                  All content, features, and functionality on our website are owned by Ukiyo Productions 
                  and are protected by international copyright, trademark, and other intellectual property 
                  laws. Upon project completion and full payment, clients receive ownership of custom 
                  deliverables as specified in project agreements.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">6. Limitation of Liability</h2>
                <p className="leading-relaxed">
                  In no event shall Ukiyo Productions be liable for any damages arising out of the use 
                  or inability to use our services, even if we have been notified of the possibility of 
                  such damages. Some jurisdictions do not allow limitations on implied warranties or 
                  limitations of liability, so these limitations may not apply to you.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">7. Governing Law</h2>
                <p className="leading-relaxed">
                  These terms shall be governed by and construed in accordance with the laws of the 
                  State of California, United States, without regard to its conflict of law provisions.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">8. Changes to Terms</h2>
                <p className="leading-relaxed">
                  We reserve the right to modify these terms at any time. We will notify users of any 
                  material changes by posting the new Terms of Service on this page and updating the 
                  "Last updated" date.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">9. Contact Us</h2>
                <p className="leading-relaxed">
                  If you have any questions about these Terms of Service, please contact us at{' '}
                  <a href="mailto:sales.automateiq@gmail.com" className="text-white hover:underline">
                    sales.automateiq@gmail.com
                  </a>
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </main>
    </PageTransition>
  );
};

export default TermsPage;
