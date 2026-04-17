/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Logo } from '../components/Logo';

export function TermsPage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen relative page-bg text-[#0b1220] flex flex-col">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-[20%] w-[28%] h-[28%] bg-[rgba(108,92,231,0.06)] rounded-full blur-[100px]" />
        <div className="absolute top-[8%] right-[20%] w-[30%] h-[30%] bg-[rgba(255,90,79,0.08)] rounded-full blur-[100px]" />
      </div>

      {/* Logo Overlay */}
      <div className="fixed top-8 left-0 right-0 z-[60] pointer-events-none">
        <div className="container mx-auto px-7 flex justify-start">
          <Link to="/" className="transition-opacity hover:opacity-80 inline-block pointer-events-auto">
            <Logo iconSize={32} />
          </Link>
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center gap-6 px-6 py-2.5 glass rounded-[22px] shadow-lg border border-border"
        >
          <div className="flex items-center gap-6 text-sm font-medium">
            <Link to="/modules" className="hover:text-primary transition-colors">Modules</Link>
            <Link to="/case-studies" className="hover:text-primary transition-colors">Case Studies</Link>
          </div>
          <div className="h-4 w-px bg-border mx-2" />
          <a href="tel:9814490141" className="text-sm font-bold text-primary hover:text-primary/80 transition-colors">
            Call at 9814490141
          </a>
        </motion.div>
      </nav>

      <main className="container mx-auto px-7 pt-40 pb-20 relative z-10">
        <motion.div {...fadeIn} className="max-w-3xl mx-auto">
          <h1 className="text-4xl lg:text-[56px] font-medium leading-tight tracking-tight mb-8">
            Terms of Service
          </h1>
          <p className="text-muted-foreground mb-12">Last updated: April 17, 2026</p>

          <div className="space-y-12 prose prose-slate max-w-none">
            <section>
              <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing and using Claritty Pharma Intelligence, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">2. Description of Service</h2>
              <p className="text-muted-foreground leading-relaxed">
                Claritty provides a specialized intelligence layer for pharmaceutical manufacturing, including electronic Batch Manufacturing Records (eBMR), quality control automation, and compliance monitoring.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">3. Data Integrity & Compliance</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our platform is designed to assist with 21 CFR Part 11 and EU Annex 11 compliance. Users are responsible for ensuring that their specific implementation and use of the platform meet their internal quality standards and regulatory requirements.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">4. User Responsibilities</h2>
              <p className="text-muted-foreground leading-relaxed">
                Users are responsible for maintaining the confidentiality of their credentials and for all activities that occur under their account. Unauthorized sharing of access is strictly prohibited.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">5. Intellectual Property</h2>
              <p className="text-muted-foreground leading-relaxed">
                All content, features, and functionality of the Claritty platform are owned by Claritty Pharma Intelligence and are protected by international copyright, trademark, and other intellectual property laws.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">6. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed">
                Claritty shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service.
              </p>
            </section>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-border mt-auto bg-white/30">
        <div className="container mx-auto px-7">
          <div className="flex flex-col md:flex-row justify-between items-center gap-7">
            <Link to="/" className="transition-opacity hover:opacity-80">
              <Logo iconSize={24} textSize="text-lg" />
            </Link>
            <div className="flex flex-wrap gap-7 text-sm font-medium text-muted-foreground">
              <Link to="/modules" className="hover:text-primary transition-colors">Modules</Link>
              <Link to="/case-studies" className="hover:text-primary transition-colors">Case Studies</Link>
              <Link to="/" className="hover:text-primary transition-colors">FAQ</Link>
              <Link to="/terms" className="text-primary font-semibold">Terms of Service</Link>
            </div>
          </div>
          <div className="mt-12 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Claritty Pharma Intelligence. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
