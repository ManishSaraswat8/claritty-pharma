/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { BOOKING_URL } from '../lib/constants';
import { Logo } from '../components/Logo';
import { 
  Puzzle,
  FileStack,
  Boxes,
  CalendarClock,
  CheckCircle2,
  ShieldAlert,
  FlaskConical,
  FileSignature,
  AlertTriangle,
  Search,
  Target,
  Settings2,
  ThermometerSnowflake,
  Truck,
  Thermometer,
  Settings,
  PackageSearch,
  DatabaseZap,
  BarChart3,
  Users,
  ChevronRight
} from 'lucide-react';

export function ModulesPage() {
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
    <div className="min-h-screen relative page-bg text-[#0b1220]">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-[20%] w-[28%] h-[28%] bg-[rgba(108,92,231,0.08)] rounded-full blur-[100px]" />
        <div className="absolute top-[8%] right-[20%] w-[30%] h-[30%] bg-[rgba(255,90,79,0.1)] rounded-full blur-[100px]" />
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
            <Link to="/modules" className="text-primary font-semibold">Modules</Link>
            <Link to="/case-studies" className="hover:text-primary transition-colors">Case Studies</Link>
          </div>
          <div className="h-4 w-px bg-border mx-2" />
          <a href="tel:9814490141" className="text-sm font-bold text-primary hover:text-primary/80 transition-colors">
            Call at 9814490141
          </a>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden text-center">
        <div className="hero-grid absolute inset-0 opacity-40 grayscale" />
        <div className="container mx-auto px-7 relative z-10 flex flex-col items-center">
          <motion.h1 {...fadeIn} className="text-4xl lg:text-[64px] font-medium leading-[1.05] tracking-tight mb-6 max-w-[800px]">
            Every module connects. Execution flows without gaps.
          </motion.h1>
          <motion.p {...fadeIn} className="text-lg text-muted-foreground max-w-[600px] mb-10">
            Claritty Pharma Intelligence is structured into specialized
            modules that work together to ensure seamless manufacturing,
            quality control, and compliance.
          </motion.p>

          <motion.div {...fadeIn} className="p-6 px-8 bg-white glass rounded-full shadow-lg border border-border inline-flex items-center gap-4 flex-wrap justify-center">
            {["Materials", "Production", "Quality", "Release", "Dispatch"].map((step, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <span className="text-base font-semibold">{step}</span>
                {idx < 4 && <span className="text-muted-foreground">→</span>}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-7 space-y-32">
          
          {/* Manufacturing Execution */}
          <div className="grid lg:grid-cols-2 gap-10 md:gap-20 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-3xl lg:text-4xl font-medium leading-[1.15] mb-6 tracking-tight text-balance">Plan, control, and execute with perfect traceability.</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Move away from manual records and static spreadsheets. Connect
                materials, line capacity, and batch execution into a single,
                guided digital flow.
              </p>

              <div className="space-y-6">
                <div className="pt-6 border-t border-border flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <FileStack size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1.5">eBMR (Electronic Batch Records)</h3>
                    <p className="text-sm text-muted-foreground mb-3">Digitize and control batch execution from start to finish with guided workflows, integrated dispensing, and mass balance reconciliation.</p>
                    <div className="grid grid-cols-2 gap-2">
                       <span className="text-[13px] flex items-center gap-2"><CheckCircle2 size={14} className="text-success" /> Master batch config</span>
                       <span className="text-[13px] flex items-center gap-2"><CheckCircle2 size={14} className="text-success" /> Live yield reconciliation</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-border flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <Boxes size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1.5">Inventory Management</h3>
                    <p className="text-sm text-muted-foreground mb-3">Maintain complete control over raw materials, packaging, and finished goods. Link dispensing directly to batch execution.</p>
                    <div className="grid grid-cols-2 gap-2">
                       <span className="text-[13px] flex items-center gap-2"><CheckCircle2 size={14} className="text-success" /> GRN with QC integration</span>
                       <span className="text-[13px] flex items-center gap-2"><CheckCircle2 size={14} className="text-success" /> Label control</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-border flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <CalendarClock size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1.5">Production Planning</h3>
                    <p className="text-sm text-muted-foreground">Plan, schedule, and balance capacity across lines with a clear readiness review before execution begins.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeIn} className="p-6 bg-white glass rounded-[24px] shadow-2xl border border-border overflow-hidden">
               <div className="flex justify-between items-center mb-5 pb-4 border-b border-border">
                  <h4 className="text-[15px] font-bold">Execution Command</h4>
               </div>
               <div className="space-y-3">
                  <div className="p-4 rounded-[16px] bg-[#f8fafc] border border-border shadow-sm">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-bold">Batch B-4401: Compression</span>
                      <span className="px-2 py-0.5 bg-primary/10 text-primary rounded text-[11px] font-bold">In Progress</span>
                    </div>
                    <div className="h-1.5 bg-border rounded-full mb-2 overflow-hidden">
                       <div className="h-full bg-primary" style={{ width: '68%' }} />
                    </div>
                    <div className="flex justify-between text-[11px] text-muted-foreground">
                       <span>Step 14/22</span>
                       <span>Yield: 98.4%</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-[16px] bg-[#f8fafc] border border-border shadow-sm">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-bold">Dispensing Order D-109</span>
                      <span className="px-2 py-0.5 bg-success/10 text-success rounded text-[11px] font-bold">Verified</span>
                    </div>
                    <div className="h-1.5 bg-border rounded-full mb-2 overflow-hidden">
                       <div className="h-full bg-success" style={{ width: '100%' }} />
                    </div>
                    <div className="flex justify-between text-[11px] text-muted-foreground">
                       <span>API + Excipients</span>
                       <span>Linked to B-4402</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-[16px] bg-[#f8fafc] border border-border shadow-sm opacity-70">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-bold">Line Clearance: Granulation</span>
                      <span className="px-2 py-0.5 bg-warning/10 text-warning rounded text-[11px] font-bold">Pending QA</span>
                    </div>
                    <div className="h-1.5 bg-border rounded-full mb-2 overflow-hidden">
                       <div className="h-full bg-warning" style={{ width: '15%' }} />
                    </div>
                    <div className="flex justify-between text-[11px] text-muted-foreground">
                       <span>Awaiting supervisor</span>
                       <span>Next: Batch B-4403</span>
                    </div>
                  </div>
               </div>
            </motion.div>
          </div>

          {/* Quality & Control */}
          <div className="grid lg:grid-cols-2 gap-10 md:gap-20 items-center">
            <motion.div {...fadeIn} className="p-6 bg-[#0f172a] rounded-[24px] shadow-2xl border border-white/10 text-white order-2 lg:order-1">
               <div className="flex justify-between items-center mb-5 pb-4 border-b border-white/10">
                  <h4 className="text-[15px] font-bold">Deviation Resolution Path</h4>
               </div>
               <div className="space-y-2">
                  <div className="p-4 py-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center">
                           <AlertTriangle size={16} />
                        </div>
                        <div>
                           <div className="text-sm font-bold">Deviation Logged</div>
                           <div className="text-[11px] text-[#94a3b8]">Linked to Batch B-4401</div>
                        </div>
                     </div>
                     <span className="text-[11px] bg-white/10 px-2 py-0.5 rounded w-fit">10:42 AM</span>
                  </div>
                  <div className="w-0.5 h-4 bg-white/10 ml-8" />
                  <div className="p-4 py-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
                           <Search size={16} />
                        </div>
                        <div>
                           <div className="text-sm font-bold">QA Investigation</div>
                           <div className="text-[11px] text-[#94a3b8]">Phase 1 RCA complete</div>
                        </div>
                     </div>
                     <span className="text-[11px] bg-white/10 px-2 py-0.5 rounded w-fit">14:15 PM</span>
                  </div>
                  <div className="w-0.5 h-4 bg-white/10 ml-8" />
                  <div className="p-4 py-3.5 bg-primary/10 rounded-xl border border-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center">
                           <Target size={16} />
                        </div>
                        <div>
                           <div className="text-sm font-bold">CAPA Triggered</div>
                           <div className="text-[11px] text-[#94a3b8]">Awaiting owner acceptance</div>
                        </div>
                     </div>
                     <span className="text-[11px] bg-primary text-white px-2 py-0.5 rounded w-fit">Pending</span>
                  </div>
               </div>
            </motion.div>

            <motion.div {...fadeIn} className="order-1 lg:order-2">
              <h2 className="text-3xl lg:text-4xl font-medium leading-[1.15] mb-6 tracking-tight text-balance">Capture deviations at source, not after the fact.</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Handle all quality events with full traceability. Connect lab
                results directly with batch decisions to ensure faster, safer
                dispositions.
              </p>

              <div className="space-y-6">
                <div className="pt-6 border-t border-border flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <ShieldAlert size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1.5">Quality Management System (QMS)</h3>
                    <p className="text-sm text-muted-foreground mb-3">Manage deviations with role-based flows, link CAPAs directly to events, and handle change controls with structured impact assessments.</p>
                    <div className="grid grid-cols-2 gap-2">
                       <span className="text-[13px] flex items-center gap-2"><CheckCircle2 size={14} className="text-success" /> Deviation & CAPA flows</span>
                       <span className="text-[13px] flex items-center gap-2"><CheckCircle2 size={14} className="text-success" /> Temporary change control</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-border flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <FlaskConical size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1.5">LIMS & QC</h3>
                    <p className="text-sm text-muted-foreground mb-3">Manage laboratory processes, from sample login and test execution to OOS/OOT investigations and final batch disposition.</p>
                    <div className="grid grid-cols-2 gap-2">
                       <span className="text-[13px] flex items-center gap-2"><CheckCircle2 size={14} className="text-success" /> Instrument integration</span>
                       <span className="text-[13px] flex items-center gap-2"><CheckCircle2 size={14} className="text-success" /> Stability studies</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-border flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <FileSignature size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1.5">Document Management</h3>
                    <p className="text-sm text-muted-foreground">Manage all GMP-critical documents in a controlled environment with approval workflows and real-time tracking.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Facilities & Traceability */}
          <div className="grid lg:grid-cols-2 gap-10 md:gap-20 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-3xl lg:text-4xl font-medium leading-[1.15] mb-6 tracking-tight text-balance">Ensure conditions are right, end-to-end.</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Control manufacturing conditions, validate equipment, and
                maintain total visibility of product movement up to
                distribution.
              </p>

              <div className="space-y-6">
                <div className="pt-6 border-t border-border flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0f172a] text-white flex items-center justify-center shrink-0">
                    <Settings2 size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1.5">Equipment Management</h3>
                    <p className="text-sm text-muted-foreground">Track equipment lifecycle, log breakdowns, and ensure qualification (IQ, OQ, PQ) and calibration are verified before usage.</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-border flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0f172a] text-white flex items-center justify-center shrink-0">
                    <ThermometerSnowflake size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1.5">Environmental Monitoring (EM)</h3>
                    <p className="text-sm text-muted-foreground">Track HVAC and water systems, manage EM sampling, and trigger instant alerts for any excursions to prevent batch impact.</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-border flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0f172a] text-white flex items-center justify-center shrink-0">
                    <Truck size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1.5">Dispatch & Recall</h3>
                    <p className="text-sm text-muted-foreground">Manage serialization, sales orders, and dispatch records. Maintain end-to-end lot traceability and mock recall simulations for supply chain security.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeIn} className="p-6 bg-white glass rounded-[24px] shadow-2xl border border-border">
               <div className="flex justify-between items-center mb-5 pb-4 border-b border-border">
                  <h4 className="text-[15px] font-bold">Facility & Dispatch Status</h4>
               </div>
               <div className="space-y-3">
                  <div className="p-4 rounded-[16px] bg-[#f8fafc] border border-border shadow-sm">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-bold flex items-center gap-2"><Thermometer size={16} /> Cleanroom HVAC - Zone A</span>
                      <span className="px-2 py-0.5 bg-success/10 text-success rounded text-[11px] font-bold">Normal</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-muted-foreground">
                       <span>Temp: 21.2°C</span>
                       <span>RH: 45% (Limits: 40-50%)</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-[16px] bg-[#f8fafc] border border-border shadow-sm">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-bold flex items-center gap-2"><Settings size={16} /> Tablet Press M-04</span>
                      <span className="px-2 py-0.5 bg-primary/10 text-primary rounded text-[11px] font-bold">Calibrated</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-muted-foreground">
                       <span>OQ Validated</span>
                       <span>Next calibration: 45 days</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-[16px] bg-[#f8fafc] border border-border shadow-sm">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-bold flex items-center gap-2"><PackageSearch size={16} /> Lot Traceability: L-8890</span>
                      <span className="px-2 py-0.5 bg-muted text-muted-foreground rounded text-[11px] font-bold">Ready</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-muted-foreground">
                       <span>Aggregated</span>
                       <span>Awaiting dispatch order</span>
                    </div>
                  </div>
               </div>
            </motion.div>
          </div>

          {/* Data & Admin Layer */}
          <div className="grid lg:grid-cols-2 gap-10 md:gap-20 items-center">
            <motion.div {...fadeIn} className="p-6 bg-[#0f172a] rounded-[24px] shadow-2xl border border-white/10 text-white order-2 lg:order-1">
               <div className="flex justify-between items-center mb-5 pb-4 border-b border-white/10">
                  <h4 className="text-[15px] font-bold">Dataverse Integration</h4>
               </div>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-center">
                     <div className="text-[11px] text-[#94a3b8] mb-1">PLC Signals Captured</div>
                     <div className="text-2xl font-bold">1.4M</div>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-center">
                     <div className="text-[11px] text-[#94a3b8] mb-1">ERP Syncs (24h)</div>
                     <div className="text-2xl font-bold">842</div>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-center">
                     <div className="text-[11px] text-[#94a3b8] mb-1">Audit Trail Entries</div>
                     <div className="text-2xl font-bold">12.5k</div>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-center">
                     <div className="text-[11px] text-[#94a3b8] mb-1">System Uptime</div>
                     <div className="text-2xl font-bold text-success">99.99%</div>
                  </div>
               </div>
               <div className="p-4 bg-primary/10 rounded-xl border border-primary/20 flex items-center gap-4">
                  <div className="flex items-center gap-3 overflow-x-auto grow no-scrollbar">
                     <div className="px-3 py-1.5 bg-white/10 rounded text-[11px] font-bold whitespace-nowrap">SAP / ERP</div>
                     <div className="text-primary">↔</div>
                     <div className="px-3 py-1.5 bg-primary rounded text-[11px] font-bold whitespace-nowrap">Dataverse</div>
                     <div className="text-primary">←</div>
                     <div className="px-3 py-1.5 bg-white/10 rounded text-[11px] font-bold whitespace-nowrap">Shop Floor PLC</div>
                  </div>
               </div>
            </motion.div>

            <motion.div {...fadeIn} className="order-1 lg:order-2">
              <h2 className="text-3xl lg:text-4xl font-medium leading-[1.15] mb-6 tracking-tight text-balance">The foundation for audit-readiness.</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Unify data across your entire tech stack, automate compliance
                reporting, and manage system roles securely.
              </p>

              <div className="space-y-6">
                <div className="pt-6 border-t border-border flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <DatabaseZap size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1.5">Data Layer (Dataverse)</h3>
                    <p className="text-sm text-muted-foreground">Centralized data storage that seamlessly integrates with existing ERPs, PLCs, and external systems to provide analytics-ready insights.</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-border flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <BarChart3 size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1.5">Compliance Reports</h3>
                    <p className="text-sm text-muted-foreground">Be audit-ready at all times. Automatically generate APQR (Annual Product Quality Review), FDA inspection reports, and custom compliance dashboards.</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-border flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <Users size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1.5">System Administration</h3>
                    <p className="text-sm text-muted-foreground">Enforce strict role-based access control (RBAC), user permission management, and immutable audit trails across all modules.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-7">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="p-16 rounded-[24px] bg-[#0b0f17] text-white text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 hero-grid opacity-10" />
            <div className="relative z-10 max-w-[760px] mx-auto">
              <h2 className="text-5xl font-medium leading-[1.1] mb-6 tracking-tight">Stop managing systems. Start controlling execution.</h2>
              <p className="text-lg text-[#94a3b8] mb-10">
                Bring batch execution, quality workflows, machine data, and
                release decisions into one controlled operating layer.
              </p>
              <a 
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white text-[#0b1220] rounded-xl font-bold shadow-2xl hover:scale-105 transition-transform inline-block"
              >
                Book Demo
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
