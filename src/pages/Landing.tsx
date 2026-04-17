/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BOOKING_URL } from '../lib/constants';
import { Logo } from '../components/Logo';
import { 
  Sparkles,
  ShieldCheck, 
  ShieldAlert, 
  DatabaseZap, 
  FileCheck2, 
  Route, 
  Copy, 
  Clock3, 
  Siren, 
  ScanSearch, 
  Cpu, 
  TriangleAlert, 
  Workflow, 
  LayoutGrid, 
  Boxes, 
  FileStack, 
  FlaskConical, 
  Settings2, 
  Thermometer, 
  Truck, 
  FolderKanban, 
  GitBranchPlus, 
  PackageCheck, 
  BadgeAlert, 
  TestTubeDiagonal, 
  GitPullRequestCreate, 
  PanelTop, 
  History, 
  ListChecks, 
  BadgeCheck, 
  FilePenLine, 
  Plus, 
  ArrowRight,
  ChevronRight
} from 'lucide-react';

const FaqItemComponent: React.FC<{ faq: { q: string; a: string } }> = ({ faq }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`rounded-[24px] overflow-hidden transition-all duration-300 border
      ${isOpen ? 'bg-white border-primary/30 shadow-xl' : 'bg-white/50 border-border hover:border-primary/20 hover:bg-white'}`}
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center gap-6 p-6 text-left"
      >
        <h3 className={`text-[17px] font-bold transition-colors ${isOpen ? 'text-primary' : 'text-foreground'}`}>
          {faq.q}
        </h3>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300
          ${isOpen ? 'bg-primary text-white rotate-45' : 'bg-secondary text-foreground'}`}
        >
          <Plus size={20} />
        </div>
      </button>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <div className="px-6 pb-8 text-muted-foreground leading-relaxed text-[15px]">
            {faq.a}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export function LandingPage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.1 }
  };

  return (
    <div className="min-h-screen page-bg">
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

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden" id="hero">
        <div className="hero-grid" />
        <div className="container mx-auto px-7 relative z-10">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
            <motion.div {...fadeIn}>
              <h1 className="text-5xl lg:text-[72px] font-medium leading-[0.98] tracking-[-0.05em] mb-4.5 max-w-[760px]">
                Pharma Manufacturing, Without Gaps
              </h1>
              <p className="text-lg text-muted-foreground mb-7 max-w-[620px]">
                Batch execution, quality workflows, and machine data — connected
                in one system for controlled operations, review-ready records,
                and faster release decisions.
              </p>
              <div className="flex flex-wrap gap-3.5 mb-7">
                <a 
                  href={BOOKING_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 bg-foreground text-primary-foreground rounded-xl font-medium shadow-xl hover:scale-105 transition-transform inline-flex items-center"
                >
                  Book Demo
                </a>
                <a href="#modules" className="px-5 py-3.5 glass rounded-xl font-medium shadow-sm hover:bg-white/90 transition-all">
                  See How It Works
                </a>
              </div>
              <div className="flex flex-wrap gap-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 glass rounded-full text-[13px] font-medium shadow-sm">
                  <DatabaseZap size={16} />
                  PLC + ERP + LIMS connected
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 glass rounded-full text-[13px] font-medium shadow-sm">
                  <FileCheck2 size={16} />
                  Audit-ready batch records
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 glass rounded-full text-[13px] font-medium shadow-sm">
                  <Route size={16} />
                  Release decisions with context
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="relative min-h-[500px] lg:min-h-[640px] mt-10 lg:mt-0"
            >
              <div className="relative lg:absolute lg:inset-[52px_26px_24px_40px] rounded-[28px] overflow-hidden glass shadow-2xl border border-border h-full">
                <div className="w-full h-full bg-[#0b0f17] relative overflow-hidden flex items-center justify-center p-4 lg:p-0">
                  <div className="absolute inset-0 hero-grid opacity-20" />
                  
                  {/* Digital Twin Visualization */}
                  <div className="relative w-full h-full max-w-[440px] max-h-[440px] flex items-center justify-center scale-90 lg:scale-100">
                    {/* Orbitals */}
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                      className="absolute w-[360px] h-[360px] border border-white/5 rounded-full"
                    />
                    <motion.div 
                      animate={{ rotate: -360 }}
                      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      className="absolute w-[260px] h-[260px] border border-white/10 rounded-full"
                    />
                    
                    {/* Master Intelligence Node */}
                    <div className="relative z-20 w-32 h-32 bg-primary/20 rounded-[32px] border border-primary/40 flex items-center justify-center backdrop-blur-xl shadow-[0_0_80px_rgba(108,92,231,0.3)]">
                       <motion.div 
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="w-20 h-20 bg-primary/30 rounded-2xl border border-primary/50 flex items-center justify-center"
                       >
                         <Logo showText={false} iconSize={36} />
                       </motion.div>
                       
                       {/* Label */}
                       <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                         <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Claritty Central IQ</span>
                       </div>
                    </div>

                    {/* Outer Nodes */}
                    {[
                      { icon: <Cpu />, label: "PLC Layer", pos: "top-0 left-1/2 -translate-x-1/2", delay: 0 },
                      { icon: <DatabaseZap />, label: "ERP Sync", pos: "bottom-12 right-0", delay: 0.2 },
                      { icon: <FlaskConical />, label: "LIMS Feed", pos: "bottom-12 left-0", delay: 0.4 },
                      { icon: <BadgeCheck />, label: "Quality Hub", pos: "top-12 right-0", delay: 0.6 }
                    ].map((node, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 + node.delay }}
                        className={`absolute ${node.pos} flex flex-col items-center gap-2`}
                      >
                         <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-white/40 shadow-xl backdrop-blur-md">
                           {node.icon}
                         </div>
                         <span className="text-[9px] font-bold text-white/30 uppercase tracking-widest">{node.label}</span>
                         {/* Connection Line */}
                         <div className="w-px h-12 bg-gradient-to-b from-white/10 to-transparent" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Pulsing Data Particles */}
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: Math.random() * 400 - 200, y: Math.random() * 400 - 200 }}
                        animate={{ 
                          opacity: [0, 1, 0],
                          x: Math.random() * 400 - 200,
                          y: Math.random() * 400 - 200
                        }}
                        transition={{ duration: 4 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 5 }}
                        className="w-1.5 h-1.5 bg-primary rounded-full blur-[2px]"
                      />
                    ))}
                  </div>
                </div>
                
                {/* Overlay UI */}
                <div className="hidden lg:grid absolute left-6.5 right-6.5 bottom-6 gap-3.5">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-4 glass rounded-[18px] shadow-lg">
                      <span className="text-[11px] text-muted-foreground block mb-1.5">Batch</span>
                      <strong className="block text-base font-semibold mb-1">BMR-24018</strong>
                      <small className="text-[12px] text-muted-foreground">Compression in progress</small>
                    </div>
                    <div className="p-4 glass rounded-[18px] shadow-lg">
                      <span className="text-[11px] text-muted-foreground block mb-1.5">Material</span>
                      <strong className="block text-base font-semibold mb-1">RM released</strong>
                      <small className="text-[12px] text-muted-foreground">GRN → QC complete</small>
                    </div>
                    <div className="p-4 glass-dark rounded-[18px] shadow-lg">
                      <span className="text-[11px] text-[#c9d2df] block mb-1.5">Deviation state</span>
                      <strong className="block text-base font-semibold mb-1">1 linked event</strong>
                      <small className="text-[12px] text-[#c9d2df]">CAPA owner assigned</small>
                    </div>
                  </div>

                  <div className="p-4.5 rounded-[22px] glass-dark shadow-2xl">
                    <div className="flex justify-between items-center gap-4 mb-4">
                      <div>
                        <div className="text-[11px] text-[#c9d2df] mb-1.5">Controlled execution path</div>
                        <strong className="text-base">Operations command layer</strong>
                      </div>
                      <div className="px-3 py-2 bg-white/10 rounded-full text-[12px] whitespace-nowrap">Live sync</div>
                    </div>
                    <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] gap-2 items-center">
                      <div className="p-3.5 py-3 rounded-2xl bg-white/10 min-h-[78px]">
                        <span className="block text-[11px] text-[#b8c2d0] mb-1.5">Materials</span>
                        <strong className="text-sm">GRN + sampling</strong>
                      </div>
                      <ChevronRight size={16} className="text-[#8f9aac]" />
                      <div className="p-3.5 py-3 rounded-2xl bg-white/10 min-h-[78px]">
                        <span className="block text-[11px] text-[#b8c2d0] mb-1.5">Execution</span>
                        <strong className="text-sm">eBMR steps</strong>
                      </div>
                      <ChevronRight size={16} className="text-[#8f9aac]" />
                      <div className="p-3.5 py-3 rounded-2xl bg-white/10 min-h-[78px]">
                        <span className="block text-[11px] text-[#b8c2d0] mb-1.5">Quality</span>
                        <strong className="text-sm">Deviation + QC</strong>
                      </div>
                      <ChevronRight size={16} className="text-[#8f9aac]" />
                      <div className="p-3.5 py-3 rounded-2xl bg-white/10 min-h-[78px]">
                        <span className="block text-[11px] text-[#b8c2d0] mb-1.5">Release</span>
                        <strong className="text-sm">Disposition</strong>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-2.5 mt-3.5">
                      <div className="p-3 rounded-xl bg-white/5">
                        <span className="block text-[11px] text-[#b8c2d0] mb-1.5">Right First Time</span>
                        <strong className="text-lg">94%</strong>
                      </div>
                      <div className="p-3 rounded-xl bg-white/5">
                        <span className="block text-[11px] text-[#b8c2d0] mb-1.5">Open Deviations</span>
                        <strong className="text-lg">06</strong>
                      </div>
                      <div className="p-3 rounded-xl bg-white/5">
                        <span className="block text-[11px] text-[#b8c2d0] mb-1.5">Yield Stability</span>
                        <strong className="text-lg">98%</strong>
                      </div>
                      <div className="p-3 rounded-xl bg-white/5">
                        <span className="block text-[11px] text-[#b8c2d0] mb-1.5">Audit Readiness</span>
                        <strong className="text-lg">Live</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div 
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="hidden xl:block absolute top-[10%] -left-8 w-[280px] p-6 bg-white/95 glass rounded-[24px] shadow-2xl z-20"
              >
                <h3 className="text-[14px] font-bold text-primary mb-5">Audit readiness</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[14px]">
                    <span className="text-foreground/80">21 CFR Part 11</span>
                    <span className="text-success font-bold">Live</span>
                  </div>
                  <div className="flex justify-between items-center text-[14px]">
                    <span className="text-foreground/80">e-signatures</span>
                    <span className="text-success font-bold">Verified</span>
                  </div>
                  <div className="flex justify-between items-center text-[14px]">
                    <span className="text-foreground/80">Audit trails</span>
                    <span className="text-success font-bold">Active</span>
                  </div>
                  <div className="flex justify-between items-center text-[14px]">
                    <span className="text-foreground/80">Review queue</span>
                    <span className="text-muted-foreground font-medium">12 pending</span>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="hidden xl:block absolute -top-6 -right-12 w-[240px] p-6 bg-white/95 glass rounded-[24px] shadow-2xl z-20"
              >
                <h3 className="text-[14px] font-bold text-primary mb-5">Operational signal</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-secondary/50 rounded-xl border border-border/50">
                    <span className="block text-[10px] text-muted-foreground mb-1">Right First Time</span>
                    <strong className="block text-lg font-bold">94%</strong>
                    <span className="block text-[9px] text-muted-foreground">batch execution</span>
                  </div>
                  <div className="p-3 bg-secondary/50 rounded-xl border border-border/50">
                    <span className="block text-[10px] text-muted-foreground mb-1">Open Deviations</span>
                    <strong className="block text-lg font-bold">06</strong>
                    <span className="block text-[9px] text-muted-foreground">needs review</span>
                  </div>
                  <div className="p-3 bg-secondary/50 rounded-xl border border-border/50">
                    <span className="block text-[10px] text-muted-foreground mb-1">Yield Stability</span>
                    <strong className="block text-lg font-bold">98%</strong>
                    <span className="block text-[9px] text-muted-foreground">7-day range</span>
                  </div>
                  <div className="p-3 bg-secondary/50 rounded-xl border border-border/50">
                    <span className="block text-[10px] text-muted-foreground mb-1">Audit Readiness</span>
                    <strong className="block text-lg font-bold">Live</strong>
                    <span className="block text-[9px] text-muted-foreground">status board</span>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="hidden xl:block absolute -bottom-8 -right-4 w-[360px] p-6 bg-white/95 glass rounded-[24px] shadow-2xl z-20"
              >
                <h3 className="text-[14px] font-bold text-primary mb-5">Connected operations</h3>
                <div className="flex flex-wrap gap-2.5 mb-5">
                  {["Inventory", "eBMR", "QMS", "LIMS", "Traceability"].map(tag => (
                    <span key={tag} className="px-3.5 py-1.5 bg-secondary text-foreground rounded-full text-[13px] font-semibold">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2.5 text-[14px] font-medium">
                  <span>Materials</span><ChevronRight size={14} className="text-muted-foreground" />
                  <span>Production</span><ChevronRight size={14} className="text-muted-foreground" />
                  <span>Quality</span><ChevronRight size={14} className="text-muted-foreground" />
                  <span>Release</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24" id="problem">
        <div className="container mx-auto px-7">
          <motion.div {...fadeIn} className="max-w-[820px] mb-11">
            <h2 className="text-[44px] font-medium leading-[1.08] tracking-tight mb-4 text-balance">
              Manufacturing looks structured, but the workflow breaks where context should flow.
            </h2>
            <p className="text-lg text-muted-foreground">
              Records exist. Machines run. Reviews happen. But data gets
              captured twice, exceptions surface late, and release decisions
              still depend on manual stitching.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-[0.92fr_1.08fr] gap-7 items-stretch">
            <motion.div {...staggerContainer} className="p-7 glass rounded-[24px] shadow-xl">
              <div className="space-y-0">
                {[
                  { icon: <Copy size={14} />, title: "Data captured twice", copy: "Operators enter it once. Review teams validate it again somewhere else." },
                  { icon: <Clock3 size={14} />, title: "Decisions delayed", copy: "Critical release signals live across records, lab updates, and machine outputs." },
                  { icon: <Siren size={14} />, title: "Deviations discovered late", copy: "Exceptions show up after the fact instead of at the source." },
                  { icon: <ScanSearch size={14} />, title: "Manual checks gate release", copy: "Batch release depends on reconciliation, not live control." },
                  { icon: <Cpu size={14} />, title: "Machine data unused", copy: "PLC data is available, but not linked to execution or review flow." }
                ].map((item, idx) => (
                  <motion.div key={idx} variants={fadeIn} className="flex gap-3.5 py-4 border-b border-border last:border-0">
                    <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-base font-semibold mb-1">{item.title}</div>
                      <div className="text-sm text-muted-foreground">{item.copy}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeIn} className="p-7 glass-dark rounded-[24px] shadow-xl overflow-hidden relative">
              <div className="flex justify-between items-start gap-5 mb-7">
                <div>
                  <div className="text-lg font-medium mb-5">Where the signal gets lost</div>
                  <p className="text-[13px] text-[#aeb8c8] max-w-[480px]">
                    Information exists across materials, execution, quality,
                    and release — but it does not move forward with enough
                    context.
                  </p>
                </div>
                <div className="px-3 py-2 bg-white/10 rounded-full text-[12px] whitespace-nowrap">Context breaks</div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center gap-2.5 items-stretch my-7 lg:my-0 lg:mb-5">
                <div className="min-h-[140px] lg:min-h-[168px] p-4 rounded-2xl bg-white/10 flex flex-col justify-between gap-3.5 flex-1">
                  <div className="space-y-1">
                    <strong className="text-[15px] font-semibold">Materials</strong>
                    <div className="text-[12px] text-[#96a0b1]">received</div>
                  </div>
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-xl text-[12px] leading-tight bg-green-500/15 text-green-100 whitespace-nowrap lg:whitespace-normal">GRN recorded</div>
                    <div className="p-2.5 rounded-xl text-[12px] leading-tight bg-green-500/15 text-green-100 whitespace-nowrap lg:whitespace-normal">Sampling raised</div>
                  </div>
                </div>
                <div className="text-[#ff7d73] text-lg text-center rotate-90 md:rotate-0">↓</div>
                <div className="min-h-[140px] lg:min-h-[168px] p-4 rounded-2xl bg-white/5 flex flex-col justify-between gap-3.5 flex-1">
                  <div className="space-y-1">
                    <strong className="text-[15px] font-semibold">Execution</strong>
                    <div className="text-[12px] text-[#96a0b1]">re-entered</div>
                  </div>
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-xl text-[12px] leading-tight bg-amber-500/15 text-amber-100 whitespace-nowrap lg:whitespace-normal">Batch values typed</div>
                    <div className="p-2.5 rounded-xl text-[12px] leading-tight bg-amber-500/15 text-amber-100 whitespace-nowrap lg:whitespace-normal">PLC signals missing</div>
                  </div>
                </div>
                <div className="text-[#ff7d73] text-lg text-center rotate-90 md:rotate-0">↓</div>
                <div className="min-h-[140px] lg:min-h-[168px] p-4 rounded-2xl bg-white/5 flex flex-col justify-between gap-3.5 flex-1">
                  <div className="space-y-1">
                    <strong className="text-[15px] font-semibold">Quality</strong>
                    <div className="text-[12px] text-[#96a0b1]">review delayed</div>
                  </div>
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-xl text-[12px] leading-tight bg-amber-500/15 text-amber-100 whitespace-nowrap lg:whitespace-normal">Deviation missing</div>
                    <div className="p-2.5 rounded-xl text-[12px] leading-tight bg-amber-500/15 text-amber-100 whitespace-nowrap lg:whitespace-normal">CAPA outside flow</div>
                  </div>
                </div>
                <div className="text-[#ff7d73] text-lg text-center rotate-90 md:rotate-0">↓</div>
                <div className="min-h-[140px] lg:min-h-[168px] p-4 rounded-2xl bg-white/10 flex flex-col justify-between gap-3.5 flex-1">
                  <div className="space-y-1">
                    <strong className="text-[15px] font-semibold">Release</strong>
                    <div className="text-[12px] text-[#96a0b1]">waiting</div>
                  </div>
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-xl text-[12px] leading-tight bg-white/10 text-[#dfe6f0] whitespace-nowrap lg:whitespace-normal">Manual reconciliation</div>
                    <div className="p-2.5 rounded-xl text-[12px] leading-tight bg-white/10 text-[#dfe6f0] whitespace-nowrap lg:whitespace-normal">Final sign-off</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 mt-4">
                {[
                  { color: "bg-warning", text: "Duplicate data capture" },
                  { color: "bg-warning", text: "Late exception visibility" },
                  { color: "bg-muted-foreground", text: "Release manual checks" },
                  { color: "bg-accent", text: "Machine data outside" }
                ].map((item, idx) => (
                  <div key={idx} className="inline-flex items-center gap-2 px-3 py-2 bg-white/10 rounded-full text-[#edf1f7] text-[12px]">
                    <span className={`w-2 h-2 rounded-full ${item.color}`} />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reactive Insight Section */}
      <section className="py-24">
        <div className="container mx-auto px-7">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div 
              {...fadeIn}
              className="bg-[#ff5b4f] p-8 rounded-[32px] flex flex-col justify-between min-h-[380px] lg:min-h-[440px]"
            >
              <h3 className="text-[28px] font-bold text-white leading-[1.2] mb-12">
                Why did this batch yield drop while the other didn't?
              </h3>
              <div className="bg-white p-6 rounded-2xl shadow-xl w-full">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-[13px] font-bold mb-1.5">
                      <span>Batch 1042</span>
                      <span className="text-[#ff5b4f]">98%</span>
                    </div>
                    <div className="w-full h-2.5 bg-[#f5f5f5] rounded-full overflow-hidden">
                      <div className="h-full bg-[#ff5b4f] w-[98%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[13px] font-bold mb-1.5">
                      <span>Batch 1043</span>
                      <span className="text-[#ff5b4f]">82%</span>
                    </div>
                    <div className="w-full h-2.5 bg-[#f5f5f5] rounded-full overflow-hidden">
                      <div className="h-full bg-[#ff5b4f] w-[82%]" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              {...fadeIn}
              className="bg-[#7050ff] p-8 rounded-[32px] flex flex-col justify-between min-h-[380px] lg:min-h-[440px]"
            >
              <h3 className="text-[28px] font-bold text-white leading-[1.2] mb-12">
                Should I reject this raw material lot?
              </h3>
              <div className="bg-white p-6 rounded-2xl shadow-xl w-full">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[14px] font-bold">Lot RM-0922</span>
                  <span className="px-2 py-0.5 bg-red-100 text-[#ff5b4f] text-[10px] font-black uppercase rounded">Quarantine</span>
                </div>
                <p className="text-[12px] text-muted-foreground leading-relaxed mb-6">
                  OOS result flagged in QC Lab 2. Awaiting final disposition workflow.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="py-2 text-center rounded-xl bg-[#f5f5f5] text-[12px] font-bold">Review</div>
                  <div className="py-2 text-center rounded-xl bg-[#7050ff] text-white text-[12px] font-bold">Reject</div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              {...fadeIn}
              className="bg-[#4fb5ff] p-8 rounded-[32px] flex flex-col justify-between min-h-[380px] lg:min-h-[440px]"
            >
              <h3 className="text-[28px] font-bold text-white leading-[1.2] mb-12">
                How does this deviation impact our release?
              </h3>
              <div className="bg-white p-6 rounded-2xl shadow-xl w-full">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[14px] font-bold">DEV-2023-089</span>
                  <span className="px-2 py-0.5 bg-orange-100 text-orange-600 text-[10px] font-black uppercase rounded">Major</span>
                </div>
                <p className="text-[12px] text-muted-foreground leading-relaxed mb-4">
                  Temperature excursion during blending phase on Line 4.
                </p>
                <div className="w-full h-1.5 bg-[#f5f5f5] rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-[#4fb5ff] w-[40%]" />
                </div>
                <div className="text-[10px] text-right font-bold text-muted-foreground">Investigation 40%</div>
              </div>
            </motion.div>

            <motion.div 
              {...fadeIn}
              className="bg-[#2cc19f] p-8 rounded-[32px] flex flex-col justify-between min-h-[380px] lg:min-h-[440px]"
            >
              <h3 className="text-[28px] font-bold text-white leading-[1.2] mb-12">
                What equipment caused the OOS result?
              </h3>
              <div className="bg-white p-6 rounded-2xl shadow-xl w-full">
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-[#2cc19f]">+2.4°C</div>
                  <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mt-1">Above limit</div>
                </div>
                <div className="space-y-1 pt-3 border-t border-border">
                  <div className="flex justify-between text-[12px] font-bold">
                    <span>Chiller CH-02</span>
                    <span className="text-red-500">Maint. Due</span>
                  </div>
                  <div className="text-[11px] text-muted-foreground">Last calibrated: 14 months ago</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Transformation Section */}
      <section className="py-24" id="transformation">
        <div className="container mx-auto px-7">
          <motion.div {...fadeIn} className="max-w-[820px] mb-11">
            <h2 className="text-[44px] font-medium leading-[1.08] tracking-tight mb-4">
              A Unified Path: From Disconnected Workflows to Controlled Execution
            </h2>
            <p className="text-lg text-muted-foreground">
              Claritty turns scattered operations into a single controlled
              path where materials, execution, quality events, and release
              decisions move together.
            </p>
          </motion.div>

          <motion.div {...fadeIn} className="p-8 glass rounded-[24px] shadow-xl">
            <div className="grid lg:grid-cols-2 gap-5">
              {/* Before */}
              <div className="p-6 rounded-[22px] bg-[#fbfcff] border border-border shadow-inner min-h-[320px]">
                <div className="mb-5.5">
                  <span className="inline-flex items-center px-2.5 py-1.5 glass rounded-full text-[12px] font-bold shadow-sm border border-border">Before</span>
                  <h3 className="text-[22px] font-medium mt-3 mb-2 leading-tight tracking-tight">Disconnected execution</h3>
                  <p className="text-sm text-muted-foreground max-w-[420px]">
                    Critical manufacturing context gets split across manual
                    records, spreadsheets, and isolated review steps.
                  </p>
                </div>
                <div className="flex flex-col md:flex-row md:items-center gap-2.5 items-stretch">
                  {[
                    { kicker: "Materials", title: "Receipt logged", small: "GRN created separately" },
                    { kicker: "Batch", title: "Values re-entered", small: "Manual entries", warning: true },
                    { kicker: "Quality", title: "Review delayed", small: "Late context", warning: true },
                    { kicker: "Release", title: "Manual reconciliation", small: "Final waits", muted: true }
                  ].flatMap((item, idx) => [
                    <div key={`step-${idx}`} className={`p-4 rounded-[18px] bg-white border border-border shadow-sm min-h-[120px] lg:min-h-[132px] flex flex-col justify-between flex-1 ${item.warning ? "bg-amber-500/10 border-amber-500/20" : item.muted ? "bg-secondary" : ""}`}>
                      <span className="text-[11px] text-muted-foreground">{item.kicker}</span>
                      <strong className="text-[15px] font-semibold leading-tight">{item.title}</strong>
                      <small className="text-[12px] text-muted-foreground line-clamp-2">{item.small}</small>
                    </div>,
                    idx < 3 ? <div key={`arr-${idx}`} className="text-muted-foreground text-center rotate-90 md:rotate-0"><ChevronRight size={18} /></div> : null
                  ])}
                </div>
              </div>

              {/* After */}
              <div className="p-6 rounded-[22px] bg-[#0e1320] text-white shadow-2xl min-h-[320px]">
                <div className="mb-5.5">
                  <span className="inline-flex items-center px-2.5 py-1.5 bg-white/10 rounded-full text-[12px] font-bold">After</span>
                  <h3 className="text-[22px] font-medium mt-3 mb-2 leading-tight tracking-tight">Controlled execution path</h3>
                  <p className="text-sm text-[#b8c2d0] max-w-[420px]">
                    Every critical event moves forward with source data,
                    traceability, and review context already attached.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center gap-2.5 items-stretch">
                    {[
                      { l: "Materials", t: "GRN + QC" },
                      { l: "Execution", t: "eBMR steps", active: true },
                      { l: "Quality", t: "CAPA linked" },
                      { l: "Release", t: "Disposition" }
                    ].flatMap((item, idx) => [
                      <div key={`node-${idx}`} className={`p-4 rounded-[18px] bg-white/10 flex flex-col justify-between min-h-[100px] flex-1 ${item.active ? "bg-primary/20 border border-primary/30" : ""}`}>
                        <span className="text-[11px] text-[#b8c2d0]">{item.l}</span>
                        <strong className="text-base font-semibold leading-tight text-white">{item.t}</strong>
                      </div>,
                      idx < 3 ? <div key={`arr-next-${idx}`} className="text-[#8f9aac] text-center rotate-90 md:rotate-0"><ChevronRight size={18} /></div> : null
                    ])}
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
                    <div className="p-3 rounded-xl bg-white/5">
                      <span className="block text-[11px] text-[#b8c2d0] mb-1.5">Right First Time</span>
                      <strong className="text-lg font-bold">94%</strong>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5">
                      <span className="block text-[11px] text-[#b8c2d0] mb-1.5">Live deviations</span>
                      <strong className="text-lg font-bold">06</strong>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5">
                      <span className="block text-[11px] text-[#b8c2d0] mb-1.5">PLC sync</span>
                      <strong className="text-lg font-bold">Active</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 mt-6 pt-5.5 border-t border-border">
              {["Materials", "Production", "Quality", "Release"].map((step, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="px-4.5 py-3.5 bg-white rounded-full text-sm font-semibold shadow-sm border border-border">{step}</div>
                  {idx < 3 && <ArrowRight size={14} className="text-muted-foreground" />}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="py-24" id="modules">
        <div className="container mx-auto px-7">
          <motion.div {...fadeIn} className="max-w-[820px] mb-11">
            <h2 className="text-3xl lg:text-[44px] font-medium leading-[1.08] tracking-tight mb-4">
              Platform modules built around real manufacturing control points
            </h2>
            <p className="text-lg text-muted-foreground">
              Each module solves a real operational gap, then connects into
              the larger release-critical workflow.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {[
              { icon: <Boxes size={20} />, title: "Inventory", desc: "Control materials from receipt to consumption with full traceability." },
              { icon: <FileStack size={20} />, title: "eBMR", desc: "Guide every batch step with structured execution and digital records." },
              { icon: <ShieldAlert size={20} />, title: "QMS", desc: "Capture deviations at source and link them directly with CAPA." },
              { icon: <FlaskConical size={20} />, title: "LIMS & QC", desc: "Connect lab results with batch decisions in real time." },
              { icon: <Settings2 size={20} />, title: "Equipment", desc: "Ensure only qualified and calibrated equipment is used." },
              { icon: <Thermometer size={20} />, title: "Environ. Monitoring", desc: "Track conditions and respond to excursions instantly." },
              { icon: <Truck size={20} />, title: "Dispatch", desc: "Complete visibility from production to distribution." },
              { icon: <FolderKanban size={20} />, title: "Document Management", desc: "Version-controlled GMP documents with approval flows." },
              { icon: <DatabaseZap size={20} />, title: "Dataverse", desc: "Centralized data layer for ERP, PLC, and system integration." }
            ].map((module, idx) => (
              <motion.div 
                key={idx} 
                variants={fadeIn}
                whileHover={{ y: -5 }}
                className="p-6 glass rounded-[24px] shadow-sm hover:shadow-xl transition-all cursor-pointer border border-border group"
              >
                <div className="w-10.5 h-10.5 flex items-center justify-center rounded-xl bg-secondary mb-4 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  {module.icon}
                </div>
                <h3 className="text-lg font-medium mb-2.5">{module.title}</h3>
                <p className="text-sm text-muted-foreground">{module.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Workflows */}
      <section className="py-24" id="workflow">
        <div className="container mx-auto px-7">
          <motion.div {...fadeIn} className="max-w-[820px] mb-11">
            <h2 className="text-[44px] font-medium leading-[1.08] tracking-tight mb-4">
              Pharma workflows that remove the gap between execution and release
            </h2>
            <p className="text-lg text-muted-foreground">
              Use structured paths instead of handoffs. Every card below
              reflects a release-critical flow inside pharma operations.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-5">
            {[
              { icon: <PackageCheck size={20} />, title: "GRN → QC → Release", desc: "Incoming materials move from receipt to sample notification, testing, and disposition without manual chasing.", steps: ["GRN", "QC notification", "Sampling", "Release"] },
              { icon: <BadgeAlert size={20} />, title: "Batch → Deviation → CAPA", desc: "Deviations are captured at source, tied to investigation, and pushed through CAPA with ownership intact.", steps: ["Execution", "Deviation", "CAPA", "Closure"] },
              { icon: <TestTubeDiagonal size={20} />, title: "Sample → Testing → Release", desc: "Lab data stays linked to the batch, making investigations and disposition decisions faster and cleaner.", steps: ["Sample login", "Testing", "OOS/OOT", "Disposition"] },
              { icon: <GitPullRequestCreate size={20} />, title: "Change Control → Approval", desc: "Changes move through controlled impact review and approval before execution touches the floor.", steps: ["Change request", "Impact review", "QA approval"] }
            ].map((flow, idx) => (
              <motion.div key={idx} {...fadeIn} className="p-6 glass rounded-[24px] shadow-sm border border-border">
                <div className="w-10.5 h-10.5 flex items-center justify-center rounded-xl bg-secondary mb-4">
                  {flow.icon}
                </div>
                <h3 className="text-lg font-medium mb-2.5">{flow.title}</h3>
                <p className="text-[14px] text-muted-foreground mb-4.5">{flow.desc}</p>
                <div className="flex flex-wrap items-center gap-2 mt-4.5">
                  {flow.steps.flatMap((step, sIdx) => [
                    <div key={`step-${sIdx}`} className="bg-secondary rounded-full px-3.5 py-2.5 text-[13px] font-medium whitespace-nowrap">{step}</div>,
                    sIdx < flow.steps.length - 1 ? <ArrowRight key={`arr-${sIdx}`} size={14} className="text-muted-foreground" /> : null
                  ])}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Section */}
      <section className="py-24" id="dashboard">
        <div className="container mx-auto px-7">
          <motion.div {...fadeIn} className="max-w-[820px] mb-11">
            <h2 className="text-[44px] font-medium leading-[1.08] tracking-tight mb-4">
              A single version of truth for execution, quality, and release risk
            </h2>
            <p className="text-lg text-muted-foreground">
              This is where batch progress, deviations, yield stability, and
              release readiness stop living in separate systems.
            </p>
          </motion.div>

          <motion.div {...fadeIn} className="p-6.5 glass rounded-[24px] shadow-2xl border border-border">
            <div className="flex justify-between items-center gap-5 mb-5">
              <h3 className="text-2xl font-medium">Operations command layer</h3>
              <span className="px-3 py-1.5 bg-secondary rounded-full text-[13px] font-medium">Live execution board</span>
            </div>
            <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-5 mt-5">
              <div className="p-5 glass rounded-[20px] border border-border">
                <div className="grid grid-cols-4 gap-3.5 mb-4.5">
                  {[
                    { l: "OEE", v: "82%", s: "+4.6%", sg: true },
                    { l: "Active Batches", v: "12", s: "3 awaiting" },
                    { l: "Right First Time", v: "94%", s: "stable", sg: true },
                    { l: "Open Deviations", v: "06", s: "2 critical", sw: true }
                  ].map((stat, idx) => (
                    <div key={idx} className="p-4 rounded-[20px] bg-background border border-border shadow-sm">
                      <label className="block text-[12px] text-muted-foreground mb-2">{stat.l}</label>
                      <strong className="block text-2xl font-bold leading-none mb-1.5">{stat.v}</strong>
                      <span className={`text-[12px] ${stat.sg ? "text-success font-medium" : stat.sw ? "text-warning font-medium" : "text-muted-foreground"}`}>{stat.s}</span>
                    </div>
                  ))}
                </div>
                <div className="chart-box p-4.5 rounded-[18px] bg-accent/5 flex flex-col gap-4.5 min-h-[240px]">
                  <div className="grid sm:grid-cols-[1fr_0.95fr] gap-4">
                    <div className="p-4 rounded-2xl glass border border-border shadow-sm">
                      <div className="text-[13px] font-bold mb-3.5">Execution board</div>
                      <div className="space-y-2.5">
                        <div className="flex justify-between items-center px-3 py-2.5 bg-secondary rounded-xl text-[13px]">
                           <span>Batch B-4401</span><strong>Compression</strong>
                        </div>
                        <div className="flex justify-between items-center px-3 py-2.5 bg-secondary rounded-xl text-[13px]">
                           <span>Batch B-4406</span><strong>Granulation</strong>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl glass-dark border border-white/10 shadow-lg">
                      <div className="text-[13px] font-bold mb-3.5">Signals linked</div>
                      <div className="grid grid-cols-2 gap-2.5">
                        {["PLC temp", "IPC result", "Deviation", "QA review"].map(sig => (
                          <div key={sig} className="p-3.5 py-2.5 bg-white/10 rounded-xl text-center text-[12px] whitespace-nowrap">{sig}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-hide">
                    {["Materials", "Execution", "Quality", "Release"].flatMap((step, idx) => [
                      <div key={`step-${idx}`} className="px-3.5 py-2.5 glass rounded-full text-[13px] font-medium whitespace-nowrap shadow-sm border border-border">{step}</div>,
                      idx < 3 ? <div key={`link-${idx}`} className="h-0.5 grow bg-gradient-to-r from-accent to-primary min-w-[20px]" /> : null
                    ])}
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div className="p-5 glass rounded-[20px] border border-border shadow-sm">
                  <div className="text-[15px] font-semibold mb-3.5">Release readiness by line</div>
                  <div className="space-y-3">
                    {[
                      { l: "Line 01", p: "91%" },
                      { l: "Line 02", p: "84%" },
                      { l: "Line 03", p: "76%" }
                    ].map(line => (
                      <div key={line.l} className="grid grid-cols-[86px_1fr_44px] gap-2.5 items-center text-[12px] text-muted-foreground">
                        <span>{line.l}</span>
                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                          <motion.div initial={{ width: 0 }} whileInView={{ width: line.p }} className="h-full bg-gradient-to-r from-accent to-primary" />
                        </div>
                        <span>{line.p}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-5 overflow-hidden glass rounded-[20px] border border-border shadow-sm">
                  <div className="flex justify-between items-start gap-3 mb-4">
                    <div>
                      <div className="text-[11px] text-muted-foreground mb-1">Batch release snapshot</div>
                      <div className="text-base font-bold leading-tight">Live pharma review context</div>
                    </div>
                    <div className="px-2.5 py-1.5 bg-secondary rounded-full text-[12px]">Line 02</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 mb-4">
                    <div className="p-3 rounded-xl bg-secondary/50 border border-border">
                      <span className="block text-[10px] text-muted-foreground mb-1">Batch</span>
                      <strong className="text-[13px] font-bold">B-4401</strong>
                    </div>
                    <div className="p-3 rounded-xl bg-secondary/50 border border-border">
                      <span className="block text-[10px] text-muted-foreground mb-1">Stage</span>
                      <strong className="text-[13px] font-bold">QA review</strong>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {[
                      { t: "Dispensing verified", s: "Done", c: "text-success" },
                      { t: "PLC critical parameters", s: "Synced", c: "text-success" },
                      { t: "IPC sample disposition", s: "Pending", c: "text-warning" }
                    ].map((row, idx) => (
                      <div key={idx} className="flex justify-between text-[12px] group">
                        <span className="text-muted-foreground group-hover:text-foreground transition-colors">{row.t}</span>
                        <strong className={`${row.c}`}>{row.s}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Compliance / PLC Section */}
      <section className="py-24" id="compliance">
        <div className="container mx-auto px-7">
          <motion.div {...fadeIn} className="max-w-[820px] mb-11">
            <h2 className="text-[44px] font-medium leading-[1.08] tracking-tight mb-4">
              Audit-ready compliance, not layered on after execution.
            </h2>
            <p className="text-lg text-muted-foreground">
              Claritty keeps signatures, trails, review states, and traceable
              actions inside the same operating flow used on the floor.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-5 items-stretch">
            <motion.div {...staggerContainer} className="p-7 glass rounded-[24px] shadow-xl border border-border">
              <div className="grid sm:grid-cols-2 gap-4 mb-5.5">
                {[
                  { icon: <BadgeCheck size={20} />, title: "21 CFR Part 11", desc: "Built into records, reviews, and approvals." },
                  { icon: <FilePenLine size={20} />, title: "E-signatures", desc: "Every sign-off stays attributable and timestamped." },
                  { icon: <History size={20} />, title: "Audit trails", desc: "Actions remain reviewable without reconstruction." },
                  { icon: <ListChecks size={20} />, title: "Review queue", desc: "Prioritized items by batch and ownership." }
                ].map((item, idx) => (
                  <motion.div key={idx} variants={fadeIn} className="p-5 rounded-[20px] bg-secondary flex flex-col gap-3.5">
                    <div className="w-10.5 h-10.5 flex items-center justify-center rounded-xl bg-background shadow-sm text-primary">
                      {item.icon}
                    </div>
                    <h3 className="text-[18px] font-medium leading-tight">{item.title}</h3>
                    <p className="text-[14px] text-muted-foreground leading-snug">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
              <div className="space-y-3 mt-5">
                {[
                  { t: "Deviation D-551", d: "linked to packaging step 18", s: "Ready", sc: "text-success" },
                  { t: "Deviation D-552", d: "investigation in progress", s: "Open", sc: "text-warning" },
                  { t: "TCC-032", d: "expires in 2 days", s: "In progress", sc: "text-muted-foreground" }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-white p-4 px-5 rounded-2xl border border-border shadow-sm">
                    <div className="flex flex-col gap-1.5">
                      <strong className="text-sm font-semibold">{item.t}</strong>
                      <span className="text-[13px] text-muted-foreground">{item.d}</span>
                    </div>
                    <span className={`text-[13px] font-bold ${item.sc}`}>{item.s}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeIn} className="p-8 pb-10 rounded-[24px] glass-dark shadow-2xl relative overflow-hidden flex flex-col">
              <h2 className="text-4xl font-medium leading-[1.08] tracking-tight mb-3">
                Unlock your machine and PLC data
              </h2>
              <p className="text-[#b9c1cf] mb-6">
                Extract signals from PLCs, map them to batch steps, and
                auto-capture critical process parameters directly into
                records.
              </p>
              <div className="space-y-3.5 grow flex flex-col justify-center">
                {[
                   { t: "Extract from PLC", d: "Read counters, temperatures, alarms, and process events from the floor." },
                   { t: "Push into records", d: "Match machine events to execution steps without duplicate entry." },
                   { t: "Auto capture", d: "Use live values inside review, exception handling, and release context." }
                ].map((box, idx) => (
                  <div key={idx} className="p-4 rounded-[18px] bg-white/10 border border-white/5 shadow-sm">
                    <strong className="block text-sm font-semibold mb-2">{box.t}</strong>
                    <span className="text-[13px] text-[#b9c1cf] leading-relaxed block">{box.d}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-7">
                {["PLC", "Mapping", "eBMR", "Release"].flatMap((p, i) => [
                  <div key={i} className="px-3.5 py-2.5 bg-white/10 rounded-full text-xs font-medium text-white shadow-sm">{p}</div>,
                  i < 3 ? <ChevronRight key={`arr-${i}`} size={14} className="text-white/30" /> : null
                ])}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24" id="case-studies">
        <div className="container mx-auto px-7">
          <motion.div {...fadeIn} className="max-w-[820px] mb-11">
            <h2 className="text-3xl lg:text-[44px] font-medium leading-[1.08] tracking-tight mb-4">
              Case Studies: Real execution improvements in pharma
            </h2>
            <p className="text-lg text-muted-foreground">
              Three examples of what changes when execution, quality, and
              machine data move into the same controlled workflow.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-5">
            {[
              {
                title: "Mid-sized formulation plant",
                stats: ["Before: Manual entries", "After: Guided eBMR"],
                impact: ["2 lines digitized", "QA review faster"],
                h3: "Digitizing Batch Execution",
                copy: "Guided eBMR workflows reduced manual entries by 60% and improved traceability across two lines."
              },
              {
                title: "PLC → Batch mpping",
                stats: ["PLC signals", "Review context"],
                impact: ["No re-entry", "Real-time visibility"],
                h3: "Connecting PLC Data",
                copy: "Auto-linked process parameters eliminated duplicate entry and gave teams real-time batch visibility.",
                dark: true
              },
              {
                title: "Deviation → RCA → CAPA",
                stats: ["Deviation logged", "Closure ready"],
                impact: ["Investigations ↑", "Audit ready"],
                h3: "Streamlining Quality",
                copy: "Deviation, RCA, and CAPA moved into one role-based path with faster closure and cleaner audit prep."
              }
            ].map((card, idx) => (
              <motion.div key={idx} {...fadeIn} className="p-7 glass rounded-[24px] shadow-sm border border-border flex flex-col h-full group">
                <div className={`p-4.5 rounded-[18px] mb-4.5 grow min-h-[210px] ${card.dark ? "bg-[#101520] text-white" : "bg-gradient-to-b from-[#fbfcff] to-[#f1f4fa]"}`}>
                   <div className="text-[14px] font-bold mb-4">{card.title}</div>
                   <div className="space-y-3">
                     {card.stats.map((s, i) => (
                       <div key={i} className={`p-3 rounded-xl shadow-sm border ${card.dark ? "bg-white/10 border-white/10" : "bg-white border-border"}`}>
                         <span className="text-[11px] block text-muted-foreground capitalize">{s.split(":")[0]}</span>
                         <strong className="text-[14px] leading-tight block mt-0.5">{s.split(": ")[1] || s}</strong>
                       </div>
                     ))}
                   </div>
                   <div className="flex flex-wrap gap-2 mt-4">
                      {card.impact.map((im, i) => (
                        <div key={i} className={`px-2.5 py-2 rounded-full text-[12px] whitespace-nowrap ${card.dark ? "bg-white/10" : "glass border border-border"}`}>{im}</div>
                      ))}
                   </div>
                </div>
                <div className="space-y-2.5">
                  <h3 className="text-[18px] font-bold leading-tight group-hover:text-primary transition-colors">{card.h3}</h3>
                  <p className="text-sm text-muted-foreground">{card.copy}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[#fcfcfd]" id="faq">
        <div className="container mx-auto px-7">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
            <motion.div {...fadeIn} className="max-w-[820px]">
              <h2 className="text-3xl lg:text-[56px] font-medium leading-[1.05] tracking-tight mb-6">
                Direct answers for teams evaluating Claritty
              </h2>
              <p className="text-lg text-muted-foreground mb-10 max-w-[480px]">
                Everything you need to know about integrating Claritty into your existing GMP environment. 
                Still have questions? <a href={BOOKING_URL} className="text-primary font-bold hover:underline">Book a strategy session</a>.
              </p>
            </motion.div>

            <motion.div {...fadeIn} className="space-y-4">
              {[
                { 
                  q: "Does Claritty replace our existing ERP or LIMS?", 
                  a: "No. Claritty is designed to be the 'Execution + Compliance' layer that sits between your business systems (like SAP/Oracle) and your shop floor machinery. We push and pull data from ERPs, LIMS, and PLCs to create a single, unified digital batch flow without replacing your system of record." 
                },
                { 
                  q: "How does Claritty handle 21 CFR Part 11 and ALCOA+?", 
                  a: "Data Integrity is our core. Every action in Claritty is timestamped, attributed to a verified user, and logged in an immutable audit trail. We support inline e-signatures for critical steps and maintain a full history of all record changes, ensuring your data is always Attributable, Legible, Contemporaneous, Original, and Accurate." 
                },
                { 
                  q: "What is the typical implementation timeline?", 
                  a: "Unlike traditional MES which can take years, Claritty's modular architecture allows for rapid, phased deployments. A single high-impact workflow (like eLogbooks or Dispensing) can be live in 4-6 weeks, with a full facility digital transformation typically phased over 3-6 months." 
                },
                { 
                  q: "Can Claritty connect to older PLC systems Control?", 
                  a: "Yes. Our Dataverse integration layer supports modern protocols like OPC-UA and MQTT, but we also utilize edge gateways to connect with legacy serial or proprietary PLC systems. This allows you to digitize data capture even from equipment that wasn't originally designed for the cloud." 
                },
                { 
                  q: "Does this simplify the Validation (CSV) process?", 
                  a: "Absolutely. We follow GAMP 5 principles and support the modern Computer Software Assurance (CSA) approach. We provide a pre-validated software foundation and a comprehensive validation starter kit, significantly reducing the burden of URS, IQ, OQ, and PQ for your internal quality teams." 
                },
                { 
                  q: "Is data secure in the cloud-based Dataverse layer?", 
                  a: "We employ defense-in-depth security. All data is encrypted at rest and in transit. Claritty supports single-tenant private instances, robust Role-Based Access Control (RBAC), and multi-factor authentication. We can also deploy in hybrid configurations for facilities requiring air-gapped data storage." 
                },
                { 
                  q: "How do we handle facility-specific master recipes?", 
                  a: "Claritty features a centralized Master Recipe Library with version control. You can build a 'Golden Batch' recipe once and deploy versions to specific facilities while maintaining site-specific parameters. This bridge between R&D and Commercial manufacturing is a key part of our Tech Transfer module." 
                }
              ].map((faq, idx) => (
                <FaqItemComponent key={idx} faq={faq} />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24" id="cta">
        <div className="container mx-auto px-7">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="p-12 lg:p-16 glass-dark rounded-[24px] shadow-2xl relative overflow-hidden text-center"
          >
            <div className="absolute inset-0 hero-grid opacity-20 pointer-events-none" />
            <div className="relative z-10 max-w-[760px] mx-auto">
              <h2 className="text-3xl lg:text-[62px] font-bold leading-[1.04] tracking-tight mb-4 text-white">
                Stop managing systems. Start controlling execution.
              </h2>
              <p className="text-lg text-[#b8c2d0] mb-8 max-w-[560px] mx-auto leading-relaxed">
                Bring batch execution, quality workflows, machine data, and
                release decisions into one controlled operating layer.
              </p>
              <a 
                href={BOOKING_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-7 py-4 bg-primary text-white rounded-xl font-bold shadow-2xl hover:scale-105 transition-transform inline-block"
              >
                Book a Demo Today
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border mt-12 bg-white/30">
        <div className="container mx-auto px-7">
          <div className="flex flex-col md:flex-row justify-between items-center gap-7">
            <Link to="/" className="transition-opacity hover:opacity-80">
              <Logo iconSize={24} textSize="text-lg" />
            </Link>
            <div className="flex flex-wrap gap-7 text-sm font-medium text-muted-foreground">
              <Link to="/modules" className="hover:text-primary transition-colors">Modules</Link>
              <Link to="/case-studies" className="hover:text-primary transition-colors">Case Studies</Link>
              <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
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
