/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { BOOKING_URL } from '../lib/constants';
import { Logo } from '../components/Logo';
import { 
  FileText,
  MousePointerClick,
  MonitorCheck,
  Zap,
  ArrowRight,
  UserCheck,
  Clock,
  ShieldAlert,
  ChevronRight,
  Database,
  Activity,
  Microscope,
  Layout
} from 'lucide-react';

export function CaseStudiesPage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const caseStudies = [
    {
      id: "hmi-loop",
      type: "Featured Implementation",
      title: "The HMI Transcription Loop: Streaming PLC Data to eBMR",
      category: "Data Integrity",
      accent: "primary",
      challenge: "Operators were physically walking to a digital HMI screen, writing down critical batch parameters onto paper BMRs, and then QA would re-type those values into an ERP. This created massive data risks.",
      solution: "Claritty bypassed the manual loop by connecting shop floor PLCs directly to the Dataverse, auto-streaming parameters into the eBMR Heating Phase step.",
      metrics: [
        { label: "Transcription Errors", value: "100% Eliminated" },
        { label: "Parameter Capture", value: "Real-time" }
      ],
      featured: true
    },
    {
      id: "vacation-delay",
      type: "Field Report",
      title: "Closing Deviations in Hours, Not Weeks",
      category: "Compliance",
      accent: "orange",
      icon: <Clock size={16} />,
      challenge: "Release delays often happen because of a missing signature on page 42—found only during 30-day post-batch reviews when the operator is on PTO.",
      solution: "Guided eBMR execution enforces inline e-signatures. Operators cannot proceed to the next step without verified signatures.",
      metrics: [
        { label: "Missing Signatures", value: "0 Incidents" },
        { label: "Release Time", value: "Cut by 60%" }
      ]
    },
    {
      id: "silent-excursion",
      type: "Field Report",
      title: "The OOS Investigation Accelerator",
      category: "Quality",
      accent: "indigo",
      icon: <ShieldAlert size={16} />,
      challenge: "Environmental excursions logged on Tuesday aren't seen until Friday's paper review, by which time the entire batch is scrap.",
      solution: "Direct connection between EM systems and the execution layer instantly flags and halts batch steps upon any excursion.",
      metrics: [
        { label: "Visibility Delay", value: "Instant (0 days)" },
        { label: "Scrap Reduction", value: "$400k+ saved/yr" }
      ]
    },
    {
      id: "tech-transfer",
      type: "Field Report",
      title: "R&D to Commercial: The Translation Gap",
      category: "Tech Transfer",
      accent: "emerald",
      icon: <Zap size={16} />,
      challenge: "Tech transfer traditionally relies on 100-page tech-transfer documents and tribal knowledge, leading to recipe misalignment in the first 5 batches.",
      solution: "Claritty's shared Master Recipe library allows R&D to build digital recipes once, which are then 'pushed' with full version control to the commercial shop floor.",
      metrics: [
        { label: "Transfer Time", value: "Saved 4 Weeks" },
        { label: "Pilot Success", value: "First-Time Right" }
      ]
    },
    {
      id: "ghost-inventory",
      type: "Field Report",
      title: "The 'Ghost Inventory' Stoppage",
      category: "Supply Chain",
      accent: "amber",
      icon: <Database size={16} />,
      challenge: "ERP records often lag shop floor reality by 24h. A batch is stopped mid-way because the ERP said RM was available, but the bin was empty.",
      solution: "Usage is synced to the Dataverse the second a container is scanned at the dispensing booth, giving the planner a live view of remaining stock.",
      metrics: [
        { label: "Stock-out Events", value: "Zero" },
        { label: "Dispensing Speed", value: "+25% Efficiency" }
      ]
    },
    {
      id: "sterile-suite",
      type: "Field Report",
      title: "The Sterile Suite 'Shadow Clock'",
      category: "eLogbooks",
      accent: "rose",
      icon: <Layout size={16} />,
      challenge: "Operators in Grade A suites often document activities in 'shadow logs' and transcribe to official BMRs later, creating chronological discrepancies.",
      solution: "Voice-guided eLogs allow operators to document actions hands-free in real-time. Timestamped entries are immutable and GMP-ready instantly.",
      metrics: [
        { label: "Log Discrepancies", value: "Reduced 95%" },
        { label: "Review Effort", value: "-40 Hours/week" }
      ]
    },
    {
      id: "centrifuge-failure",
      type: "Field Report",
      title: "The $2M Centrifuge Protection",
      category: "IIoT / Maintenance",
      accent: "cyan",
      icon: <Activity size={16} />,
      challenge: "High-value centrifuges often fail mid-batch due to bearing wear. A single failure can scrap $2M worth of biologics and damage unreplaceable equipment.",
      solution: "Claritty monitors vibration and torque signatures via IIoT sensors. Machine learning flags 'pre-failure' patterns and pauses the batch for safe transfer.",
      metrics: [
        { label: "Unplanned Down-time", value: "Zero" },
        { label: "Batch Protection", value: "$2M Saved" }
      ]
    },
    {
      id: "micro-lab",
      type: "Field Report",
      title: "The 14-Day Micro Lab Wait",
      category: "Real-time Release",
      accent: "violet",
      icon: <Microscope size={16} />,
      challenge: "Batches sit in expensive storage for 14 days waiting for microbial lab clearance. This ballooning inventory costs millions in working capital.",
      solution: "Claritty integrates PAT Rapid Micro sensors to provide real-time sterility assurance. QA can release batches the hour they finish secondary packaging.",
      metrics: [
        { label: "Inventory Carry", value: "-$8M / Yr" },
        { label: "Product Shelf Life", value: "+14 Days" }
      ]
    }
  ];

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
            <Link to="/case-studies" className="text-primary font-semibold">Case Studies</Link>
          </div>
          <div className="h-4 w-px bg-border mx-2" />
          <a href="tel:9814490141" className="text-sm font-bold text-primary hover:text-primary/80 transition-colors">
            Call at 9814490141
          </a>
        </motion.div>
      </nav>

      {/* Hero Header */}
      <header className="relative pt-32 pb-16 text-center">
        <div className="hero-grid absolute inset-0 opacity-30 grayscale" />
        <div className="container mx-auto px-7 relative z-10 flex flex-col items-center">
          <motion.h1 
            {...fadeIn}
            className="text-3xl lg:text-[72px] font-medium leading-[1.05] tracking-tight mb-8 max-w-[900px]"
          >
            Digital transformation, <br />
            <span className="text-primary text-4xl lg:text-[72px]">step-by-step.</span>
          </motion.h1>
          <motion.p 
            {...fadeIn}
            className="text-lg text-muted-foreground max-w-[700px] leading-relaxed"
          >
            We deploy where it hurts most. Our case studies represent the real, 
            messy reality of high-compliance pharma manufacturing—and how 
            data-driven execution solves it.
          </motion.p>
        </div>
      </header>

      {/* Featured Case Study */}
      <section className="pb-12">
        <div className="container mx-auto px-7">
          {caseStudies.filter(cs => cs.featured).map(cs => (
            <motion.div 
              key={cs.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-[32px] lg:rounded-[40px] bg-[#0b0f17] text-white p-8 lg:p-14 shadow-2xl relative overflow-hidden grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-12 items-center"
            >
              <div className="absolute inset-0 hero-grid opacity-10" />
              
              <div className="relative z-10">
                <h2 className="text-3xl lg:text-5xl font-medium leading-[1.1] mb-8 tracking-tight">
                  {cs.title}
                </h2>
                
                <div className="space-y-8 mb-12">
                  <div>
                    <h4 className="text-primary font-bold text-sm uppercase tracking-wider mb-2">The Messy Reality</h4>
                    <p className="text-[#94a3b8] leading-relaxed">{cs.challenge}</p>
                  </div>
                  <div>
                    <h4 className="text-primary font-bold text-sm uppercase tracking-wider mb-2">The Claritty Control</h4>
                    <p className="text-[#94a3b8] leading-relaxed">{cs.solution}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-white/10">
                  {cs.metrics.map((m, i) => (
                    <div key={i}>
                      <div className="text-2xl lg:text-3xl font-bold mb-1">{m.value}</div>
                      <div className="text-sm text-[#64748b]">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 hidden lg:block">
                <div className="p-8 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="flex justify-between items-center mb-10">
                    <div className="flex flex-col items-center gap-2 grow">
                      <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-white/40">
                        <MonitorCheck size={28} />
                      </div>
                      <span className="text-[11px] font-bold text-white/40 uppercase">Shop HMI</span>
                    </div>
                    <div className="text-white/20 px-4">→</div>
                    <div className="flex flex-col items-center gap-2 grow">
                      <div className="w-16 h-16 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary">
                        <Database size={28} />
                      </div>
                      <span className="text-[11px] font-bold text-primary/60 uppercase">Dataverse</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-10">
                    {["Agitator Speed", "Reactor Temp", "Torque"].map((label, i) => (
                       <div key={i} className={`p-4 rounded-xl border flex justify-between items-center text-sm font-medium ${i === 1 ? 'bg-primary/10 border-primary/30' : 'bg-white/5 border-white/5'}`}>
                          <span>{label}</span>
                          <span className={i === 1 ? 'text-primary' : 'text-white/40'}>Mapped</span>
                       </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400">
                    <div className="flex items-center gap-3">
                       <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                       <span className="text-[13px] font-bold shrink-0">BMR Phase Sync</span>
                    </div>
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-green-400/20 rounded">Active</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Grid Case Studies */}
      <section className="py-24 bg-[#f8fafc]">
        <div className="container mx-auto px-7">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {caseStudies.filter(cs => !cs.featured).map((cs, idx) => {
              const colorMap = {
                orange: {
                  badge: "text-orange-600 bg-orange-50",
                  impactBg: "bg-orange-50/50 border-orange-100",
                  impactLabel: "text-orange-600",
                  impactText: "text-orange-950"
                },
                indigo: {
                  badge: "text-indigo-600 bg-indigo-50",
                  impactBg: "bg-indigo-50/50 border-indigo-100",
                  impactLabel: "text-indigo-600",
                  impactText: "text-indigo-950"
                },
                emerald: {
                  badge: "text-emerald-600 bg-emerald-50",
                  impactBg: "bg-emerald-50/50 border-emerald-100",
                  impactLabel: "text-emerald-600",
                  impactText: "text-emerald-950"
                },
                amber: {
                  badge: "text-amber-600 bg-amber-50",
                  impactBg: "bg-amber-50/50 border-amber-100",
                  impactLabel: "text-amber-600",
                  impactText: "text-amber-950"
                },
                rose: {
                  badge: "text-rose-600 bg-rose-50",
                  impactBg: "bg-rose-50/50 border-rose-100",
                  impactLabel: "text-rose-600",
                  impactText: "text-rose-950"
                },
                cyan: {
                  badge: "text-cyan-600 bg-cyan-50",
                  impactBg: "bg-cyan-50/50 border-cyan-100",
                  impactLabel: "text-cyan-600",
                  impactText: "text-cyan-950"
                },
                violet: {
                  badge: "text-violet-600 bg-violet-50",
                  impactBg: "bg-violet-50/50 border-violet-100",
                  impactLabel: "text-violet-600",
                  impactText: "text-violet-950"
                }
              };
              
              const colors = colorMap[cs.accent as keyof typeof colorMap] || colorMap.amber;

              return (
                <motion.div 
                  key={cs.id}
                  {...fadeIn}
                  transition={{ ...fadeIn.transition, delay: idx * 0.1 }}
                  className="p-6 lg:p-12 rounded-[32px] lg:rounded-[40px] bg-white border border-border shadow-xl hover:shadow-2xl transition-all flex flex-col h-full group"
                >
                  <h3 className="text-2xl lg:text-3xl font-medium leading-[1.15] mb-6 tracking-tight group-hover:text-primary transition-colors">
                    {cs.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-10 text-[15px] leading-relaxed">
                    {cs.challenge}
                  </p>

                  <div className="mt-auto">
                    <div className={`p-6 rounded-3xl border flex flex-col gap-4 mb-10 ${colors.impactBg}`}>
                      <div className={`flex items-center gap-2 text-[11px] font-black uppercase tracking-wider ${colors.impactLabel}`}>
                        <Zap size={12} fill="currentColor" />
                        Claritty Impact
                      </div>
                      <p className={`text-sm font-medium leading-relaxed ${colors.impactText}`}>
                        {cs.solution}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {cs.metrics.map((m, i) => (
                        <div key={i} className="p-5 bg-background rounded-2xl border border-border/80 shadow-sm">
                          <div className="text-2xl font-bold mb-1 tracking-tight">{m.value}</div>
                          <div className="text-[11px] text-muted-foreground font-bold uppercase">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 mt-auto">
        <div className="container mx-auto px-7">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="p-10 lg:p-16 rounded-[32px] lg:rounded-[48px] bg-[#0b0f17] text-white text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 hero-grid opacity-10" />
            <div className="relative z-10 max-w-[760px] mx-auto">
              <h2 className="text-3xl lg:text-7xl font-medium leading-[1] mb-8 tracking-tighter">
                Ready to digitize your shop floor?
              </h2>
              <p className="text-xl text-[#94a3b8] mb-12 max-w-[600px] mx-auto leading-relaxed">
                Let's discuss how we can solve your specific release bottlenecks. 
                Speak with our technical strategy team.
              </p>
              <a 
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-12 py-5 bg-white text-[#0b1220] rounded-2xl font-bold shadow-2xl hover:bg-white/90 hover:scale-105 transition-all inline-flex items-center gap-3"
              >
                Book a Strategy Session
                <ArrowRight size={20} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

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
              <Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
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

