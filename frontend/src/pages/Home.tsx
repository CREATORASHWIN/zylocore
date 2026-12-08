import { useEffect, useRef, useState, type FormEvent, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Bot, BrainCircuit, Building2, Check, ChevronRight, CircleDot, Cloud, Code2, Database, Factory, Gauge, Globe2, GraduationCap, HardHat, HeartPulse, Headset, Cpu, RadioTower, Layers3, Landmark, LockKeyhole, Mail, MapPin, Menu, Network, Phone, Server, ShieldCheck, ShoppingBag, Sparkles, Truck, Workflow, X, Zap, Search, BarChart3, PenTool, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface EnquiryCreate { full_name: string; company: string; email: string; phone: string; service_required: string; message: string; }
type IconType = LucideIcon;
interface ServiceDefinition { number: string; title: string; description: string; overview: string; icon: IconType; items: string[]; deliverables: string[]; outcomes: string[]; accent: string; }
interface TechnologyDefinition { label: string; technologies: string[]; summary: string; useCases: string[]; }
interface CaseStudyDefinition { number: string; industry: string; title: string; description: string; result: string; challenge: string; solution: string; implementation: string[]; }
interface IndustryDefinition { title: string; icon: IconType; detail: string; system: string; signal: string; accent: string; }

const navItems = [["Home", "home"], ["About", "about"], ["Services", "services"], ["Solutions", "solutions"], ["Industries", "industries"], ["Technologies", "technologies"], ["Projects", "projects"], ["Contact", "contact"]] as const;
const services: ServiceDefinition[] = [
  { number: "01", title: "IT Infrastructure", description: "Resilient foundations for teams that cannot afford downtime.", overview: "We design, modernize, and operate the core network, compute, and workplace systems your business depends on every day.", icon: Server, items: ["Network design", "Server infrastructure", "IT support", "Infrastructure monitoring"], deliverables: ["Infrastructure audit and roadmap", "Network and server architecture", "Monitoring and capacity dashboards", "Operations documentation"], outcomes: ["Higher availability", "Faster issue resolution", "Predictable operating costs"], accent: "cyan" },
  { number: "02", title: "Cybersecurity", description: "Proactive defense designed around your highest-value assets.", overview: "We reduce exposure across users, endpoints, networks, and cloud environments with layered controls and continuous visibility.", icon: ShieldCheck, items: ["Firewall solutions", "Network security", "Threat detection", "Security monitoring"], deliverables: ["Risk and vulnerability assessment", "Zero-trust security architecture", "Detection and response playbooks", "Security posture reporting"], outcomes: ["Reduced attack surface", "Faster threat containment", "Clear compliance evidence"], accent: "blue" },
  { number: "03", title: "Cloud Solutions", description: "Flexible, observable cloud platforms built to scale with confidence.", overview: "We create secure cloud foundations, migrate priority workloads, and make cost, performance, and resilience visible.", icon: Cloud, items: ["Cloud migration", "Cloud infrastructure", "Backup & recovery", "Cloud security"], deliverables: ["Cloud readiness assessment", "Landing zone and guardrails", "Migration waves and cutover plan", "Cost and performance controls"], outcomes: ["Faster provisioning", "Elastic scale", "Improved recovery readiness"], accent: "violet" },
  { number: "04", title: "AI Solutions & Automation", description: "Practical AI that helps teams work smarter, respond faster, and make better decisions.", overview: "We design and integrate secure AI assistants, generative AI workflows, machine-learning capabilities, and intelligent automation around your business data and processes.", icon: BrainCircuit, items: ["AI agents & assistants", "Generative AI", "Machine learning", "Intelligent automation"], deliverables: ["AI opportunity assessment", "Custom AI assistant or agent", "Secure data and knowledge integration", "Governance, testing and adoption plan"], outcomes: ["Reduced repetitive work", "Faster, better-informed decisions", "More responsive customer experiences"], accent: "cyan" },
  { number: "05", title: "Software Development", description: "Purpose-built platforms that make complex work feel simple.", overview: "We design and engineer secure web, mobile, and enterprise software around real workflows and measurable business goals.", icon: Code2, items: ["Web applications", "Mobile applications", "Enterprise software", "Custom platforms"], deliverables: ["Product discovery and UX", "Scalable application architecture", "API and systems integration", "Release and support plan"], outcomes: ["Faster digital delivery", "Lower process friction", "A platform you own"], accent: "blue" },
  { number: "06", title: "Digital Transformation", description: "A clear path from legacy friction to connected growth.", overview: "We turn transformation into a sequenced portfolio of process, platform, data, and operating-model improvements.", icon: Workflow, items: ["Business automation", "Process optimization", "Digital strategy", "Technology consulting"], deliverables: ["Current-state assessment", "Target operating model", "Transformation roadmap", "Change and value scorecard"], outcomes: ["Simpler operations", "Visible return on investment", "Sustainable adoption"], accent: "violet" },
  { number: "07", title: "Managed IT Services", description: "Always-on expertise that keeps your teams productive and protected.", overview: "Our managed service combines proactive monitoring, responsive support, device care, and technology governance in one accountable operation.", icon: Gauge, items: ["24/7 service desk", "Device management", "Proactive monitoring", "IT governance"], deliverables: ["Service catalogue and SLAs", "Monitoring and support coverage", "Asset and lifecycle management", "Monthly service reviews"], outcomes: ["Less user downtime", "Stable service quality", "A predictable IT function"], accent: "cyan" },
  { number: "08", title: "Data & Analytics", description: "Trusted data foundations that make every decision more informed.", overview: "We connect fragmented data, improve its quality, and deliver practical dashboards and predictive insights to the people who need them.", icon: Database, items: ["Data engineering", "BI dashboards", "Real-time insights", "Data governance"], deliverables: ["Data landscape assessment", "Modern warehouse or lakehouse", "Executive and operational dashboards", "Quality and governance controls"], outcomes: ["One trusted view", "Faster reporting", "Actionable performance signals"], accent: "blue" },
  { number: "09", title: "Business Continuity", description: "Recovery plans and protected data for when resilience matters most.", overview: "We protect critical workloads with tested backup, recovery, and continuity plans designed around business impact—not just infrastructure.", icon: LockKeyhole, items: ["Immutable backup", "Disaster recovery", "Recovery testing", "Continuity planning"], deliverables: ["Business impact assessment", "Backup and recovery architecture", "Recovery runbooks", "Scheduled resilience exercises"], outcomes: ["Lower recovery risk", "Protected critical data", "Confident incident response"], accent: "violet" },
  { number: "10", title: "DevOps & Automation", description: "Faster delivery through repeatable engineering and intelligent operations.", overview: "We connect development, infrastructure, security, and operations with reliable pipelines and automation that reduce manual friction.", icon: Workflow, items: ["CI/CD pipelines", "Infrastructure as code", "Release automation", "Observability"], deliverables: ["Delivery pipeline design", "Infrastructure automation", "Release governance", "Operational dashboards"], outcomes: ["Faster releases", "Fewer deployment errors", "Better engineering visibility"], accent: "cyan" },
  { number: "11", title: "IoT & Edge Computing", description: "Connect devices, sites, and real-world operations in real time.", overview: "We build secure edge architectures that collect, process, and act on operational signals close to where the work happens.", icon: Network, items: ["Device connectivity", "Edge gateways", "Telemetry", "Remote monitoring"], deliverables: ["Edge architecture", "Device integration", "Telemetry pipelines", "Secure remote operations"], outcomes: ["Real-time visibility", "Lower latency", "Smarter field operations"], accent: "blue" },
  { number: "12", title: "IT Consulting & Architecture", description: "Clear technical direction for complex technology decisions.", overview: "We turn ambiguous technology challenges into practical architecture, roadmaps, standards, and decisions your team can execute.", icon: Layers3, items: ["Architecture reviews", "Technology roadmaps", "Vendor strategy", "IT governance"], deliverables: ["Current-state assessment", "Target architecture", "Technology roadmap", "Governance framework"], outcomes: ["Better decisions", "Reduced technical risk", "Aligned technology investment"], accent: "violet" },
];
const industries: IndustryDefinition[] = [
  { title: "Healthcare", icon: HeartPulse, detail: "Secure patient platforms & connected operations", system: "Clinical network", signal: "Protected care data", accent: "#168bff" },
  { title: "Banking & Finance", icon: Landmark, detail: "Resilient systems & risk intelligence", system: "Financial trust mesh", signal: "Identity verified", accent: "#60a5fa" },
  { title: "Manufacturing", icon: Factory, detail: "Smart production & industrial visibility", system: "Industrial digital twin", signal: "Line health 98.7%", accent: "#a78bfa" },
  { title: "Logistics", icon: Truck, detail: "Real-time networks & fleet intelligence", system: "Fleet control plane", signal: "Routes synchronized", accent: "#0878e8" },
  { title: "Retail", icon: ShoppingBag, detail: "Omnichannel experiences & demand signals", system: "Commerce intelligence", signal: "Demand signal live", accent: "#818cf8" },
  { title: "Education", icon: GraduationCap, detail: "Accessible learning & campus cloud", system: "Learning cloud", signal: "Campus connected", accent: "#38bdf8" },
  { title: "Construction", icon: HardHat, detail: "Project control & field connectivity", system: "Project digital twin", signal: "Site telemetry live", accent: "#c084fc" },
  { title: "Government", icon: Globe2, detail: "Trusted digital services & data security", system: "Sovereign services", signal: "Trust layer active", accent: "#2dd4bf" },
  { title: "Energy", icon: Zap, detail: "Operational resilience & smart monitoring", system: "Smart grid control", signal: "Grid balanced", accent: "#facc15" },
];
const technologyGroups: TechnologyDefinition[] = [
  { label: "Cloud", technologies: ["AWS", "Azure", "GCP"], summary: "Secure public, private, and hybrid cloud foundations designed for scale, governance, and cost visibility.", useCases: ["Landing zones", "Workload migration", "Cloud-native modernization"] },
  { label: "AI", technologies: ["LLM Ops", "Computer Vision", "ML Studio"], summary: "Governed AI capabilities that connect trusted data to assistants, prediction, and intelligent automation.", useCases: ["Enterprise copilots", "Document intelligence", "Predictive operations"] },
  { label: "Cybersecurity", technologies: ["Zero Trust", "SIEM", "SOC 24/7"], summary: "Layered protection and continuous detection across identity, endpoint, network, application, and cloud.", useCases: ["Security modernization", "Threat detection", "Compliance readiness"] },
  { label: "Networking", technologies: ["SD-WAN", "SASE", "Edge"], summary: "High-performance connectivity that securely connects people, sites, devices, cloud platforms, and data.", useCases: ["Branch modernization", "Secure remote access", "Network observability"] },
  { label: "Databases", technologies: ["SQL", "NoSQL", "Lakehouse"], summary: "Reliable transactional and analytical data platforms with the right model, performance, and governance.", useCases: ["Data consolidation", "Real-time analytics", "Platform optimization"] },
  { label: "DevOps", technologies: ["CI/CD", "Kubernetes", "IaC"], summary: "Automated delivery systems that help engineering teams release safely, consistently, and quickly.", useCases: ["Platform engineering", "Release automation", "Environment consistency"] },
  { label: "Web", technologies: ["React", "TypeScript", "APIs"], summary: "Accessible, high-performance digital experiences backed by scalable service and integration layers.", useCases: ["Customer portals", "Enterprise applications", "Commerce platforms"] },
  { label: "Mobile", technologies: ["iOS", "Android", "Cross-platform"], summary: "Secure mobile products that make essential workflows available wherever users need to work.", useCases: ["Field operations", "Customer applications", "Executive mobility"] },
  { label: "Automation", technologies: ["RPA", "Workflows", "Integrations"], summary: "Connected workflows that remove repetitive handoffs and keep information moving between teams and systems.", useCases: ["Process orchestration", "Back-office automation", "System integration"] },
];
const caseStudies: CaseStudyDefinition[] = [
  { number: "01", industry: "Healthcare", title: "Connected care platform", description: "A resilient data layer for a regional care network.", result: "35% faster coordination", challenge: "Care teams were working across disconnected systems, creating delays, duplicate entry, and limited operational visibility.", solution: "Zylo Core designed a secure integration and data platform that connected clinical, scheduling, and operational workflows through governed APIs.", implementation: ["Mapped critical care journeys", "Built a secure integration layer", "Delivered live operational dashboards", "Introduced monitored phased rollout"] },
  { number: "02", industry: "Financial Services", title: "Trust infrastructure", description: "A zero-trust operating model for a growing fintech.", result: "60% less incident risk", challenge: "Rapid growth created inconsistent access controls, fragmented security tooling, and limited evidence for audit teams.", solution: "We introduced identity-first controls, consolidated security telemetry, and established repeatable detection and response operations.", implementation: ["Assessed identity and asset exposure", "Implemented zero-trust access", "Centralized detection signals", "Created response and audit playbooks"] },
  { number: "03", industry: "Manufacturing", title: "Factory intelligence", description: "Live visibility across a complex production network.", result: "22% more uptime", challenge: "Production data was trapped in separate lines and legacy systems, leaving teams to react after downtime had already occurred.", solution: "We connected edge signals to a cloud analytics layer that surfaced equipment health, bottlenecks, and maintenance priorities in real time.", implementation: ["Connected priority production assets", "Normalized operational signals", "Built role-based dashboards", "Added predictive maintenance alerts"] },
];
const advantages: { title: string; detail: string; icon: IconType }[] = [
  { title: "Experienced IT Professionals", detail: "Senior operators who understand the business behind the brief.", icon: Gauge }, { title: "Enterprise-Grade Security", detail: "Security is designed in from the first architecture sketch.", icon: LockKeyhole }, { title: "Innovative Technology", detail: "Modern tools applied with discipline, not novelty for novelty's sake.", icon: Sparkles }, { title: "Scalable Solutions", detail: "Systems that keep pace as your ambition and complexity grow.", icon: Layers3 }, { title: "24/7 Support", detail: "A responsive partner watching the signals when your team is offline.", icon: Headset }, { title: "Customer-Focused Approach", detail: "Clear communication, measurable outcomes, no black boxes.", icon: CircleDot },
];
const processSteps = ["Discover", "Analyze", "Design", "Implement", "Secure", "Optimize"];
const processStepIcons: IconType[] = [Search, BarChart3, PenTool, Code2, ShieldCheck, Gauge];
const sectionVariants = { hidden: { opacity: 0, y: 26 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } } };

function SectionIntro({ eyebrow, title, copy, align = "left" }: { eyebrow: string; title: string; copy: string; align?: "left" | "center" }) {
  const slug = eyebrow.toLowerCase().replaceAll(" ", "-");
  return <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} data-testid={`section-intro-${slug}`}><p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-blue-400" data-testid={`section-eyebrow-${slug}`}>{eyebrow}</p><h2 className="font-heading text-[clamp(2.75rem,5.4vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.055em] text-white" data-testid={`section-title-${slug}`}>{title}</h2><p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg" data-testid={`section-copy-${slug}`}>{copy}</p></motion.div>;
}

function AnimatedMetric({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const metricRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const element = metricRef.current;
    if (!element) return;

    let timer: number | undefined;
    let current = 0;
    let hasStarted = false;

    const startCounting = () => {
      if (hasStarted) return;
      hasStarted = true;
      const duration = 2400;
      const interval = Math.max(18, duration / value);
      timer = window.setInterval(() => {
        current += 1;
        setCount(current);
        if (current >= value && timer !== undefined) {
          window.clearInterval(timer);
        }
      }, interval);
    };

    if (typeof IntersectionObserver === "undefined") {
      startCounting();
      return () => { if (timer !== undefined) window.clearInterval(timer); };
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        startCounting();
        observer.disconnect();
      }
    }, { threshold: 0.35 });

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (timer !== undefined) window.clearInterval(timer);
    };
  }, [value]);

  return <span ref={metricRef} aria-label={`${value}${suffix}`}>{count}{suffix}</span>;
}

const heroCapabilities = [
  { label: "Cloud", icon: Cloud, top: "19%", left: "0%", color: "#f59e0b", motion: [0, -10, 0] },
  { label: "Secure", icon: ShieldCheck, top: "18%", left: "82%", color: "#fb923c", motion: [0, 8, 0] },
  { label: "Compute", icon: Server, top: "49%", left: "0%", color: "#fbbf24", motion: [0, 5, 0] },
  { label: "AI Core", icon: BrainCircuit, top: "69%", left: "82%", color: "#fb923c", motion: [0, -8, 0] },
  { label: "Network", icon: Network, top: "43%", left: "83%", color: "#f59e0b", motion: [0, 7, 0] },
  { label: "Data", icon: Database, top: "86%", left: "23%", color: "#fbbf24", motion: [0, -7, 0] },
  { label: "Automation", icon: Workflow, top: "2%", left: "37%", color: "#fb923c", motion: [0, 4, 0] },
  { label: "Defense", icon: LockKeyhole, top: "34%", left: "0%", color: "#fbbf24", motion: [0, -6, 0] },
  { label: "DevOps", icon: Code2, top: "31%", left: "83%", color: "#fb923c", motion: [0, -7, 0] },
  { label: "IoT", icon: RadioTower, top: "87%", left: "64%", color: "#f59e0b", motion: [0, 7, 0] },
  { label: "Edge", icon: Zap, top: "70%", left: "0%", color: "#fb923c", motion: [0, -4, 0] },
] as const;

function NetworkSphere() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  return <motion.div className="sphere-stage relative mx-auto aspect-square w-full max-w-[320px] sm:max-w-[420px] lg:max-w-[490px]" animate={{ y: [0, -8, 0] }} transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }} onPointerMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); setTilt({ x: ((event.clientY - rect.top) / rect.height - 0.5) * -10, y: ((event.clientX - rect.left) / rect.width - 0.5) * 10 }); }} onPointerLeave={() => setTilt({ x: 0, y: 0 })} data-testid="hero-network-sphere">
    <div className="hero-hex-field" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div><motion.div className="sphere-core" animate={{ rotate: 360 }} transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }} style={{ rotateX: tilt.x, rotateY: tilt.y }}>
      <div className="sphere-ring ring-one" /><div className="sphere-ring ring-two" /><div className="sphere-ring ring-three" /><div className="sphere-ring ring-four" />
      <div className="sphere-grid" /><div className="sphere-glow" />
      <div className="sphere-node node-a" /><div className="sphere-node node-b" /><div className="sphere-node node-c" /><div className="sphere-node node-d" />
      {/* Decorative core only — no hexagonal logo mark */}
    </motion.div>
    {heroCapabilities.map(({ label, icon: Icon, top, left, color, motion: floatMotion }, index) => <motion.button type="button" key={label} onClick={() => label === "Secure" && window.dispatchEvent(new CustomEvent("open-security-layer"))} className="sphere-badge" style={{ top, left, "--badge-accent": color } as CSSProperties} animate={{ y: [...floatMotion] }} transition={{ duration: 2.1 + index * 0.16, repeat: Infinity, ease: "easeInOut" }} data-testid={`hero-${label.toLowerCase().replaceAll(" ", "-")}-node`}><Icon size={17} /><span>{label}</span></motion.button>)}
    <span className="sphere-caption" data-testid="hero-sphere-caption">ZYLO CORE / 01 · LIVE SYSTEM</span>
  </motion.div>;
}

function IndustryVisual({ industry, compact = false, testId }: { industry: IndustryDefinition; compact?: boolean; testId: string }) {
  const Icon = industry.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`relative isolate ${compact ? "min-h-[280px]" : "min-h-[430px]"} overflow-hidden rounded-2xl border bg-gradient-to-br from-[#132c47] via-[#0b1b30] to-[#071426] p-5 sm:p-7`}
      style={{ borderColor: `${industry.accent}55` } as CSSProperties}
      data-testid={testId}
    >
      <div className="pointer-events-none absolute inset-0 opacity-35" style={{ backgroundImage: "linear-gradient(rgba(148,190,230,.10) 1px, transparent 1px), linear-gradient(90deg, rgba(148,190,230,.10) 1px, transparent 1px)", backgroundSize: "34px 34px" }} />
      <motion.div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full blur-3xl" style={{ backgroundColor: `${industry.accent}30` }} animate={{ x: [0, -28, 0], y: [0, 26, 0], scale: [0.85, 1.15, 0.85] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-cyan-400/10 blur-3xl" animate={{ x: [0, 24, 0], y: [0, -18, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div><p className="font-mono text-[9px] uppercase tracking-[0.22em] text-cyan-200/80">Industry intelligence / live view</p><h3 className="mt-2 font-heading text-xl font-semibold tracking-tight text-white sm:text-2xl">{industry.title}</h3></div>
        <span className="flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-emerald-200"><i className="size-1.5 animate-pulse rounded-full bg-emerald-300" /> Connected</span>
      </div>
      <div className="relative z-10 flex min-h-[210px] items-center justify-center sm:min-h-[260px]">
        <motion.div aria-hidden="true" className="absolute size-[170px] rounded-full border border-dashed sm:size-[220px]" style={{ borderColor: `${industry.accent}55` }} animate={{ rotate: 360 }} transition={{ duration: 48, repeat: Infinity, ease: "linear" }} />
        <motion.div aria-hidden="true" className="absolute size-[132px] rounded-full border sm:size-[176px]" style={{ borderColor: `${industry.accent}35` }} animate={{ scale: [0.94, 1.08, 0.94], opacity: [0.45, 0.9, 0.45] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="relative z-10 flex size-24 flex-col items-center justify-center rounded-3xl border bg-[#102b48]/90 shadow-[0_0_55px_rgba(59,130,246,0.22)] sm:size-32" style={{ borderColor: `${industry.accent}88`, boxShadow: `0 0 55px ${industry.accent}25` }} animate={{ y: [0, -8, 0], rotateY: [-5, 5, -5] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
          <Icon size={compact ? 32 : 42} strokeWidth={1.25} style={{ color: industry.accent }} />
          <span className="mt-3 max-w-[90%] text-center font-mono text-[8px] uppercase tracking-[0.12em] text-slate-200">{industry.system}</span>
        </motion.div>
        {[0, 1, 2, 3].map((point) => <motion.span key={point} className="absolute size-2 rounded-full" style={{ backgroundColor: industry.accent, left: `${[18, 78, 82, 20][point]}%`, top: `${[28, 24, 76, 78][point]}%`, boxShadow: `0 0 16px ${industry.accent}` }} animate={{ scale: [0.7, 1.5, 0.7], opacity: [0.35, 1, 0.35] }} transition={{ duration: 2.8 + point * 0.45, repeat: Infinity, ease: "easeInOut", delay: point * 0.25 }} />)}
        <motion.div className="absolute left-0 top-1/2 hidden -translate-y-1/2 rounded-xl border border-white/10 bg-[#0a1b2e]/90 p-3 backdrop-blur-md sm:block" animate={{ x: [0, -4, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}><span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-slate-200/90">Core system</span><strong className="mt-1 block text-xs text-white">{industry.system}</strong></motion.div>
        <motion.div className="absolute right-0 top-1/2 hidden -translate-y-1/2 rounded-xl border border-white/10 bg-[#0a1b2e]/90 p-3 backdrop-blur-md sm:block" animate={{ x: [0, 4, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}><span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-slate-200/90">Live signal</span><strong className="mt-1 block text-xs text-white">{industry.signal}</strong></motion.div>
      </div>
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <p className="max-w-sm text-xs leading-5 text-slate-200">{industry.detail}</p>
        <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-cyan-200/80">Zylo Core / sector mesh</span>
      </div>
    </motion.div>
  );
}

function SecurityLayerVisual({ selected, onSelect }: { selected: string; onSelect: (layer: string) => void }) {
  const layers = [
    ["Internet", "External traffic / identity requests", "#60a5fa", "Global traffic enters through controlled gateways and policy checks."],
    ["Firewall", "Perimeter policy / segmentation", "#0878e8", "Blocks unwanted traffic, separates zones, and enforces network policy."],
    ["Threat Detection", "Signals / anomaly analysis", "#f472b6", "Correlates events and flags suspicious behavior before it spreads."],
    ["Zero Trust", "Verify every request", "#a78bfa", "Identity, device posture, and context are evaluated continuously."],
    ["Encryption", "Data in transit / at rest", "#facc15", "Protects sensitive information with strong encryption and key controls."],
    ["Data / AI", "Protected business intelligence", "#34d399", "Turns trusted security and business signals into safe decisions."],
  ] as const;
  const active = layers.find(([name]) => name === selected) ?? layers[1];
  return <div className="security-visual" data-testid="security-layer-visual">
    <div className="security-scanline" />
    <div className="security-ring security-ring-a" /><div className="security-ring security-ring-b" /><div className="security-ring security-ring-c" />
    <div className="security-center"><ShieldCheck size={42} strokeWidth={1.15} /><span>ZERO TRUST</span><small>LIVE DEFENSE MESH</small></div>
    <div className="security-links">{layers.slice(0, -1).map(([name, , color], index) => <span key={name} className={`security-link security-link-${index + 1}`} style={{ "--security-color": color } as CSSProperties} />)}</div>
    {layers.map(([name, sub, color]) => <button key={name} type="button" onClick={() => onSelect(name)} className={`security-node security-node-${name.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")} ${selected === name ? "is-active" : ""}`} style={{ "--security-color": color } as CSSProperties}>
      <span className="security-node-dot" /><strong>{name}</strong><small>{sub}</small>
    </button>)}
    <div className="security-detail" style={{ "--security-color": active[2] } as CSSProperties}>
      <span className="font-mono text-[9px] uppercase tracking-[0.18em]">Selected layer</span>
      <strong>{active[0]}</strong><p>{active[3]}</p>
      <span className="security-pulse"><i /> Protection active</span>
    </div>
  </div>;
}

function AppButton({ children, onClick, variant = "primary", testId }: { children: ReactNode; onClick?: () => void; variant?: "primary" | "outline"; testId: string }) {
  return <Button onClick={onClick} variant={variant === "primary" ? "default" : "outline"} className={variant === "primary" ? "group h-12 rounded-none border border-amber-400/60 bg-gradient-to-r from-amber-400 to-orange-400 px-5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#17110a] shadow-[0_0_28px_rgba(245,158,11,0.16)] hover:from-amber-300 hover:to-orange-300" : "group h-12 rounded-none border-amber-200/25 bg-white/[0.025] px-5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#fff4e5] hover:border-orange-400/70 hover:bg-orange-400/[0.08]"} data-testid={testId}>{children}<ArrowUpRight className="ml-3 size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" /></Button>;
}

function DetailDialog({ open, onClose, eyebrow, title, description, columns, primaryLabel, onPrimary, testId }: { open: boolean; onClose: () => void; eyebrow: string; title: string; description: string; columns: { title: string; items: string[] }[]; primaryLabel: string; onPrimary: () => void; testId: string }) {
  return <Dialog open={open} onOpenChange={(isOpen) => { if (!isOpen) onClose(); }}><DialogContent showCloseButton={false} className="max-h-[88vh] max-w-3xl overflow-y-auto rounded-none border-blue-400/25 bg-[#070b15]/98 p-0 text-slate-100 shadow-[0_0_90px_rgba(8,120,232,0.16)] backdrop-blur-2xl" data-testid={testId}><div className="relative overflow-hidden border-b border-white/10 p-7 sm:p-10"><div className="tech-grid absolute inset-0 opacity-25" /><button onClick={onClose} className="absolute right-5 top-5 z-10 flex size-10 items-center justify-center border border-white/10 bg-black/20 text-slate-200 hover:border-blue-400/50 hover:text-blue-300" aria-label="Close details" data-testid={`${testId}-close-button`}><X size={17} /></button><DialogHeader className="relative pr-12"><p className="font-mono text-[10px] uppercase tracking-[0.24em] text-blue-400" data-testid={`${testId}-eyebrow`}>{eyebrow}</p><DialogTitle className="mt-4 font-heading text-3xl font-medium tracking-[-0.05em] text-white sm:text-5xl" data-testid={`${testId}-title`}>{title}</DialogTitle><DialogDescription className="mt-5 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base" data-testid={`${testId}-description`}>{description}</DialogDescription></DialogHeader></div><div className="grid gap-0 sm:grid-cols-2" data-testid={`${testId}-content`}>{columns.map((column, columnIndex) => <div key={column.title} className={`p-7 sm:p-9 ${columnIndex === 0 ? "border-b border-white/10 sm:border-b-0 sm:border-r" : ""}`} data-testid={`${testId}-column-${columnIndex + 1}`}><h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-200/90" data-testid={`${testId}-column-${columnIndex + 1}-title`}>{column.title}</h4><div className="mt-5 space-y-3">{column.items.map((item, itemIndex) => <div key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-200" data-testid={`${testId}-column-${columnIndex + 1}-item-${itemIndex + 1}`}><span className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-400 shadow-[0_0_8px_#168bff]" />{item}</div>)}</div></div>)}</div><div className="flex flex-col gap-4 border-t border-white/10 bg-white/[0.02] p-7 sm:flex-row sm:items-center sm:justify-between sm:px-9"><p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-300/90" data-testid={`${testId}-footer-note`}>Zylo Core / solution brief</p><Button onClick={onPrimary} className="group h-11 rounded-none bg-blue-400 px-5 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-slate-950 hover:bg-blue-300" data-testid={`${testId}-primary-button`}>{primaryLabel}<ArrowRight size={15} className="ml-3 transition-transform duration-300 group-hover:translate-x-1" /></Button></div></DialogContent></Dialog>;
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceDefinition | null>(null);
  const [selectedTechnology, setSelectedTechnology] = useState<TechnologyDefinition | null>(null);
  const [activeTechnologyPillar, setActiveTechnologyPillar] = useState(0);
  const [selectedProject, setSelectedProject] = useState<CaseStudyDefinition | null>(null);
  const [activeIndustry, setActiveIndustry] = useState(0);
  const [activeAboutSlide, setActiveAboutSlide] = useState(0);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [securityLayer, setSecurityLayer] = useState("Firewall");
  const [form, setForm] = useState<EnquiryCreate>({ full_name: "", company: "", email: "", phone: "", service_required: "", message: "" });
  const [thankYouOpen, setThankYouOpen] = useState(false);

  useEffect(() => {
    const slideTimer = window.setInterval(() => {
      setActiveTechnologyPillar((current) => (current + 1) % 3);
    }, 4800);
    return () => window.clearInterval(slideTimer);
  }, []);
  const aboutSlides = [
    { eyebrow: "01 / Connected infrastructure", title: "Infrastructure that stays ready.", copy: "Resilient networks, compute and systems designed to keep business moving.", icon: Server, accent: "#38bdf8", tags: ["NETWORKS", "DATA CENTRE", "UPTIME"] },
    { eyebrow: "02 / Cybersecurity", title: "Security at every layer.", copy: "Identity, protection and visibility working together to reduce risk.", icon: ShieldCheck, accent: "#60a5fa", tags: ["ZERO TRUST", "DEFENCE", "VISIBILITY"] },
    { eyebrow: "03 / Cloud platforms", title: "Cloud built to scale.", copy: "Secure, flexible platforms that adapt as your operations grow.", icon: Cloud, accent: "#a78bfa", tags: ["CLOUD", "RESILIENCE", "SCALE"] },
    { eyebrow: "04 / AI & automation", title: "Intelligence into action.", copy: "Connect data, automation and AI to make everyday work smarter.", icon: BrainCircuit, accent: "#22d3ee", tags: ["AI", "AUTOMATION", "INSIGHT"] },
  ];
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }); setMobileMenuOpen(false); };
  const startEnquiry = (serviceName: string, projectContext?: string) => { setForm((current) => ({ ...current, service_required: serviceName, message: projectContext ? `I would like to discuss a project similar to ${projectContext}. ` : current.message })); setSelectedService(null); setSelectedTechnology(null); setSelectedProject(null); window.setTimeout(() => scrollTo("contact"), 120); };
  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = "New Website Enquiry - Zylo Core";
    const body = [
      "A new enquiry has been submitted through the Zylo Core website.",
      "",
      `Full Name: ${form.full_name}`,
      `Company: ${form.company}`,
      `Business Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Service Required: ${form.service_required}`,
      "",
      "Project Details:",
      form.message,
    ].join("\n");
    // Open a Gmail compose page directly instead of relying on the visitor's
    // computer to have a default mail application configured for mailto: links.
    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent("hr@zylocoreit.com")}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const composeWindow = window.open(gmailComposeUrl, "_blank");
    // The site cannot verify that the visitor pressed Send in Gmail.
    // Show a clear next-step dialog rather than claiming the enquiry was received.
    if (composeWindow) {
      setThankYouOpen(true);
    } else {
      window.location.assign(gmailComposeUrl);
    }
  };
  useEffect(() => { document.body.style.overflow = mobileMenuOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [mobileMenuOpen]);
  useEffect(() => { const timer = window.setInterval(() => setActiveIndustry((current) => (current + 1) % industries.length), 4300); return () => window.clearInterval(timer); }, []);
  useEffect(() => { const timer = window.setInterval(() => setActiveAboutSlide((current) => (current + 1) % aboutSlides.length), 4600); return () => window.clearInterval(timer); }, []);
  useEffect(() => { const timer = window.setInterval(() => setActiveProjectIndex((current) => (current + 1) % caseStudies.length), 5200); return () => window.clearInterval(timer); }, []);
  useEffect(() => { const handler = () => setSecurityLayer("Firewall"); window.addEventListener("open-security-layer", handler); return () => window.removeEventListener("open-security-layer", handler); }, []);

  return <main className="min-h-screen w-full overflow-x-clip bg-[#071426] bg-[radial-gradient(ellipse_at_top,_#102944_0%,_#071426_48%,_#050d19_100%)] text-slate-100 selection:bg-amber-300 selection:text-slate-950" data-testid="zylo-core-homepage">
    <style>{`
      @keyframes zyloAuroraDrift {
        0%, 100% { background-position: 0% 50%; transform: translate3d(0, 0, 0) scale(1); }
        50% { background-position: 100% 50%; transform: translate3d(0, -8px, 0) scale(1.035); }
      }
      @keyframes zyloSoftFloat {
        0%, 100% { translate: 0 0; }
        50% { translate: 0 -4px; }
      }
      .zylo-section-motion { isolation: isolate; scroll-margin-top: 86px; }
      .zylo-section-motion::before {
        content: ""; position: absolute; inset: 0; z-index: 0; pointer-events: none;
        opacity: .38; background-image:
          radial-gradient(ellipse at 18% 24%, rgba(14,165,233,.13), transparent 34%),
          radial-gradient(ellipse at 82% 72%, rgba(99,102,241,.12), transparent 36%),
          linear-gradient(115deg, transparent 25%, rgba(103,232,249,.035) 50%, transparent 72%);
        background-size: 180% 180%, 180% 180%, 220% 100%;
        animation: zyloAuroraDrift 18s ease-in-out infinite;
      }
      .zylo-section-motion > * { position: relative; }
      .zylo-section-motion > .absolute { position: absolute; }
      [data-testid="contact-support-email"], [data-testid="contact-hr-email"], [data-testid="contact-phone"] {
        animation: zyloSoftFloat 7s ease-in-out infinite;
      }
      [data-testid="contact-hr-email"] { animation-delay: -2.3s; }
      [data-testid="contact-phone"] { animation-delay: -4.6s; }
      html { scroll-behavior: smooth; }
      body { min-width: 320px; overflow-x: hidden; }
      img, svg, video { max-width: 100%; }
      button, a, input, select, textarea { -webkit-tap-highlight-color: transparent; }
      select option { color: #f8fafc; background: #0b1a2d; }
      input, select, textarea { font-size: 16px; }
      [data-testid="contact-submit-button"] { min-height: 48px; }
      @media (max-width: 1023px) {
        [data-testid="desktop-navigation"] { display: none; }
        [data-testid="site-header"] { background: linear-gradient(105deg, rgba(91,55,14,.98), rgba(119,67,13,.98), rgba(146,75,13,.98)); }
      }
      @media (max-width: 767px) {
        .zylo-section-motion { scroll-margin-top: 78px; }
        .zylo-section-motion::before { opacity: .22; animation-duration: 24s; }
        [data-testid="hero-section"] { min-height: 0; padding-top: 6.5rem; }
        [data-testid="hero-section"] > div:nth-of-type(2) { gap: 2.25rem; }
        [data-testid="hero-copy"] { padding-top: .75rem; }
        [data-testid="hero-headline"] { font-size: clamp(2.65rem, 12vw, 4.5rem); line-height: .98; }
        [data-testid="hero-subheading"] { line-height: 1.75; }
        [data-testid="hero-actions"] { display: grid; grid-template-columns: minmax(0, 1fr); }
        [data-testid="hero-actions"] button { width: 100%; justify-content: center; }
        [data-testid="hero-trust-strip"] { gap: 1rem 1.25rem; }
        [data-testid="hero-visual"] { max-width: min(100%, 390px); }
        .sphere-stage { max-width: min(100%, 340px); }
        .sphere-badge { transform: scale(.86); transform-origin: center; }
        [data-testid="contact-location-grid"] { grid-template-columns: minmax(0, 1fr); }
        [data-testid="contact-uae-address"], [data-testid="contact-india-address"] { min-width: 0; }
        [data-testid="contact-uae-address"] p, [data-testid="contact-india-address"] p { overflow-wrap: anywhere; }
        [data-testid="about-stat-grid"] { gap: 1rem; }
        [data-testid="about-stat-grid"] .about-stat-number {
          font-size: clamp(2.65rem, 10vw, 3.35rem) !important;
          line-height: 1 !important;
          font-weight: 900 !important;
          letter-spacing: -0.055em !important;
          color: #ffffff !important;
          text-shadow: 0 2px 18px rgba(255,255,255,.18);
        }
        [data-testid="about-stat-grid"] .about-stat-label {
          font-size: clamp(.78rem, 2.8vw, .92rem);
          line-height: 1.35;
          font-weight: 600;
          color: #f1f5f9;
        }
        [data-testid="contact-form"] { padding: 1.15rem; border-radius: 1.25rem; }
        [data-testid="contact-details"] { margin-top: 1.5rem; }
        [data-testid="footer-grid"] { grid-template-columns: minmax(0, 1fr); }
        [data-testid="footer-bottom"] { align-items: flex-start; overflow-wrap: anywhere; }
        [data-testid="site-footer"] img { width: 100%; height: 100%; }
        [data-testid="footer-logo-plate"] { width: 190px; height: 80px; }
        [data-testid="header-logo-plate"] { width: 150px; height: 60px; }
        .zylo-section-motion { padding-top: 4.25rem; padding-bottom: 4.25rem; }
        [data-testid="services-grid"] { grid-template-columns: minmax(0, 1fr); }
        [data-testid="service-card-01"], [data-testid^="service-card-"] { min-height: 0; padding: 1.35rem; }
      }
      @media (max-width: 420px) {
        [data-testid="site-header"] > div { padding-left: .85rem; padding-right: .85rem; }
        [data-testid="header-logo-plate"] { width: 138px; height: 56px; padding: 4px 8px; }
        [data-testid="brand-logo-button"] { width: 138px; }
        [data-testid="brand-logo-button"] img { width: 100%; height: 100%; }
        [data-testid="mobile-menu-toggle"] { width: 42px; height: 42px; }
        [data-testid="hero-headline"] { font-size: clamp(2.45rem, 11.5vw, 3.4rem); }
        [data-testid="about-stat-grid"] { gap: .75rem; }
        [data-testid="about-stat-grid"] > div { padding: .8rem; min-width: 0; }
        [data-testid="about-stat-grid"] .about-stat-number { font-size: clamp(2.45rem, 11vw, 3rem) !important; line-height: 1 !important; }
        [data-testid="about-stat-grid"] .about-stat-label { font-size: .78rem; line-height: 1.3; }
        [data-testid="site-footer"] { text-align: left; }
        [data-testid="footer-grid"] { gap: .85rem; }
        [data-testid="footer-grid"] > div { padding: 1.15rem; }
        [data-testid="footer-grid"] p, [data-testid="footer-grid"] a, [data-testid="footer-grid"] button { overflow-wrap: anywhere; }
        [data-testid="footer-bottom"] { padding: 1rem; font-size: 9px; }
        [data-testid="contact-form"] { padding: 1rem; }
        [data-testid="contact-submit-button"] { width: 100%; justify-content: center; }
      }
      @media (prefers-reduced-motion: reduce) {
        .zylo-section-motion::before, [data-testid="contact-support-email"], [data-testid="contact-hr-email"], [data-testid="contact-phone"] { animation: none !important; }
      }
    `}</style>
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cyan-300/20 bg-gradient-to-r from-[#071426]/[0.99] via-[#0b1b30]/[0.99] to-[#102b48]/[0.99] shadow-[0_8px_32px_rgba(0,0,0,0.34)] backdrop-blur-2xl" data-testid="site-header"><div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-5 sm:px-6 md:px-12"><button className="group flex h-full w-[172px] shrink-0 items-center justify-start" onClick={() => scrollTo("home")} data-testid="brand-logo-button" aria-label="Zylo Core home"><span id="header-logo-plate" data-testid="header-logo-plate" className="flex h-[68px] w-[168px] items-center justify-center rounded-xl border border-white/70 bg-[#f4f8ff] px-2.5 py-1.5 shadow-[0_4px_18px_rgba(0,0,0,0.18)]"><img src="/zylo-core-logo.png" alt="Zylo Core Information Technology" className="block h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-[1.02]" /></span></button><nav className="hidden items-center gap-5 xl:flex" aria-label="Primary navigation" data-testid="desktop-navigation">{navItems.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)} className="font-mono text-[10px] uppercase tracking-[0.15em] text-amber-50/90 hover:text-amber-300" data-testid={`nav-link-${id}`}>{label}</button>)}</nav><div className="flex items-center gap-3"><button className="hidden border border-amber-200/70 bg-gradient-to-r from-amber-300 to-orange-400 px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#241507] shadow-[0_0_22px_rgba(245,158,11,0.18)] hover:from-amber-200 hover:to-orange-300 sm:block" onClick={() => scrollTo("contact")} data-testid="header-get-started-button">Get Started</button><button className="flex size-11 items-center justify-center border border-amber-200/25 text-amber-50 xl:hidden" onClick={() => setMobileMenuOpen((open) => !open)} aria-label="Toggle menu" aria-expanded={mobileMenuOpen} aria-controls="mobile-menu-panel" data-testid="mobile-menu-toggle">{mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}</button></div></div><AnimatePresence>{mobileMenuOpen && <motion.div id="mobile-menu-panel" initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.24, ease: "easeOut" }} className="fixed inset-x-0 bottom-0 top-[76px] overflow-y-auto border-t border-amber-300/20 bg-[#70450f]/[0.99] px-5 py-6 shadow-2xl backdrop-blur-2xl xl:hidden" data-testid="mobile-navigation"><nav className="mx-auto flex max-w-xl flex-col" aria-label="Mobile navigation">{navItems.map(([label, id], index) => <motion.button key={id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.025 }} onClick={() => scrollTo(id)} className="flex min-h-14 w-full items-center justify-between border-b border-white/[0.08] py-4 text-left font-heading text-xl font-semibold text-amber-50" data-testid={`mobile-nav-link-${id}`}><span>{label}</span><ArrowUpRight size={17} className="text-amber-300" /></motion.button>)}<button onClick={() => scrollTo("contact")} className="mt-7 min-h-14 bg-gradient-to-r from-amber-300 to-orange-400 px-5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#241507]" data-testid="mobile-navigation-cta">Start a Project</button></nav></motion.div>}</AnimatePresence></header>

    <section id="home" className="relative min-h-[780px] overflow-hidden border-b border-white/[0.06] pt-28 sm:pt-32 lg:min-h-[860px] zylo-section-motion" data-testid="hero-section"><div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_36%,rgba(8,145,178,0.16),transparent_30%),radial-gradient(circle_at_20%_12%,rgba(59,130,246,0.10),transparent_26%)]" /><div className="tech-grid absolute inset-0 opacity-40" /><div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 sm:px-6 md:px-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 lg:pb-28"><motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-10 pt-8" data-testid="hero-copy"><p className="mb-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-amber-400" data-testid="hero-eyebrow"><span className="h-px w-8 sm:w-10 bg-amber-400" />Enterprise technology / ZYLOCORE</p><h1 className="max-w-4xl text-pretty font-heading text-[clamp(3rem,6vw,7.1rem)] font-bold leading-[0.91] tracking-[-0.075em] text-white" data-testid="hero-headline">Transforming<br /><span className="text-gradient">Technology.</span><br />Powering the Future.</h1><p className="mt-7 max-w-xl text-base leading-8 text-slate-200 sm:mt-8 sm:text-lg" data-testid="hero-subheading">We deliver intelligent IT solutions, cybersecurity, cloud infrastructure, AI, and digital transformation services that help businesses grow faster and operate smarter.</p><div className="mt-9 flex flex-wrap gap-3 sm:mt-10" data-testid="hero-actions"><AppButton onClick={() => scrollTo("services")} testId="hero-explore-services-button">Explore Our Services</AppButton><AppButton onClick={() => scrollTo("contact")} variant="outline" testId="hero-talk-expert-button">Talk to an Expert</AppButton></div><div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-5 sm:mt-16" data-testid="hero-trust-strip"><div data-testid="hero-trust-enterprise"><span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-200/90">Built for</span><span className="mt-1 block text-sm text-slate-200">Enterprise scale</span></div><div data-testid="hero-trust-uptime"><span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-200/90">Signal</span><span className="mt-1 flex items-center gap-2 text-sm text-slate-200"><span className="size-1.5 rounded-full bg-blue-400 shadow-[0_0_10px_#168bff]" />Systems online</span></div><div data-testid="hero-trust-location"><span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-200/90">Approach</span><span className="mt-1 block text-sm text-slate-200">Built around your business</span></div></div></motion.div><motion.div initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.15 }} className="relative mx-auto flex w-full max-w-[520px] items-center justify-center lg:ml-auto lg:mr-0 lg:translate-x-2" data-testid="hero-visual"><NetworkSphere /></motion.div></div><div className="absolute bottom-0 left-6 hidden items-center gap-3 font-mono text-[9px] uppercase tracking-[0.28em] text-slate-300/90 lg:flex" data-testid="hero-scroll-hint"><ArrowDownRight size={14} className="text-blue-400" /> Scroll to explore</div></section>

    <section id="about" className="about-section relative border-b border-white/[0.06] py-24 sm:py-32 zylo-section-motion" data-testid="about-section"><div className="mx-auto max-w-7xl px-6 md:px-12"><SectionIntro eyebrow="01 / About" title="Technology Built Around Your Business" copy="Zylo Core helps organizations modernize their IT infrastructure, improve cybersecurity, adopt cloud technologies, automate operations, and use AI to create measurable business value." /><div className="mt-16 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]" data-testid="about-content-grid"><div className="relative min-h-[430px] overflow-hidden border border-white/10 bg-gradient-to-br from-[#10243a] via-[#0b1b2e] to-[#081526] p-6 sm:p-10" data-testid="about-architecture-card"><div className="tech-grid absolute inset-0 opacity-30" /><div className="relative flex h-full flex-col justify-between"><div className="flex items-center justify-between"><span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-200/90">Architecture / 00—06</span><span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400"><span className="size-1.5 rounded-full bg-amber-400" />Live system</span></div><div className="relative mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center py-8" data-testid="about-architecture-diagram">
  <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
    <motion.div className="absolute h-[230px] w-[230px] rounded-full border border-cyan-300/20 sm:h-[290px] sm:w-[290px]" animate={{ rotate: 360 }} transition={{ duration: 34, repeat: Infinity, ease: "linear" }} />
    <motion.div className="absolute h-[185px] w-[185px] rounded-full border border-dashed border-blue-300/25 sm:h-[235px] sm:w-[235px]" animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} />
    <motion.span className="absolute h-3 w-3 rounded-full bg-cyan-200 shadow-[0_0_24px_rgba(103,232,249,0.95)]" animate={{ x: [0, 118, 0, -118, 0], y: [-100, 0, 100, 0, -100] }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }} />
    <motion.span className="absolute h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_20px_rgba(196,181,253,0.95)]" animate={{ x: [0, -95, 0, 95, 0], y: [90, 0, -90, 0, 90] }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} />
  </div>
  <div className="relative z-10 mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#071629]/75 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:p-8">
    <AnimatePresence mode="wait">
      {(() => { const slide = aboutSlides[activeAboutSlide]; const SlideIcon = slide.icon; return <motion.div key={slide.eyebrow} initial={{ opacity: 0, x: 36, filter: "blur(8px)" }} animate={{ opacity: 1, x: 0, filter: "blur(0px)" }} exit={{ opacity: 0, x: -28, filter: "blur(6px)" }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} className="relative min-h-[220px]">
        <div className="flex items-center justify-between gap-3"><span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-200">{slide.eyebrow}</span><span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-emerald-300"><span className="size-1.5 animate-pulse rounded-full bg-emerald-300" /> Live</span></div>
        <div className="mt-8 flex items-center gap-5"><motion.div className="flex size-20 shrink-0 items-center justify-center rounded-2xl border bg-white/[0.035]" style={{ borderColor: `${slide.accent}70`, boxShadow: `0 0 38px ${slide.accent}20` }} animate={{ y: [0, -7, 0], rotate: [0, 3, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}><SlideIcon size={38} style={{ color: slide.accent }} strokeWidth={1.4} /></motion.div><div><h3 className="font-heading text-2xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-3xl">{slide.title}</h3><p className="mt-3 max-w-sm text-sm leading-6 text-slate-200">{slide.copy}</p></div></div>
        <div className="mt-8 flex flex-wrap gap-2">{slide.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 font-mono text-[8px] tracking-[0.16em] text-slate-200">{tag}</span>)}</div>
      </motion.div>; })()}
    </AnimatePresence>
    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4"><div className="flex gap-2">{aboutSlides.map((slide, index) => <button key={slide.eyebrow} type="button" onClick={() => setActiveAboutSlide(index)} aria-label={`Show ${slide.eyebrow}`} aria-pressed={activeAboutSlide === index} className={`h-1.5 rounded-full transition-all duration-500 ${activeAboutSlide === index ? "w-10 bg-cyan-300" : "w-4 bg-white/20 hover:bg-white/45"}`} />)}</div><span className="font-mono text-[9px] tracking-[0.18em] text-slate-200/90">0{activeAboutSlide + 1} / 0{aboutSlides.length}</span></div>
  </div>
</div><div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-200/90"><span>Connected by design</span><span className="text-amber-400">ZYLO / CORE</span></div></div></div><div className="grid grid-cols-2 gap-5 sm:gap-6" data-testid="about-stat-grid">{[{ target: 10, suffix: "+", label: "Years Experience" }, { target: 100, suffix: "+", label: "Projects Delivered" }, { target: 50, suffix: "+", label: "Enterprise Clients" }, { target: 24, suffix: "/7", label: "IT Support" }].map(({ target, suffix, label }, index) => <motion.div key={label} whileHover={{ y: -7, scale: 1.035 }} transition={{ duration: .25 }} className="about-stat-card group relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden p-5 text-center text-white transition-all duration-300" data-testid={`about-stat-${index + 1}`}><span className="relative z-10 mb-4 font-mono text-[9px] uppercase tracking-[0.2em] text-amber-400/75">0{index + 1} / metric</span><strong className="about-stat-number relative z-10 mb-1 block font-sans font-black tracking-tight text-white"><AnimatedMetric value={target} suffix={suffix} /></strong><span className="about-stat-label relative z-10 mt-2 text-slate-100">{label}</span><span className="metric-orbit metric-orbit-a" aria-hidden="true" /><span className="metric-orbit metric-orbit-b" aria-hidden="true" /><span className="metric-spark" aria-hidden="true" /></motion.div>)}</div></div></div></section>

    <section id="services" className="relative border-b border-white/[0.06] py-24 sm:py-32 zylo-section-motion" data-testid="services-section"><div className="mx-auto max-w-7xl px-6 md:px-12"><div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><SectionIntro eyebrow="02 / Capabilities" title="Systems that move with ambition." copy="From the physical layer to intelligent operations, we build the dependable technology layer your next chapter needs." /><div className="max-w-xs border-l border-amber-400/40 pl-5 font-mono text-[10px] uppercase leading-6 tracking-[0.18em] text-slate-200/90" data-testid="services-aside-note">Select any service to see the approach, deliverables, and business outcomes.</div></div><div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3" data-testid="services-grid">{services.map((service) => { const Icon = service.icon; return <motion.button type="button" onClick={() => setSelectedService(service)} key={service.number} whileHover={{ y: -8, rotateX: 2, rotateY: -2 }} transition={{ duration: 0.25 }} className="group relative min-h-[360px] overflow-hidden border border-white/10 bg-white/[0.025] p-7 text-left [transform-style:preserve-3d] hover:border-amber-400/60 hover:bg-amber-400/[0.045]" data-testid={`service-card-${service.number}`}><div className={`absolute right-0 top-0 size-36 rounded-full blur-3xl ${service.accent === "cyan" ? "bg-blue-400/10" : service.accent === "blue" ? "bg-blue-500/10" : "bg-violet-500/10"}`} /><div className="relative flex items-start justify-between"><span className="font-mono text-xs text-slate-200/90">{service.number}</span><Icon size={28} strokeWidth={1.4} className="text-amber-400 drop-shadow-[0_0_12px_rgba(245,158,11,0.35)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:text-orange-300" /></div><div className="relative mt-20"><h3 className="font-heading text-2xl font-medium tracking-[-0.04em] text-white" data-testid={`service-title-${service.number}`}>{service.title}</h3><p className="mt-3 text-sm leading-7 text-slate-200" data-testid={`service-description-${service.number}`}>{service.description}</p></div><div className="relative mt-6 grid grid-cols-2 gap-y-2 border-t border-white/10 pt-4">{service.items.map((item) => <span key={item} className="flex items-center gap-2 text-xs text-slate-200/90" data-testid={`service-feature-${service.number}-${item.toLowerCase().replaceAll(" ", "-")}`}><Check size={12} className="text-amber-400" />{item}</span>)}</div><span className="absolute bottom-7 right-7 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-slate-300/90 group-hover:text-amber-300" data-testid={`service-open-label-${service.number}`}>View details <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" /></span></motion.button> })}</div></div></section>

    <section id="solutions" className="relative border-b border-white/[0.06] py-24 sm:py-32 zylo-section-motion" data-testid="solutions-section"><div className="mx-auto max-w-7xl px-6 md:px-12"><SectionIntro eyebrow="03 / Solutions" title="The invisible layer behind visible progress." copy="Secure the edge, unlock intelligence, and make every part of your digital estate work in concert." /><div className="mt-16 space-y-5"><motion.article initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="relative min-h-[470px] overflow-hidden border border-white/10 bg-[#070b14]" data-testid="cybersecurity-section"><img src="https://images.unsplash.com/photo-1728739529355-31dcaefd82b7?crop=entropy&cs=srgb&fm=jpg&q=80&w=1600" alt="Abstract glowing cybersecurity shield" className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-screen" data-testid="cybersecurity-background-image" /><div className="absolute inset-0 bg-[linear-gradient(90deg,#071426_0%,rgba(7,20,38,0.88)_40%,rgba(7,20,38,0.25)_100%)]" /><motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[-20%] w-[18%] bg-gradient-to-r from-transparent via-blue-300/10 to-transparent blur-xl" animate={{ x: [0, 950] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} /><div className="relative flex min-h-[470px] flex-col justify-between p-7 sm:p-12"><div className="flex items-center justify-between"><span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-400">Secure layer / 03</span><ShieldCheck size={24} className="text-blue-400" /></div><div className="max-w-xl"><h3 className="font-heading text-4xl font-medium tracking-[-0.06em] text-white sm:text-6xl" data-testid="cybersecurity-headline">Secure Your<br /><span className="text-gradient">Digital World.</span></h3><p className="mt-6 max-w-md text-sm leading-7 text-slate-200" data-testid="cybersecurity-copy">Turn exposure into confidence with a security posture that anticipates threats, protects endpoints, and keeps your business moving.</p><div className="mt-8 max-w-2xl"><SecurityLayerVisual selected={securityLayer} onSelect={setSecurityLayer} /></div><div className="mt-5 flex max-w-2xl flex-wrap gap-2">{["Firewall", "Threat Detection", "Zero Trust", "Encryption", "Data / AI"].map((item) => <button type="button" key={item} onClick={() => setSecurityLayer(item)} className={`security-chip ${securityLayer === item ? "is-active" : ""}`}>{item}</button>)}</div><div className="mt-8"><AppButton onClick={() => scrollTo("contact")} testId="protect-business-button">Protect Your Business</AppButton></div></div><div className="absolute bottom-10 right-12 hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-200/90 lg:flex" data-testid="security-status"><span className="size-2 rounded-full bg-blue-400 shadow-[0_0_12px_#168bff]" /> Threat surface monitored</div></div></motion.article><div className="grid gap-5 lg:grid-cols-2"><motion.article initial={{ opacity: 0, x: 25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="group relative min-h-[440px] overflow-hidden border border-white/10 bg-[#07101a] p-7 sm:p-10 transition-[border-color,box-shadow] duration-300 hover:border-blue-400/50 hover:shadow-[0_18px_60px_rgba(8,120,232,0.12)]" data-testid="ai-automation-section"><img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85" alt="Close-up of a real circuit board and computing hardware" className="absolute inset-0 h-full w-full object-cover object-center opacity-65 transition-transform duration-700 group-hover:scale-[1.03]" data-testid="ai-background-image" /><div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(3,8,18,0.98)_0%,rgba(3,8,18,0.76)_42%,rgba(3,8,18,0.12)_100%)]" /><motion.div aria-hidden="true" className="pointer-events-none absolute -right-10 top-8 size-52 rounded-full border border-cyan-200/20" animate={{ scale: [0.8, 1.15, 0.8], opacity: [0.2, 0.7, 0.2] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} /><div className="relative flex h-full flex-col justify-between"><div className="flex items-center justify-between"><span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ffb36b]">Intelligence / 04</span><BrainCircuit size={24} className="text-[#ffb36b]" /></div><div><h3 className="max-w-md font-heading text-3xl font-medium tracking-[-0.05em] text-white sm:text-5xl" data-testid="ai-headline">Intelligence that moves your business forward.</h3><div className="mt-7 flex flex-wrap gap-2">{["AI Automation", "Machine Learning", "Generative AI", "Predictive Analytics", "Intelligent Workflows"].map((item) => <span key={item} className="rounded-full border border-white/15 bg-black/20 px-3 py-2 text-xs text-slate-200" data-testid={`ai-feature-${item.toLowerCase().replaceAll(" ", "-")}`}>{item}</span>)}</div></div></div></motion.article><motion.article initial={{ opacity: 0, x: 25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="group relative min-h-[440px] overflow-hidden border border-white/10 bg-[#07101a] p-7 sm:p-10 transition-[border-color,box-shadow] duration-300 hover:border-blue-400/50 hover:shadow-[0_18px_60px_rgba(8,120,232,0.12)]" data-testid="cloud-section"><img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=85" alt="Real enterprise data centre server racks with blue status lights" className="absolute inset-0 h-full w-full object-cover object-center opacity-70 transition-transform duration-700 group-hover:scale-[1.03]" data-testid="cloud-background-image" /><div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(3,8,18,0.98)_0%,rgba(3,8,18,0.72)_44%,rgba(3,8,18,0.12)_100%)]" /><div className="relative flex h-full flex-col justify-between"><div className="flex items-center justify-between"><span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ffb36b]">Cloud fabric / 05</span><Cloud size={24} className="text-[#ffb36b]" /></div><div><h3 className="max-w-md font-heading text-3xl font-medium tracking-[-0.05em] text-white sm:text-5xl" data-testid="cloud-headline">Build faster.<br /><span className="text-violet-300">Scale smarter.</span></h3><div className="mt-7 flex flex-wrap items-center gap-2" data-testid="cloud-flow"><span className="rounded border border-violet-300/30 px-3 py-2 text-xs text-slate-200">Cloud</span><ChevronRight size={13} className="text-violet-300" /><span className="rounded border border-violet-300/30 px-3 py-2 text-xs text-slate-200">Servers</span><ChevronRight size={13} className="text-violet-300" /><span className="rounded border border-violet-300/30 px-3 py-2 text-xs text-slate-200">Apps</span><ChevronRight size={13} className="text-violet-300" /><span className="rounded border border-violet-300/30 px-3 py-2 text-xs text-slate-200">Users</span></div></div></div></motion.article></div></div></div></section>

    <section id="industries" className="relative isolate overflow-hidden border-b border-white/[0.06] py-20 sm:py-28 lg:py-36 zylo-section-motion" data-testid="industries-section">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_40%,rgba(22,139,255,0.16),transparent_34%),radial-gradient(circle_at_18%_78%,rgba(34,211,238,0.08),transparent_30%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "linear-gradient(rgba(96,165,250,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.18) 1px, transparent 1px)", backgroundSize: "48px 48px", maskImage: "radial-gradient(ellipse at center, black 10%, transparent 78%)" }} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 md:px-12">
        <SectionIntro eyebrow="04 / Industries" title="Built for the pressure points that matter." copy="Context changes everything. We bring the same technical depth to the specific constraints of your industry." />
        <div className="relative mt-14 overflow-hidden rounded-[2rem] border border-blue-300/20 bg-[#071629]/85 p-5 shadow-[0_28px_100px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:p-8 lg:p-10" data-testid="industry-ai-showcase">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 size-[28rem] rounded-full bg-blue-500/10 blur-[90px]" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div className="relative z-10">
              <div className="mb-7 flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-300/10 text-cyan-200"><BrainCircuit size={18} /></span><span className="font-mono text-[9px] uppercase tracking-[0.24em] text-cyan-200">AI industry intelligence</span><span className="ml-auto flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-emerald-300"><span className="size-1.5 animate-pulse rounded-full bg-emerald-300"/>Live scan</span></div>
              <AnimatePresence mode="wait">
                {(() => { const industry = industries[activeIndustry]; const Icon = industry.icon; return <motion.div key={industry.title} initial={{ opacity: 0, y: 24, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -18, filter: "blur(5px)" }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                  <p className="font-mono text-[10px] tracking-[0.22em] text-blue-300">SECTOR / 0{activeIndustry + 1} — 0{industries.length}</p>
                  <h3 className="mt-4 font-heading text-4xl font-semibold leading-[0.98] tracking-[-0.06em] text-white sm:text-6xl">{industry.title}</h3>
                  <p className="mt-5 max-w-lg text-base leading-8 text-slate-200">{industry.detail}</p>
                  <div className="mt-8 grid max-w-lg gap-3 sm:grid-cols-2">
                    <div className="border border-white/10 bg-white/[0.035] p-4"><span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-200/90">Connected system</span><p className="mt-2 text-sm font-medium text-white">{industry.system}</p></div>
                    <div className="border border-white/10 bg-white/[0.035] p-4"><span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-200/90">Intelligence signal</span><p className="mt-2 text-sm font-medium text-cyan-200">{industry.signal}</p></div>
                  </div>
                  <div className="mt-8 flex items-center gap-3"><span className="flex size-12 items-center justify-center rounded-2xl border bg-white/[0.04]" style={{ borderColor: `${industry.accent}70`, color: industry.accent }}><Icon size={24}/></span><span className="font-mono text-[9px] uppercase leading-5 tracking-[0.18em] text-slate-200/90">Adaptive architecture<br/><strong className="text-slate-200">Designed around your sector</strong></span></div>
                </motion.div>; })()}
              </AnimatePresence>
            </div>
            <div className="relative flex min-h-[330px] items-center justify-center sm:min-h-[420px]" data-testid="industry-ai-visual">
              <motion.div aria-hidden="true" className="absolute size-[260px] rounded-full border border-cyan-200/20 sm:size-[350px]" animate={{ rotate: 360 }} transition={{ duration: 42, repeat: Infinity, ease: "linear" }}><span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_22px_rgba(103,232,249,0.95)]"/><span className="absolute bottom-[12%] right-[8%] size-2 rounded-full bg-blue-300 shadow-[0_0_18px_rgba(96,165,250,0.9)]"/></motion.div>
              <motion.div aria-hidden="true" className="absolute size-[205px] rounded-full border border-dashed border-blue-300/25 sm:size-[285px]" animate={{ rotate: -360 }} transition={{ duration: 31, repeat: Infinity, ease: "linear" }} />
              <motion.div aria-hidden="true" className="absolute size-[145px] rounded-full border border-violet-300/20 sm:size-[205px]" animate={{ rotate: 360, scale: [0.96, 1.04, 0.96] }} transition={{ rotate: { duration: 24, repeat: Infinity, ease: "linear" }, scale: { duration: 6, repeat: Infinity, ease: "easeInOut" } }} />
              <div className="absolute inset-0 opacity-70" aria-hidden="true"><svg viewBox="0 0 500 360" className="h-full w-full"><path d="M250 180 L90 70 M250 180 L410 70 M250 180 L70 270 M250 180 L430 270 M250 180 L250 28 M250 180 L250 332" stroke="rgba(96,165,250,.25)" strokeWidth="1" strokeDasharray="4 7" fill="none"/><path d="M90 70 L410 70 L430 270 L70 270 Z" stroke="rgba(34,211,238,.13)" strokeWidth="1" fill="none"/></svg></div>
              {[[18,20],[82,20],[14,76],[86,76],[50,7],[50,92]].map(([x,y], index) => <motion.span key={`industry-node-${index}`} className="absolute size-3 rounded-full border border-cyan-100/60 bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,.85)]" style={{ left: `${x}%`, top: `${y}%` }} animate={{ scale: [0.65, 1.35, 0.65], opacity: [0.35, 1, 0.35] }} transition={{ duration: 2.8 + index * 0.35, delay: index * 0.2, repeat: Infinity, ease: "easeInOut" }} />)}
              <AnimatePresence mode="wait">{(() => { const industry = industries[activeIndustry]; const Icon = industry.icon; return <motion.div key={industry.title} initial={{ opacity: 0, scale: 0.72, rotate: -12, filter: "blur(8px)" }} animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 0.82, rotate: 12, filter: "blur(5px)" }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} className="relative z-10 flex size-32 flex-col items-center justify-center rounded-[2rem] border bg-[#0b2540]/95 text-center shadow-[0_0_90px_rgba(34,211,238,.18)] sm:size-40" style={{ borderColor: `${industry.accent}80` }}><Icon size={42} style={{ color: industry.accent }} strokeWidth={1.35}/><span className="mt-4 max-w-[110px] font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-white">{industry.title}</span></motion.div>; })()}</AnimatePresence>
              <motion.div className="absolute bottom-4 left-1/2 h-1 w-3/4 -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent blur-[2px]" animate={{ opacity: [0.2, 0.8, 0.2], scaleX: [0.72, 1, 0.72] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}/>
            </div>
          </div>
          <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5"><div className="flex flex-wrap gap-2">{industries.map((industry, index) => <button key={industry.title} type="button" onClick={() => setActiveIndustry(index)} aria-pressed={activeIndustry === index} className={`rounded-full border px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] transition-all duration-300 ${activeIndustry === index ? "border-cyan-300/60 bg-cyan-300/10 text-cyan-100 shadow-[0_0_20px_rgba(34,211,238,.12)]" : "border-white/10 text-slate-200/90 hover:border-white/30 hover:text-slate-200"}`}>{industry.title}</button>)}</div><span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-200/90">Auto intelligence cycle · 0{activeIndustry + 1} / 0{industries.length}</span></div>
        </div>
      </div>
    </section>

    <section id="technologies" className="relative overflow-hidden border-b border-white/[0.06] py-24 sm:py-32 zylo-section-motion" data-testid="technologies-section"><div className="mx-auto max-w-7xl px-6 md:px-12"><div className="flex flex-col justify-between gap-7 md:flex-row md:items-end"><SectionIntro eyebrow="05 / Technology stack" title="A connected ecosystem, not a vendor list." copy="We select the right primitives for your problem, then connect them into an operating system for growth. Select a category to explore its tools and use cases." /><span className="hidden font-mono text-[10px] uppercase tracking-[0.25em] text-slate-300/90 md:block" data-testid="technology-system-label">Stack / 2026</span></div><div className="mt-16 overflow-hidden border-y border-white/10 py-3" data-testid="technology-marquee"><motion.div className="flex min-w-max gap-3" animate={{ x: [0, -760] }} transition={{ duration: 21, repeat: Infinity, ease: "linear" }}>{[...technologyGroups, ...technologyGroups].map((group, index) => <button type="button" onClick={() => setSelectedTechnology(group)} key={`${group.label}-${index}`} className="flex items-center gap-3 border border-white/10 bg-white/[0.025] px-4 py-3 text-left hover:border-blue-400/50 hover:bg-blue-400/[0.06]" data-testid={`technology-group-${index + 1}`}><span className="font-mono text-[10px] uppercase tracking-[0.16em] text-blue-400">{group.label}</span><span className="h-3 w-px bg-white/15" />{group.technologies.map((technology) => <span key={technology} className="text-xs text-slate-200">{technology}</span>)}<ArrowUpRight size={13} className="ml-2 text-slate-300/90" /></button>)}</motion.div></div>
      <div className="relative mt-8 overflow-hidden rounded-[2rem] border border-blue-300/15 bg-gradient-to-br from-[#102b49] via-[#0b1e34] to-[#091629] px-4 py-10 sm:px-8" data-testid="technology-orbit-stage">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.18),transparent_42%),linear-gradient(135deg,rgba(255,255,255,0.035),transparent_55%)]" />
        <div className="relative mx-auto flex min-h-[420px] max-w-[560px] items-center justify-center">
          <motion.div aria-hidden="true" className="absolute h-[230px] w-[230px] rounded-full border border-blue-300/20 sm:h-[290px] sm:w-[290px]" animate={{ rotate: 360 }} transition={{ duration: 27, repeat: Infinity, ease: "linear" }} />
          <motion.div aria-hidden="true" className="absolute h-[285px] w-[285px] rounded-full border border-dashed border-cyan-200/20 sm:h-[370px] sm:w-[370px]" animate={{ rotate: -360 }} transition={{ duration: 36, repeat: Infinity, ease: "linear" }} />
          <motion.div className="relative z-10 flex size-28 flex-col items-center justify-center rounded-full border border-blue-200/40 bg-[#102d4b]/90 text-center shadow-[0_0_65px_rgba(59,130,246,0.28)] sm:size-36" animate={{ scale: [1, 1.045, 1] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            <Cpu className="mb-2 text-cyan-200" size={28} /><span className="font-mono text-[9px] font-bold tracking-[0.2em] text-white sm:text-[10px]">ZYLO CORE</span><span className="mt-1 text-[8px] uppercase tracking-[0.16em] text-blue-200/70">Technology mesh</span>
          </motion.div>
          {technologyGroups.map((group, index) => {
            const angle = (index / technologyGroups.length) * Math.PI * 2 - Math.PI / 2;
            const radius = 36;
            const left = 50 + Math.cos(angle) * radius;
            const top = 50 + Math.sin(angle) * radius;
            return <motion.button key={group.label} type="button" onClick={() => setSelectedTechnology(group)} className="absolute z-20 -translate-x-1/2 -translate-y-1/2 flex min-w-[88px] flex-col items-center gap-1 rounded-xl border border-blue-200/20 bg-[#102a46]/95 px-3 py-2.5 text-center shadow-lg backdrop-blur-md transition-colors hover:border-cyan-200/70 hover:bg-[#173c60] sm:min-w-[112px] sm:px-4" style={{ left: `${left}%`, top: `${top}%` }} animate={{ y: [0, -6, 0] }} transition={{ duration: 3 + index * 0.22, repeat: Infinity, ease: "easeInOut", delay: index * 0.12 }} data-testid={`technology-orbit-${group.label.toLowerCase().replaceAll(" ", "-")}`}><span className="font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-cyan-200 sm:text-[10px]">{group.label}</span><span className="text-[9px] text-slate-200 sm:text-[10px]">{group.technologies.slice(0, 2).join(" · ")}</span></motion.button>;
          })}
        </div>
        <p className="relative mt-2 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-blue-100/55">Select a technology node to explore its platforms and use cases</p>
      </div>
      <div className="relative mx-auto mt-7 max-w-3xl" data-testid="technology-pillars">
        {(() => {
          const pillars: { title: string; copy: string; icon: IconType; tag: string }[] = [
            { title: "Cloud-native", copy: "Infrastructure that flexes with demand.", icon: Cloud, tag: "Elastic infrastructure" },
            { title: "Intelligent by default", copy: "Signals that become better decisions.", icon: Bot, tag: "AI-powered insight" },
            { title: "Secure at the edge", copy: "Controls where your data actually lives.", icon: ShieldCheck, tag: "Protection everywhere" },
          ];
          const pillar = pillars[activeTechnologyPillar];
          const PillarIcon = pillar.icon;
          return (
            <div className="relative overflow-hidden rounded-2xl border border-blue-300/20 bg-gradient-to-br from-[#102b49] via-[#0b1e34] to-[#091629] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.24)] sm:p-8" aria-live="polite">
              <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 size-48 rounded-full bg-blue-400/10 blur-3xl" />
              <AnimatePresence mode="wait">
                <motion.div key={pillar.title} initial={{ opacity: 0, x: 42, filter: "blur(5px)" }} animate={{ opacity: 1, x: 0, filter: "blur(0px)" }} exit={{ opacity: 0, x: -34, filter: "blur(4px)" }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="relative flex min-h-[142px] items-center gap-5 sm:gap-7" data-testid={`technology-pillar-${pillar.title.toLowerCase().replaceAll(" ", "-")}`}>
                  <motion.div animate={{ rotate: [0, 7, -7, 0], scale: [1, 1.05, 1] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-cyan-200/25 bg-cyan-300/[0.08] text-cyan-200 shadow-[0_0_35px_rgba(34,211,238,0.12)] sm:size-20">
                    <PillarIcon size={34} strokeWidth={1.5} />
                  </motion.div>
                  <div className="min-w-0">
                    <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.24em] text-cyan-200/75">{pillar.tag} · 0{activeTechnologyPillar + 1} / 03</p>
                    <h3 className="font-heading text-2xl font-semibold tracking-tight text-white sm:text-3xl">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-200 sm:text-base">{pillar.copy}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="relative mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="flex items-center gap-2" aria-label="Technology pillar slides">
                  {pillars.map((item, index) => <button key={item.title} type="button" onClick={() => setActiveTechnologyPillar(index)} aria-label={`Show ${item.title} slide`} aria-pressed={activeTechnologyPillar === index} className={`h-1.5 rounded-full transition-all duration-500 ${activeTechnologyPillar === index ? "w-10 bg-cyan-300" : "w-4 bg-white/20 hover:bg-white/50"}`} />)}
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => setActiveTechnologyPillar((activeTechnologyPillar + 2) % 3)} className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-slate-200 transition-colors hover:border-cyan-200/50 hover:text-white">Prev</button>
                  <button type="button" onClick={() => setActiveTechnologyPillar((activeTechnologyPillar + 1) % 3)} className="rounded-full border border-cyan-200/30 bg-cyan-300/10 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-cyan-100 transition-colors hover:bg-cyan-300/20">Next</button>
                </div>
              </div>
            </div>
          );
        })()}
      </div></div></section>

    <section id="projects" className="relative overflow-hidden border-b border-white/[0.06] py-24 sm:py-32 zylo-section-motion" data-testid="projects-section">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_48%,rgba(8,120,232,0.12),transparent_34%)]" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <SectionIntro eyebrow="06 / Selected work" title="Outcomes have a shape." copy="A few examples of what happens when architecture, people, and momentum align. Open a project to see the challenge, solution, and implementation." />
        <div className="relative mt-14 overflow-hidden rounded-3xl border border-white/10 bg-[#09182a]/80 p-4 shadow-[0_28px_90px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-7" data-testid="case-studies-carousel">
          <div className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-blue-400/10 blur-3xl" />
          <AnimatePresence mode="wait">
            {(() => { const project = caseStudies[activeProjectIndex]; const ProjectIcon = project.industry === "Healthcare" ? HeartPulse : project.industry === "Financial Services" ? Landmark : Factory; return <motion.button type="button" onClick={() => setSelectedProject(project)} key={project.number} initial={{ opacity: 0, x: 54, filter: "blur(8px)" }} animate={{ opacity: 1, x: 0, filter: "blur(0px)" }} exit={{ opacity: 0, x: -42, filter: "blur(6px)" }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} whileHover={{ scale: 1.008 }} className="group relative grid min-h-[390px] w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#102a46] via-[#0b1b2e] to-[#071321] p-7 text-left sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-12" data-testid={`case-study-card-${project.number}`}>
              <div className="absolute inset-0 opacity-70" style={{ background: `radial-gradient(circle at 78% 28%, ${["rgba(22,139,255,0.25)","rgba(139,92,246,0.25)","rgba(34,211,238,0.2)"][activeProjectIndex % 3]}, transparent 38%)` }} />
              <div className="relative z-10 flex h-full flex-col justify-between"><div className="flex items-center gap-3"><span className="font-mono text-xs tracking-[0.22em] text-cyan-300">PROJECT / {project.number}</span><span className="h-px w-12 bg-cyan-300/50" /></div><div className="mt-14 lg:mt-0"><p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-200">{project.industry}</p><h3 className="mt-4 max-w-xl font-heading text-3xl font-semibold leading-tight tracking-[-0.05em] text-white sm:text-5xl">{project.title}</h3><p className="mt-5 max-w-lg text-sm leading-7 text-slate-200 sm:text-base">{project.description}</p><div className="mt-8 inline-flex items-center gap-3 border border-cyan-300/25 bg-cyan-300/[0.07] px-4 py-3"><span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-200">Outcome</span><strong className="text-sm text-cyan-200">{project.result}</strong></div></div></div>
              <div className="relative mt-10 flex min-h-[220px] items-center justify-center lg:mt-0"><motion.div className="absolute h-[220px] w-[220px] rounded-full border border-cyan-200/20 sm:h-[290px] sm:w-[290px]" animate={{ rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }} /><motion.div className="absolute h-[165px] w-[165px] rounded-full border border-dashed border-blue-200/30 sm:h-[220px] sm:w-[220px]" animate={{ rotate: -360 }} transition={{ duration: 16, repeat: Infinity, ease: "linear" }} /><motion.div className="relative flex size-32 flex-col items-center justify-center rounded-[2rem] border border-cyan-200/30 bg-[#0b2540]/90 shadow-[0_0_75px_rgba(34,211,238,0.16)] sm:size-40" animate={{ y: [0, -8, 0], boxShadow: ["0 0 45px rgba(34,211,238,0.10)","0 0 80px rgba(34,211,238,0.24)","0 0 45px rgba(34,211,238,0.10)"] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}><ProjectIcon size={42} className="text-cyan-200" /><span className="mt-3 font-mono text-[9px] tracking-[0.2em] text-white">LIVE OUTCOME</span></motion.div><span className="absolute left-[12%] top-[18%] size-2 rounded-full bg-cyan-200 shadow-[0_0_18px_#67e8f9]" /><span className="absolute bottom-[14%] right-[14%] size-2.5 rounded-full bg-violet-300 shadow-[0_0_18px_#c4b5fd]" /></div>
              <span className="absolute bottom-5 right-6 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-200/90">Open project brief <ArrowUpRight size={14} className="text-cyan-300 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></span>
            </motion.button>; })()}
          </AnimatePresence>
          <div className="relative mt-6 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">{caseStudies.map((project, index) => <button key={project.number} type="button" onClick={() => setActiveProjectIndex(index)} aria-label={`Show project ${project.number}: ${project.title}`} aria-pressed={activeProjectIndex === index} className={`h-1.5 rounded-full transition-all duration-500 ${activeProjectIndex === index ? "w-12 bg-cyan-300" : "w-5 bg-white/20 hover:bg-white/45"}`} />)}<span className="ml-3 font-mono text-[9px] tracking-[0.18em] text-slate-200/90">0{activeProjectIndex + 1} / 0{caseStudies.length}</span></div>
            <div className="flex items-center gap-2"><button type="button" onClick={() => setActiveProjectIndex((current) => (current - 1 + caseStudies.length) % caseStudies.length)} aria-label="Previous project" className="flex size-11 items-center justify-center rounded-full border border-white/15 text-slate-200 transition-colors hover:border-cyan-300/50 hover:text-cyan-200"><ChevronRight className="rotate-180" size={18} /></button><button type="button" onClick={() => setActiveProjectIndex((current) => (current + 1) % caseStudies.length)} aria-label="Next project" className="flex size-11 items-center justify-center rounded-full border border-white/15 text-slate-200 transition-colors hover:border-cyan-300/50 hover:text-cyan-200"><ChevronRight size={18} /></button></div>
          </div>
        </div>
        <div className="mt-7 flex justify-end"><AppButton onClick={() => setSelectedProject(caseStudies[activeProjectIndex])} variant="outline" testId="view-case-studies-button">View Case Study</AppButton></div>
      </div>
    </section>

    <section className="relative isolate overflow-hidden border-b border-white/[0.06] py-24 sm:py-32 zylo-section-motion" data-testid="why-us-section">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 top-1/2 size-[38rem] -translate-y-1/2 rounded-full bg-blue-500/[0.09] blur-[110px]" />
        <div className="absolute -left-24 bottom-0 size-[28rem] rounded-full bg-cyan-500/[0.06] blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.1]" style={{ backgroundImage: "radial-gradient(rgba(103,232,249,.8) .7px, transparent .7px)", backgroundSize: "28px 28px", maskImage: "linear-gradient(90deg, transparent, black 55%, black)" }} />
        <svg viewBox="0 0 900 620" preserveAspectRatio="xMidYMid slice" className="absolute right-0 top-0 h-full w-full opacity-40" aria-hidden="true"><g stroke="rgba(96,165,250,.32)" strokeWidth="1" fill="none"><path d="M530 310 L650 110 L790 185 L835 390 L680 510 L530 310 L390 190 L650 110 M390 190 L300 420 L530 310 L680 510 M790 185 L530 310 L835 390" strokeDasharray="5 8"/></g><g fill="rgba(103,232,249,.9)"><circle cx="530" cy="310" r="5"/><circle cx="650" cy="110" r="3"/><circle cx="790" cy="185" r="4"/><circle cx="835" cy="390" r="3"/><circle cx="680" cy="510" r="4"/><circle cx="390" cy="190" r="3"/><circle cx="300" cy="420" r="3"/></g></svg>
        {Array.from({ length: 18 }, (_, index) => <motion.span key={`why-ai-particle-${index}`} className="absolute rounded-full bg-cyan-200" style={{ left: `${12 + (index * 19) % 82}%`, top: `${8 + (index * 23) % 84}%`, width: index % 4 === 0 ? 4 : 2, height: index % 4 === 0 ? 4 : 2, boxShadow: "0 0 16px rgba(103,232,249,.85)" }} animate={{ x: [0, index % 2 ? 22 : -22, 0], y: [0, index % 3 ? -34 : 34, 0], opacity: [0.12, 0.9, 0.12], scale: [0.6, 1.4, 0.6] }} transition={{ duration: 5 + (index % 6) * 1.3, delay: index * 0.17, repeat: Infinity, ease: "easeInOut" }} />)}
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.8fr]">
          <SectionIntro eyebrow="07 / Why Zylo Core" title="Calm inside complexity." copy="High-stakes technology needs a partner that brings clarity, not theatre. That is the standard we build around." />
          <div className="relative mx-auto flex h-[230px] w-full max-w-[430px] items-center justify-center overflow-hidden rounded-[2rem] border border-cyan-300/15 bg-[#071629]/65" data-testid="why-ai-neural-visual">
            <motion.div className="absolute size-[190px] rounded-full border border-cyan-300/20" animate={{ rotate: 360 }} transition={{ duration: 34, repeat: Infinity, ease: "linear" }}><span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_18px_rgba(103,232,249,.9)]"/></motion.div>
            <motion.div className="absolute size-[145px] rounded-full border border-dashed border-blue-300/30" animate={{ rotate: -360 }} transition={{ duration: 24, repeat: Infinity, ease: "linear" }}/>
            <div className="absolute inset-0 flex items-center justify-center"><svg viewBox="0 0 320 220" className="h-full w-full"><g stroke="rgba(96,165,250,.38)" strokeWidth="1.2"><path d="M160 110 L70 48 M160 110 L250 48 M160 110 L55 168 M160 110 L265 168 M70 48 L250 48 M55 168 L265 168" fill="none" strokeDasharray="4 5"/></g></svg></div>
            {[[22,22],[78,22],[17,76],[83,76],[50,10],[50,90]].map(([x,y], index) => <motion.span key={`why-node-${index}`} className="absolute size-2.5 rounded-full border border-cyan-100/70 bg-cyan-300 shadow-[0_0_16px_rgba(103,232,249,.9)]" style={{ left: `${x}%`, top: `${y}%` }} animate={{ scale: [0.65, 1.5, 0.65], opacity: [0.3, 1, 0.3] }} transition={{ duration: 2.6 + index * .3, delay: index * .18, repeat: Infinity, ease: "easeInOut" }}/>) }
            <motion.div className="relative z-10 flex size-20 items-center justify-center rounded-2xl border border-cyan-200/40 bg-[#0c2945]/95 text-cyan-100 shadow-[0_0_55px_rgba(34,211,238,.22)]" animate={{ scale: [0.94, 1.06, 0.94], boxShadow: ["0 0 35px rgba(34,211,238,.12)", "0 0 70px rgba(34,211,238,.32)", "0 0 35px rgba(34,211,238,.12)"] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}><BrainCircuit size={34}/></motion.div>
            <span className="absolute bottom-4 left-5 font-mono text-[8px] uppercase tracking-[0.2em] text-cyan-200/65">Neural intelligence mesh</span><span className="absolute right-5 top-4 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-emerald-300"><span className="size-1.5 animate-pulse rounded-full bg-emerald-300"/> Connected</span>
          </div>
        </div>
        <div className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="advantages-grid">
          {advantages.map((advantage, index) => { const Icon = advantage.icon; return <motion.div key={advantage.title} initial={{ opacity: 0, y: 28, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.65, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -8, scale: 1.02 }} className="group relative isolate overflow-hidden border border-white/10 bg-[#08182a]/75 p-6 backdrop-blur-xl" data-testid={`advantage-${index + 1}`}>
            <motion.span aria-hidden="true" className="absolute -left-1/2 top-0 h-px w-1/2 bg-gradient-to-r from-transparent via-cyan-200 to-transparent" animate={{ x: [0, 620] }} transition={{ duration: 5.5 + index * .3, delay: index * .4, repeat: Infinity, ease: "linear" }}/>
            <div className="absolute -right-10 -top-10 size-28 rounded-full bg-blue-400/10 blur-2xl transition-opacity duration-500 group-hover:bg-cyan-300/20" />
            <div className="relative flex items-center justify-between"><span className="font-mono text-[9px] tracking-[0.2em] text-slate-300/90">0{index + 1} / SIGNAL</span><motion.span className="flex size-11 items-center justify-center rounded-xl border border-blue-300/20 bg-blue-300/[0.07] text-blue-300" animate={{ y: [0, -4, 0], rotate: [0, 2, 0] }} transition={{ duration: 4 + index * .25, repeat: Infinity, ease: "easeInOut" }}><Icon size={22}/></motion.span></div>
            <h3 className="relative mt-7 font-heading text-xl font-semibold tracking-[-0.035em] text-white">{advantage.title}</h3><p className="relative mt-3 text-sm leading-7 text-slate-200">{advantage.detail}</p>
            <div className="relative mt-6 h-px overflow-hidden bg-white/10"><motion.span className="block h-full w-1/3 bg-gradient-to-r from-blue-400 via-cyan-200 to-violet-300" animate={{ x: ["-100%", "300%"] }} transition={{ duration: 4.8 + index * .25, delay: index * .35, repeat: Infinity, ease: "linear" }}/></div>
          </motion.div>; })}
        </div>
      </div>
    </section>

    <section className="relative isolate overflow-hidden border-b border-white/[0.06] py-24 sm:py-32 zylo-section-motion" data-testid="process-section">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,rgba(22,139,255,.11),transparent_48%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "linear-gradient(rgba(96,165,250,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,.25) 1px, transparent 1px)", backgroundSize: "44px 44px", maskImage: "radial-gradient(ellipse at center, black 10%, transparent 78%)" }} />
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><SectionIntro eyebrow="08 / How we work" title="Progress, made visible." copy="A measured process keeps big transformation legible, aligned, and moving." /><span className="max-w-[200px] font-mono text-[10px] uppercase leading-6 tracking-[0.18em] text-slate-200/90" data-testid="process-note">Every phase has a signal. Every signal has an owner.</span></div>
        <div className="relative mt-16" data-testid="process-timeline">
          <div aria-hidden="true" className="absolute left-[4%] right-[4%] top-8 hidden h-px overflow-hidden bg-blue-300/15 lg:block"><motion.span className="block h-full w-1/4 bg-gradient-to-r from-transparent via-cyan-200 to-transparent shadow-[0_0_16px_rgba(103,232,249,.8)]" animate={{ x: ["-100%", "500%"] }} transition={{ duration: 7, repeat: Infinity, ease: "linear" }}/></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {processSteps.map((step, index) => { const StepIcon = processStepIcons[index]; return <motion.div key={step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: .65, delay: index * .09, ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -9, borderColor: "rgba(103,232,249,.5)" }} className="group relative overflow-hidden border border-white/10 bg-gradient-to-b from-[#102640]/95 to-[#081629]/95 p-5 shadow-[0_18px_50px_rgba(0,0,0,.16)]" data-testid={`process-step-${index + 1}`}>
              <motion.div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-blue-400 via-cyan-200 to-violet-300" initial={{ scaleX: .15, opacity: .4 }} whileInView={{ scaleX: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: .9, delay: index * .1 }}/>
              <div className="relative flex items-center justify-between"><span className="font-mono text-[10px] tracking-[0.2em] text-cyan-200">PHASE / 0{index + 1}</span><span className="font-mono text-[9px] text-slate-300/90">{String(index + 1).padStart(2, "0")}/06</span></div>
              <motion.div className="relative my-8 flex size-14 items-center justify-center rounded-2xl border border-blue-300/25 bg-blue-300/[0.07] text-cyan-200" animate={{ boxShadow: ["0 0 0 rgba(34,211,238,0)", "0 0 28px rgba(34,211,238,.18)", "0 0 0 rgba(34,211,238,0)"] }} transition={{ duration: 3.4, delay: index * .28, repeat: Infinity, ease: "easeInOut" }}><StepIcon size={24} strokeWidth={1.8}/><motion.span className="absolute -right-1 -top-1 size-3 rounded-full border-2 border-[#102640] bg-cyan-200" animate={{ scale: [.7, 1.2, .7], opacity: [.5, 1, .5] }} transition={{ duration: 2.2, delay: index * .22, repeat: Infinity }}/></motion.div>
              <h3 className="font-heading text-xl font-semibold tracking-[-0.035em] text-white">{step}</h3><p className="mt-3 min-h-[52px] text-xs leading-6 text-slate-200">{index === 0 ? "Align on the opportunity and define success." : index === 1 ? "Turn requirements into clear priorities." : index === 2 ? "Shape the architecture and delivery plan." : index === 3 ? "Build, integrate and bring the solution live." : index === 4 ? "Validate controls, resilience and trust." : "Measure outcomes and continuously improve."}</p>
              <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 font-mono text-[8px] uppercase tracking-[0.16em] text-slate-200/90"><span className="size-1.5 rounded-full bg-emerald-300 shadow-[0_0_9px_rgba(110,231,183,.8)]"/> Signal verified</div>
              <motion.span aria-hidden="true" className="pointer-events-none absolute -left-1/2 top-0 h-full w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/[0.045] to-transparent" animate={{ x: [0, 520] }} transition={{ duration: 6.5, delay: index * .55, repeat: Infinity, ease: "linear" }}/>
            </motion.div>; })}
          </div>
        </div>
        <div className="mt-8 flex items-center justify-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-200/90"><BrainCircuit size={15} className="text-cyan-300"/><span>Human-led delivery · AI-assisted insight · Continuous improvement</span></div>
      </div>
    </section>

    <section className="relative isolate overflow-hidden border-b border-white/[0.06] py-28 sm:py-36 zylo-section-motion" data-testid="cta-section">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_50%_50%,rgba(8,120,232,0.18),transparent_42%),radial-gradient(circle_at_88%_18%,rgba(139,92,246,0.14),transparent_30%),radial-gradient(circle_at_12%_82%,rgba(34,211,238,0.10),transparent_28%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(148,163,184,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.07) 1px, transparent 1px)", backgroundSize: "54px 54px", maskImage: "radial-gradient(ellipse at center, black 15%, transparent 76%)" }} />
      <motion.div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 size-[min(82vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-300/15" animate={{ rotate: 360, scale: [0.94, 1.04, 0.94], opacity: [0.25, 0.7, 0.25] }} transition={{ rotate: { duration: 72, repeat: Infinity, ease: "linear" }, scale: { duration: 12, repeat: Infinity, ease: "easeInOut" }, opacity: { duration: 12, repeat: Infinity, ease: "easeInOut" } }}>
        <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_24px_rgba(103,232,249,0.9)]" />
      </motion.div>
      <motion.div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 size-[min(62vw,560px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-300/15" animate={{ rotate: -360, scale: [1.04, 0.96, 1.04] }} transition={{ rotate: { duration: 54, repeat: Infinity, ease: "linear" }, scale: { duration: 10, repeat: Infinity, ease: "easeInOut" } }}>
        <span className="absolute right-[10%] top-[15%] size-2.5 rounded-full bg-violet-200 shadow-[0_0_22px_rgba(196,181,253,0.9)]" />
      </motion.div>
      {[
        { x: "7%", y: "16%", size: 118, color: "rgba(34,211,238,0.14)", dx: 34, dy: 54, duration: 13 },
        { x: "18%", y: "70%", size: 72, color: "rgba(59,130,246,0.18)", dx: -28, dy: -42, duration: 11 },
        { x: "31%", y: "12%", size: 44, color: "rgba(139,92,246,0.2)", dx: 22, dy: 38, duration: 9 },
        { x: "43%", y: "82%", size: 92, color: "rgba(34,211,238,0.12)", dx: 38, dy: -36, duration: 15 },
        { x: "58%", y: "10%", size: 64, color: "rgba(59,130,246,0.17)", dx: -24, dy: 46, duration: 12 },
        { x: "72%", y: "76%", size: 128, color: "rgba(139,92,246,0.13)", dx: -42, dy: -30, duration: 16 },
        { x: "87%", y: "20%", size: 86, color: "rgba(34,211,238,0.13)", dx: 30, dy: 48, duration: 14 },
        { x: "94%", y: "66%", size: 54, color: "rgba(59,130,246,0.2)", dx: -32, dy: -38, duration: 10 },
        { x: "12%", y: "48%", size: 28, color: "rgba(147,197,253,0.24)", dx: 18, dy: -26, duration: 8 },
        { x: "81%", y: "48%", size: 34, color: "rgba(196,181,253,0.22)", dx: -20, dy: 28, duration: 9 },
        { x: "51%", y: "90%", size: 38, color: "rgba(103,232,249,0.2)", dx: 26, dy: -24, duration: 11 },
        { x: "64%", y: "30%", size: 22, color: "rgba(147,197,253,0.26)", dx: -16, dy: 22, duration: 7 },
      ].map((orb, index) => <motion.span key={`cta-orb-${index}`} className="absolute rounded-full border border-white/10" style={{ left: orb.x, top: orb.y, width: orb.size, height: orb.size, background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.22), ${orb.color} 42%, transparent 78%)`, boxShadow: `0 0 42px ${orb.color}`, filter: "blur(0.3px)" }} animate={{ x: [0, orb.dx, 0], y: [0, orb.dy, 0], scale: [0.88, 1.12, 0.88], opacity: [0.35, 0.9, 0.35] }} transition={{ duration: orb.duration, delay: index * 0.35, repeat: Infinity, ease: "easeInOut" }} />)}
      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center md:px-12">
        <motion.p initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }} className="font-mono text-[10px] uppercase tracking-[0.28em] text-blue-300" data-testid="cta-eyebrow">Next / Start here</motion.p>
        <motion.h2 initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.08 }} className="mx-auto mt-5 max-w-4xl font-heading text-5xl font-medium tracking-[-0.07em] text-white sm:text-7xl" data-testid="cta-headline">Ready to build<br /><span className="text-gradient">the future?</span></motion.h2>
        <motion.p initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.16 }} className="mx-auto mt-6 max-w-lg text-base leading-8 text-slate-200" data-testid="cta-copy">Let&apos;s create smarter, more secure and scalable technology solutions for your business.</motion.p>
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.24 }} className="mt-9 flex flex-wrap justify-center gap-3"><AppButton onClick={() => scrollTo("contact")} testId="start-project-button">Start a Project</AppButton><AppButton onClick={() => scrollTo("contact")} variant="outline" testId="cta-contact-button">Contact Us</AppButton></motion.div>
      </div>
    </section>

    <section id="contact" className="relative py-24 sm:py-32 zylo-section-motion" data-testid="contact-section">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <SectionIntro
              eyebrow="09 / Contact"
              title="Bring us the hard part."
              copy="Tell us where the system is under pressure. We will bring the right people, questions, and next move."
            />
            <div className="mt-12 grid gap-4" data-testid="contact-details">
              <div className="grid gap-3 sm:grid-cols-2">
                <a href="mailto:support@zylocoreit.com" className="group flex min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-sm text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]" data-testid="contact-support-email">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300"><Mail size={19} /></span>
                  <span className="min-w-0"><span className="mb-1 block font-mono text-[9px] uppercase tracking-[0.18em] text-slate-200/90">Support email</span><span className="break-all">support@zylocoreit.com</span></span>
                  <ArrowUpRight size={16} className="ml-auto shrink-0 text-slate-200/90 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300" />
                </a>
                <a href="mailto:hr@zylocoreit.com" className="group flex min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-sm text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-400/[0.06]" data-testid="contact-hr-email">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300"><Mail size={19} /></span>
                  <span className="min-w-0"><span className="mb-1 block font-mono text-[9px] uppercase tracking-[0.18em] text-slate-200/90">Careers & HR</span><span className="break-all">hr@zylocoreit.com</span></span>
                  <ArrowUpRight size={16} className="ml-auto shrink-0 text-slate-200/90 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-300" />
                </a>
              </div>
              <a href="tel:+97142955773" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-sm text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-400/[0.07]" data-testid="contact-phone">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300"><Phone size={19} /></span>
                <span><span className="mb-1 block font-mono text-[9px] uppercase tracking-[0.18em] text-slate-200/90">Landline</span>+971 4 295 5773</span>
                <ArrowUpRight size={16} className="ml-auto shrink-0 text-slate-200/90 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-300" />
              </a>
              <div className="grid grid-cols-1 gap-4" data-testid="contact-location-grid">
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-400/[0.07] to-white/[0.025] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40" data-testid="contact-uae-address">
                  <div className="grid grid-cols-[40px_minmax(0,1fr)] items-start gap-x-4 gap-y-3">
                    <span className="row-span-2 flex size-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300"><MapPin size={19} /></span>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300">UAE · </p>
                      <p className="text-sm font-semibold text-white">Dubai, United Arab Emirates</p>
                    </div>
                    <p className="min-w-0 text-sm leading-7 text-slate-200">
                      No-313, Al Khaleej Center,<br />
                      Sheikh Sabah Al-Ahmad Al-Jaber Al-Sabah St,<br />
                      Sharaf-DG Metro Station,<br />
                      Dubai, United Arab Emirates.
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-blue-400/[0.07] to-white/[0.025] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/40" data-testid="contact-india-address">
                  <div className="grid grid-cols-[40px_minmax(0,1fr)] items-start gap-x-4 gap-y-3">
                    <span className="row-span-2 flex size-10 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300"><MapPin size={19} /></span>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-300">India · Branch Office</p>
                      <p className="text-sm font-semibold text-white">Bengaluru, Karnataka</p>
                    </div>
                    <p className="min-w-0 text-sm leading-7 text-slate-200">
                      International Tech Park,<br />
                      Pattandur Agrahara, Whitefield,<br />
                      Bengaluru Main Rd,<br />
                      Karnataka, India – 560066.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
            className="relative"
          >
            <div className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-blue-400/20 via-transparent to-violet-400/15 blur-2xl" />
            <form onSubmit={submitForm} className="relative overflow-hidden rounded-3xl border border-blue-200/20 bg-gradient-to-br from-[#142b45] via-[#10243b] to-[#0b1a2d] p-6 text-white shadow-[0_28px_90px_rgba(0,0,0,0.42)] sm:p-9 lg:p-10" data-testid="contact-form">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500" />
              <div className="mb-8 flex items-start justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200/20 bg-blue-300/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-200"><Sparkles size={13} /> Start a conversation</div>
                  <h3 className="font-heading text-3xl font-semibold tracking-[-0.045em] sm:text-4xl" style={{ color: "#f8fbff" }} data-testid="contact-form-title">Send an enquiry</h3>
                  <p className="mt-2 text-sm leading-6" style={{ color: "#b8c9dc" }}>Share a few details and our team will be in touch.</p>
                </div>
                
              </div>

              <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
                <div><label htmlFor="full_name" className="mb-2 block text-xs font-semibold text-slate-200" data-testid="label-full-name">Full Name <span className="text-blue-600">*</span></label><input id="full_name" autoComplete="name" required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className="w-full rounded-xl border border-blue-100/15 bg-[#09182a]/80 px-4 py-3.5 text-sm text-slate-100 outline-none transition-all duration-200 placeholder:text-slate-200/90 hover:border-blue-200/40 focus:border-cyan-300 focus:bg-[#10243b] focus:ring-4 focus:ring-cyan-300/10" placeholder="Your name" data-testid="contact-full-name-input" /></div>
                <div><label htmlFor="company" className="mb-2 block text-xs font-semibold text-slate-200" data-testid="label-company">Company <span className="text-blue-600">*</span></label><input id="company" autoComplete="organization" required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full rounded-xl border border-blue-100/15 bg-[#09182a]/80 px-4 py-3.5 text-sm text-slate-100 outline-none transition-all duration-200 placeholder:text-slate-200/90 hover:border-blue-200/40 focus:border-cyan-300 focus:bg-[#10243b] focus:ring-4 focus:ring-cyan-300/10" placeholder="Company name" data-testid="contact-company-input" /></div>
                <div><label htmlFor="email" className="mb-2 block text-xs font-semibold text-slate-200" data-testid="label-email">Business email <span className="text-blue-600">*</span></label><input id="email" type="email" inputMode="email" autoComplete="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-blue-100/15 bg-[#09182a]/80 px-4 py-3.5 text-sm text-slate-100 outline-none transition-all duration-200 placeholder:text-slate-200/90 hover:border-blue-200/40 focus:border-cyan-300 focus:bg-[#10243b] focus:ring-4 focus:ring-cyan-300/10" placeholder="you@company.com" data-testid="contact-email-input" /></div>
                <div><label htmlFor="phone" className="mb-2 block text-xs font-semibold text-slate-200" data-testid="label-phone">Phone <span className="text-blue-600">*</span></label><input id="phone" type="tel" inputMode="tel" autoComplete="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-xl border border-blue-100/15 bg-[#09182a]/80 px-4 py-3.5 text-sm text-slate-100 outline-none transition-all duration-200 placeholder:text-slate-200/90 hover:border-blue-200/40 focus:border-cyan-300 focus:bg-[#10243b] focus:ring-4 focus:ring-cyan-300/10" placeholder="+91 000 000 0000" data-testid="contact-phone-input" /></div>
                <div className="sm:col-span-2"><label htmlFor="service_required" className="mb-2 block text-xs font-semibold text-slate-200" data-testid="label-service">Service Required <span className="text-blue-600">*</span></label><select id="service_required" required value={form.service_required} onChange={(e) => setForm({ ...form, service_required: e.target.value })} className="w-full appearance-none rounded-xl border border-blue-100/15 bg-[#09182a]/80 px-4 py-3.5 text-sm text-slate-100 outline-none transition-all duration-200 hover:border-blue-200/40 focus:border-cyan-300 focus:bg-[#10243b] focus:ring-4 focus:ring-cyan-300/10" data-testid="contact-service-select"><option value="">Select a service</option>{services.map((service) => <option key={service.title} value={service.title}>{service.title}</option>)}</select></div>
                <div className="sm:col-span-2"><label htmlFor="message" className="mb-2 block text-xs font-semibold text-slate-200" data-testid="label-message">Project details <span className="text-blue-600">*</span></label><textarea id="message" required minLength={10} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="min-h-32 w-full resize-y rounded-xl border border-blue-100/15 bg-[#09182a]/80 px-4 py-3.5 text-sm text-slate-100 outline-none transition-all duration-200 placeholder:text-slate-200/90 hover:border-blue-200/40 focus:border-cyan-300 focus:bg-[#10243b] focus:ring-4 focus:ring-cyan-300/10" placeholder="What are you trying to make possible?" data-testid="contact-message-input" /></div>
              </div>

              <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-xs leading-5 text-slate-200" data-testid="contact-form-note"><LockKeyhole size={13} className="mr-1 inline-block text-blue-600" /> Gmail will open with your details filled in. Review the message and press Send to submit your enquiry.</p>
                <Button type="submit" className="group h-12 rounded-xl bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 px-6 font-semibold text-[#211405] shadow-lg shadow-amber-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-amber-300 hover:to-orange-300 hover:shadow-xl hover:shadow-amber-600/25" data-testid="contact-submit-button">Open Gmail Draft<ArrowRight size={17} className="ml-3 transition-transform duration-300 group-hover:translate-x-1" /></Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>

    {selectedService && <DetailDialog open onClose={() => setSelectedService(null)} eyebrow={`${selectedService.number} / Service`} title={selectedService.title} description={selectedService.overview} columns={[{ title: "What we deliver", items: selectedService.deliverables }, { title: "Business outcomes", items: selectedService.outcomes }]} primaryLabel="Request this service" onPrimary={() => startEnquiry(selectedService.title)} testId="service-detail-dialog" />}
    {selectedTechnology && <DetailDialog open onClose={() => setSelectedTechnology(null)} eyebrow="Technology capability" title={selectedTechnology.label} description={selectedTechnology.summary} columns={[{ title: "Platforms & practices", items: selectedTechnology.technologies }, { title: "Best-fit use cases", items: selectedTechnology.useCases }]} primaryLabel="Talk to a specialist" onPrimary={() => startEnquiry("Digital Transformation")} testId="technology-detail-dialog" />}
    {selectedProject && <DetailDialog open onClose={() => setSelectedProject(null)} eyebrow={`${selectedProject.number} / ${selectedProject.industry}`} title={selectedProject.title} description={`Challenge — ${selectedProject.challenge} Solution — ${selectedProject.solution}`} columns={[{ title: "Implementation", items: selectedProject.implementation }, { title: "Measured result", items: [selectedProject.result, "Delivered through a secure, phased rollout", "Designed for long-term ownership"] }]} primaryLabel="Start a similar project" onPrimary={() => startEnquiry("Digital Transformation", selectedProject.title)} testId="project-detail-dialog" />}
    <Dialog open={thankYouOpen} onOpenChange={setThankYouOpen}>
      <DialogContent className="max-w-md rounded-2xl border border-cyan-300/30 bg-[#0b1b30] p-7 text-white shadow-[0_24px_80px_rgba(0,0,0,0.55)]" data-testid="enquiry-next-step-dialog">
        <DialogHeader>
          <div className="mb-3 flex size-12 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-300/10 text-cyan-300"><Check size={24} /></div>
          <DialogTitle className="text-2xl font-bold text-white">Thank you!</DialogTitle>
          <DialogDescription className="pt-2 text-sm leading-7 text-slate-200">
            Your email draft has opened in Gmail. Please review it and press Send to submit your enquiry. Our team will contact you shortly after we receive your email .
          </DialogDescription>
        </DialogHeader>
        <Button onClick={() => setThankYouOpen(false)} className="mt-4 h-11 w-full rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 font-semibold text-[#211405] hover:from-amber-300 hover:to-orange-300">Got it</Button>
      </DialogContent>
    </Dialog>
    <footer className="relative isolate overflow-hidden border-t-2 border-amber-400/70 bg-[radial-gradient(ellipse_at_12%_0%,rgba(245,158,11,0.24),transparent_36%),radial-gradient(ellipse_at_88%_100%,rgba(14,165,233,0.22),transparent_34%),linear-gradient(135deg,#102b48_0%,#10243b_48%,#071426_100%)] text-white" data-testid="site-footer">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent" />
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 py-14 md:px-12">
        <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr_1fr_1fr]" data-testid="footer-grid">
          <div className="rounded-2xl border border-amber-200/20 bg-white/[0.055] p-6 shadow-[0_18px_55px_rgba(0,0,0,0.18)] backdrop-blur-sm">
            <button className="flex items-center" onClick={() => scrollTo("home")} data-testid="footer-brand-button" aria-label="Zylo Core home">
              <span id="footer-logo-plate" data-testid="footer-logo-plate" className="flex h-[88px] w-[210px] max-w-full items-center justify-center rounded-xl border border-white/70 bg-[#f4f8ff] px-3 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.22)]">
                <img src="/zylo-core-logo.png" alt="Zylo Core Information Technology" className="block h-full w-full object-contain object-center transition-transform duration-500 hover:scale-[1.02]" />
              </span>
            </button>
            <p className="mt-6 max-w-xs text-sm leading-7 text-white/90" data-testid="footer-description">Intelligent infrastructure for businesses building what comes next.</p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-amber-200">
              <span className="size-1.5 animate-pulse rounded-full bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.9)]" /> Technology. Built for what’s next.
            </div>
          </div>
          <div className="rounded-2xl border border-cyan-200/20 bg-gradient-to-br from-white/[0.10] to-white/[0.045] p-6 shadow-[0_14px_38px_rgba(0,0,0,0.20)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/55 hover:from-white/[0.14] hover:to-white/[0.06]">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-amber-300" data-testid="footer-services-heading">Services</p>
            <div className="mt-6 space-y-4">{["Infrastructure", "Cybersecurity", "Cloud solutions", "Artificial intelligence"].map((item) => <button key={item} onClick={() => scrollTo("services")} className="block text-left text-[15px] font-medium text-slate-100 transition-all duration-200 hover:translate-x-1 hover:text-amber-300" data-testid={`footer-service-${item.toLowerCase().replaceAll(" ", "-")}`}>{item}</button>)}</div>
          </div>
          <div className="rounded-2xl border border-cyan-200/20 bg-gradient-to-br from-white/[0.10] to-white/[0.045] p-6 shadow-[0_14px_38px_rgba(0,0,0,0.20)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/55 hover:from-white/[0.14] hover:to-white/[0.06]">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-amber-300" data-testid="footer-company-heading">Company</p>
            <div className="mt-6 space-y-4">{["About", "Industries", "Technology stack", "Selected work"].map((item, index) => <button key={item} onClick={() => scrollTo(["about", "industries", "technologies", "projects"][index])} className="block text-left text-[15px] font-medium text-slate-100 transition-all duration-200 hover:translate-x-1 hover:text-amber-300" data-testid={`footer-company-${item.toLowerCase().replaceAll(" ", "-")}`}>{item}</button>)}</div>
          </div>
          <div className="rounded-2xl border border-cyan-200/20 bg-gradient-to-br from-white/[0.10] to-white/[0.045] p-6 shadow-[0_14px_38px_rgba(0,0,0,0.20)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/55 hover:from-white/[0.14] hover:to-white/[0.06]">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-amber-300" data-testid="footer-connect-heading">Connect</p>
            <div className="mt-6 space-y-4">
              <a href="mailto:support@zylocoreit.com" className="block break-all text-[15px] font-medium text-slate-100 transition-colors hover:text-amber-300" data-testid="footer-support-email-link">support@zylocoreit.com</a>
              <a href="mailto:hr@zylocoreit.com" className="block break-all text-[15px] font-medium text-slate-100 transition-colors hover:text-amber-300" data-testid="footer-hr-email-link">hr@zylocoreit.com</a>
              <a href="tel:+97142955773" className="block text-[15px] font-medium text-slate-100 transition-colors hover:text-amber-300" data-testid="footer-phone-link">+971 4 295 5773</a>
              <button onClick={() => scrollTo("contact")} className="block text-left text-sm text-white/85 transition-colors hover:text-amber-200" data-testid="footer-contact-link">Contact form</button>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-xl border border-amber-200/30 bg-[#061326]/75 px-6 py-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-100 sm:flex-row sm:items-center" data-testid="footer-bottom">
          <span data-testid="footer-copyright">© 2022 Zylo Core. All Rights Reserved.</span>
          <span className="text-amber-200" data-testid="footer-status">Designed for the next signal <span className="ml-2 inline-block animate-pulse text-amber-300">●</span></span>
        </div>
      </div>
    </footer>
  </main>;
}
import { useEffect, useRef, useState, type FormEvent, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Bot, BrainCircuit, Building2, Check, ChevronRight, CircleDot, Cloud, Code2, Database, Factory, Gauge, Globe2, GraduationCap, HardHat, HeartPulse, Headset, Cpu, RadioTower, Layers3, Landmark, LockKeyhole, Mail, MapPin, Menu, Network, Phone, Server, ShieldCheck, ShoppingBag, Sparkles, Truck, Workflow, X, Zap, Search, BarChart3, PenTool, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface EnquiryCreate { full_name: string; company: string; email: string; phone: string; service_required: string; message: string; }
type IconType = LucideIcon;
interface ServiceDefinition { number: string; title: string; description: string; overview: string; icon: IconType; items: string[]; deliverables: string[]; outcomes: string[]; accent: string; }
interface TechnologyDefinition { label: string; technologies: string[]; summary: string; useCases: string[]; }
interface CaseStudyDefinition { number: string; industry: string; title: string; description: string; result: string; challenge: string; solution: string; implementation: string[]; }
interface IndustryDefinition { title: string; icon: IconType; detail: string; system: string; signal: string; accent: string; }

const navItems = [["Home", "home"], ["About", "about"], ["Services", "services"], ["Solutions", "solutions"], ["Industries", "industries"], ["Technologies", "technologies"], ["Projects", "projects"], ["Contact", "contact"]] as const;
const services: ServiceDefinition[] = [
  { number: "01", title: "IT Infrastructure", description: "Resilient foundations for teams that cannot afford downtime.", overview: "We design, modernize, and operate the core network, compute, and workplace systems your business depends on every day.", icon: Server, items: ["Network design", "Server infrastructure", "IT support", "Infrastructure monitoring"], deliverables: ["Infrastructure audit and roadmap", "Network and server architecture", "Monitoring and capacity dashboards", "Operations documentation"], outcomes: ["Higher availability", "Faster issue resolution", "Predictable operating costs"], accent: "cyan" },
  { number: "02", title: "Cybersecurity", description: "Proactive defense designed around your highest-value assets.", overview: "We reduce exposure across users, endpoints, networks, and cloud environments with layered controls and continuous visibility.", icon: ShieldCheck, items: ["Firewall solutions", "Network security", "Threat detection", "Security monitoring"], deliverables: ["Risk and vulnerability assessment", "Zero-trust security architecture", "Detection and response playbooks", "Security posture reporting"], outcomes: ["Reduced attack surface", "Faster threat containment", "Clear compliance evidence"], accent: "blue" },
  { number: "03", title: "Cloud Solutions", description: "Flexible, observable cloud platforms built to scale with confidence.", overview: "We create secure cloud foundations, migrate priority workloads, and make cost, performance, and resilience visible.", icon: Cloud, items: ["Cloud migration", "Cloud infrastructure", "Backup & recovery", "Cloud security"], deliverables: ["Cloud readiness assessment", "Landing zone and guardrails", "Migration waves and cutover plan", "Cost and performance controls"], outcomes: ["Faster provisioning", "Elastic scale", "Improved recovery readiness"], accent: "violet" },
  { number: "04", title: "AI Solutions & Automation", description: "Practical AI that helps teams work smarter, respond faster, and make better decisions.", overview: "We design and integrate secure AI assistants, generative AI workflows, machine-learning capabilities, and intelligent automation around your business data and processes.", icon: BrainCircuit, items: ["AI agents & assistants", "Generative AI", "Machine learning", "Intelligent automation"], deliverables: ["AI opportunity assessment", "Custom AI assistant or agent", "Secure data and knowledge integration", "Governance, testing and adoption plan"], outcomes: ["Reduced repetitive work", "Faster, better-informed decisions", "More responsive customer experiences"], accent: "cyan" },
  { number: "05", title: "Software Development", description: "Purpose-built platforms that make complex work feel simple.", overview: "We design and engineer secure web, mobile, and enterprise software around real workflows and measurable business goals.", icon: Code2, items: ["Web applications", "Mobile applications", "Enterprise software", "Custom platforms"], deliverables: ["Product discovery and UX", "Scalable application architecture", "API and systems integration", "Release and support plan"], outcomes: ["Faster digital delivery", "Lower process friction", "A platform you own"], accent: "blue" },
  { number: "06", title: "Digital Transformation", description: "A clear path from legacy friction to connected growth.", overview: "We turn transformation into a sequenced portfolio of process, platform, data, and operating-model improvements.", icon: Workflow, items: ["Business automation", "Process optimization", "Digital strategy", "Technology consulting"], deliverables: ["Current-state assessment", "Target operating model", "Transformation roadmap", "Change and value scorecard"], outcomes: ["Simpler operations", "Visible return on investment", "Sustainable adoption"], accent: "violet" },
  { number: "07", title: "Managed IT Services", description: "Always-on expertise that keeps your teams productive and protected.", overview: "Our managed service combines proactive monitoring, responsive support, device care, and technology governance in one accountable operation.", icon: Gauge, items: ["24/7 service desk", "Device management", "Proactive monitoring", "IT governance"], deliverables: ["Service catalogue and SLAs", "Monitoring and support coverage", "Asset and lifecycle management", "Monthly service reviews"], outcomes: ["Less user downtime", "Stable service quality", "A predictable IT function"], accent: "cyan" },
  { number: "08", title: "Data & Analytics", description: "Trusted data foundations that make every decision more informed.", overview: "We connect fragmented data, improve its quality, and deliver practical dashboards and predictive insights to the people who need them.", icon: Database, items: ["Data engineering", "BI dashboards", "Real-time insights", "Data governance"], deliverables: ["Data landscape assessment", "Modern warehouse or lakehouse", "Executive and operational dashboards", "Quality and governance controls"], outcomes: ["One trusted view", "Faster reporting", "Actionable performance signals"], accent: "blue" },
  { number: "09", title: "Business Continuity", description: "Recovery plans and protected data for when resilience matters most.", overview: "We protect critical workloads with tested backup, recovery, and continuity plans designed around business impact—not just infrastructure.", icon: LockKeyhole, items: ["Immutable backup", "Disaster recovery", "Recovery testing", "Continuity planning"], deliverables: ["Business impact assessment", "Backup and recovery architecture", "Recovery runbooks", "Scheduled resilience exercises"], outcomes: ["Lower recovery risk", "Protected critical data", "Confident incident response"], accent: "violet" },
  { number: "10", title: "DevOps & Automation", description: "Faster delivery through repeatable engineering and intelligent operations.", overview: "We connect development, infrastructure, security, and operations with reliable pipelines and automation that reduce manual friction.", icon: Workflow, items: ["CI/CD pipelines", "Infrastructure as code", "Release automation", "Observability"], deliverables: ["Delivery pipeline design", "Infrastructure automation", "Release governance", "Operational dashboards"], outcomes: ["Faster releases", "Fewer deployment errors", "Better engineering visibility"], accent: "cyan" },
  { number: "11", title: "IoT & Edge Computing", description: "Connect devices, sites, and real-world operations in real time.", overview: "We build secure edge architectures that collect, process, and act on operational signals close to where the work happens.", icon: Network, items: ["Device connectivity", "Edge gateways", "Telemetry", "Remote monitoring"], deliverables: ["Edge architecture", "Device integration", "Telemetry pipelines", "Secure remote operations"], outcomes: ["Real-time visibility", "Lower latency", "Smarter field operations"], accent: "blue" },
  { number: "12", title: "IT Consulting & Architecture", description: "Clear technical direction for complex technology decisions.", overview: "We turn ambiguous technology challenges into practical architecture, roadmaps, standards, and decisions your team can execute.", icon: Layers3, items: ["Architecture reviews", "Technology roadmaps", "Vendor strategy", "IT governance"], deliverables: ["Current-state assessment", "Target architecture", "Technology roadmap", "Governance framework"], outcomes: ["Better decisions", "Reduced technical risk", "Aligned technology investment"], accent: "violet" },
];
const industries: IndustryDefinition[] = [
  { title: "Healthcare", icon: HeartPulse, detail: "Secure patient platforms & connected operations", system: "Clinical network", signal: "Protected care data", accent: "#168bff" },
  { title: "Banking & Finance", icon: Landmark, detail: "Resilient systems & risk intelligence", system: "Financial trust mesh", signal: "Identity verified", accent: "#60a5fa" },
  { title: "Manufacturing", icon: Factory, detail: "Smart production & industrial visibility", system: "Industrial digital twin", signal: "Line health 98.7%", accent: "#a78bfa" },
  { title: "Logistics", icon: Truck, detail: "Real-time networks & fleet intelligence", system: "Fleet control plane", signal: "Routes synchronized", accent: "#0878e8" },
  { title: "Retail", icon: ShoppingBag, detail: "Omnichannel experiences & demand signals", system: "Commerce intelligence", signal: "Demand signal live", accent: "#818cf8" },
  { title: "Education", icon: GraduationCap, detail: "Accessible learning & campus cloud", system: "Learning cloud", signal: "Campus connected", accent: "#38bdf8" },
  { title: "Construction", icon: HardHat, detail: "Project control & field connectivity", system: "Project digital twin", signal: "Site telemetry live", accent: "#c084fc" },
  { title: "Government", icon: Globe2, detail: "Trusted digital services & data security", system: "Sovereign services", signal: "Trust layer active", accent: "#2dd4bf" },
  { title: "Energy", icon: Zap, detail: "Operational resilience & smart monitoring", system: "Smart grid control", signal: "Grid balanced", accent: "#facc15" },
];
const technologyGroups: TechnologyDefinition[] = [
  { label: "Cloud", technologies: ["AWS", "Azure", "GCP"], summary: "Secure public, private, and hybrid cloud foundations designed for scale, governance, and cost visibility.", useCases: ["Landing zones", "Workload migration", "Cloud-native modernization"] },
  { label: "AI", technologies: ["LLM Ops", "Computer Vision", "ML Studio"], summary: "Governed AI capabilities that connect trusted data to assistants, prediction, and intelligent automation.", useCases: ["Enterprise copilots", "Document intelligence", "Predictive operations"] },
  { label: "Cybersecurity", technologies: ["Zero Trust", "SIEM", "SOC 24/7"], summary: "Layered protection and continuous detection across identity, endpoint, network, application, and cloud.", useCases: ["Security modernization", "Threat detection", "Compliance readiness"] },
  { label: "Networking", technologies: ["SD-WAN", "SASE", "Edge"], summary: "High-performance connectivity that securely connects people, sites, devices, cloud platforms, and data.", useCases: ["Branch modernization", "Secure remote access", "Network observability"] },
  { label: "Databases", technologies: ["SQL", "NoSQL", "Lakehouse"], summary: "Reliable transactional and analytical data platforms with the right model, performance, and governance.", useCases: ["Data consolidation", "Real-time analytics", "Platform optimization"] },
  { label: "DevOps", technologies: ["CI/CD", "Kubernetes", "IaC"], summary: "Automated delivery systems that help engineering teams release safely, consistently, and quickly.", useCases: ["Platform engineering", "Release automation", "Environment consistency"] },
  { label: "Web", technologies: ["React", "TypeScript", "APIs"], summary: "Accessible, high-performance digital experiences backed by scalable service and integration layers.", useCases: ["Customer portals", "Enterprise applications", "Commerce platforms"] },
  { label: "Mobile", technologies: ["iOS", "Android", "Cross-platform"], summary: "Secure mobile products that make essential workflows available wherever users need to work.", useCases: ["Field operations", "Customer applications", "Executive mobility"] },
  { label: "Automation", technologies: ["RPA", "Workflows", "Integrations"], summary: "Connected workflows that remove repetitive handoffs and keep information moving between teams and systems.", useCases: ["Process orchestration", "Back-office automation", "System integration"] },
];
const caseStudies: CaseStudyDefinition[] = [
  { number: "01", industry: "Healthcare", title: "Connected care platform", description: "A resilient data layer for a regional care network.", result: "35% faster coordination", challenge: "Care teams were working across disconnected systems, creating delays, duplicate entry, and limited operational visibility.", solution: "Zylo Core designed a secure integration and data platform that connected clinical, scheduling, and operational workflows through governed APIs.", implementation: ["Mapped critical care journeys", "Built a secure integration layer", "Delivered live operational dashboards", "Introduced monitored phased rollout"] },
  { number: "02", industry: "Financial Services", title: "Trust infrastructure", description: "A zero-trust operating model for a growing fintech.", result: "60% less incident risk", challenge: "Rapid growth created inconsistent access controls, fragmented security tooling, and limited evidence for audit teams.", solution: "We introduced identity-first controls, consolidated security telemetry, and established repeatable detection and response operations.", implementation: ["Assessed identity and asset exposure", "Implemented zero-trust access", "Centralized detection signals", "Created response and audit playbooks"] },
  { number: "03", industry: "Manufacturing", title: "Factory intelligence", description: "Live visibility across a complex production network.", result: "22% more uptime", challenge: "Production data was trapped in separate lines and legacy systems, leaving teams to react after downtime had already occurred.", solution: "We connected edge signals to a cloud analytics layer that surfaced equipment health, bottlenecks, and maintenance priorities in real time.", implementation: ["Connected priority production assets", "Normalized operational signals", "Built role-based dashboards", "Added predictive maintenance alerts"] },
];
const advantages: { title: string; detail: string; icon: IconType }[] = [
  { title: "Experienced IT Professionals", detail: "Senior operators who understand the business behind the brief.", icon: Gauge }, { title: "Enterprise-Grade Security", detail: "Security is designed in from the first architecture sketch.", icon: LockKeyhole }, { title: "Innovative Technology", detail: "Modern tools applied with discipline, not novelty for novelty's sake.", icon: Sparkles }, { title: "Scalable Solutions", detail: "Systems that keep pace as your ambition and complexity grow.", icon: Layers3 }, { title: "24/7 Support", detail: "A responsive partner watching the signals when your team is offline.", icon: Headset }, { title: "Customer-Focused Approach", detail: "Clear communication, measurable outcomes, no black boxes.", icon: CircleDot },
];
const processSteps = ["Discover", "Analyze", "Design", "Implement", "Secure", "Optimize"];
const processStepIcons: IconType[] = [Search, BarChart3, PenTool, Code2, ShieldCheck, Gauge];
const sectionVariants = { hidden: { opacity: 0, y: 26 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } } };

function SectionIntro({ eyebrow, title, copy, align = "left" }: { eyebrow: string; title: string; copy: string; align?: "left" | "center" }) {
  const slug = eyebrow.toLowerCase().replaceAll(" ", "-");
  return <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} data-testid={`section-intro-${slug}`}><p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-blue-400" data-testid={`section-eyebrow-${slug}`}>{eyebrow}</p><h2 className="font-heading text-[clamp(2.75rem,5.4vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.055em] text-white" data-testid={`section-title-${slug}`}>{title}</h2><p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg" data-testid={`section-copy-${slug}`}>{copy}</p></motion.div>;
}

function AnimatedMetric({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const metricRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const element = metricRef.current;
    if (!element) return;

    let timer: number | undefined;
    let current = 0;
    let hasStarted = false;

    const startCounting = () => {
      if (hasStarted) return;
      hasStarted = true;
      const duration = 2400;
      const interval = Math.max(18, duration / value);
      timer = window.setInterval(() => {
        current += 1;
        setCount(current);
        if (current >= value && timer !== undefined) {
          window.clearInterval(timer);
        }
      }, interval);
    };

    if (typeof IntersectionObserver === "undefined") {
      startCounting();
      return () => { if (timer !== undefined) window.clearInterval(timer); };
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        startCounting();
        observer.disconnect();
      }
    }, { threshold: 0.35 });

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (timer !== undefined) window.clearInterval(timer);
    };
  }, [value]);

  return <span ref={metricRef} aria-label={`${value}${suffix}`}>{count}{suffix}</span>;
}

const heroCapabilities = [
  { label: "Cloud", icon: Cloud, top: "19%", left: "0%", color: "#f59e0b", motion: [0, -10, 0] },
  { label: "Secure", icon: ShieldCheck, top: "18%", left: "82%", color: "#fb923c", motion: [0, 8, 0] },
  { label: "Compute", icon: Server, top: "49%", left: "0%", color: "#fbbf24", motion: [0, 5, 0] },
  { label: "AI Core", icon: BrainCircuit, top: "69%", left: "82%", color: "#fb923c", motion: [0, -8, 0] },
  { label: "Network", icon: Network, top: "43%", left: "83%", color: "#f59e0b", motion: [0, 7, 0] },
  { label: "Data", icon: Database, top: "86%", left: "23%", color: "#fbbf24", motion: [0, -7, 0] },
  { label: "Automation", icon: Workflow, top: "2%", left: "37%", color: "#fb923c", motion: [0, 4, 0] },
  { label: "Defense", icon: LockKeyhole, top: "34%", left: "0%", color: "#fbbf24", motion: [0, -6, 0] },
  { label: "DevOps", icon: Code2, top: "31%", left: "83%", color: "#fb923c", motion: [0, -7, 0] },
  { label: "IoT", icon: RadioTower, top: "87%", left: "64%", color: "#f59e0b", motion: [0, 7, 0] },
  { label: "Edge", icon: Zap, top: "70%", left: "0%", color: "#fb923c", motion: [0, -4, 0] },
] as const;

function NetworkSphere() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  return <motion.div className="sphere-stage relative mx-auto aspect-square w-full max-w-[320px] sm:max-w-[420px] lg:max-w-[490px]" animate={{ y: [0, -8, 0] }} transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }} onPointerMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); setTilt({ x: ((event.clientY - rect.top) / rect.height - 0.5) * -10, y: ((event.clientX - rect.left) / rect.width - 0.5) * 10 }); }} onPointerLeave={() => setTilt({ x: 0, y: 0 })} data-testid="hero-network-sphere">
    <div className="hero-hex-field" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div><motion.div className="sphere-core" animate={{ rotate: 360 }} transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }} style={{ rotateX: tilt.x, rotateY: tilt.y }}>
      <div className="sphere-ring ring-one" /><div className="sphere-ring ring-two" /><div className="sphere-ring ring-three" /><div className="sphere-ring ring-four" />
      <div className="sphere-grid" /><div className="sphere-glow" />
      <div className="sphere-node node-a" /><div className="sphere-node node-b" /><div className="sphere-node node-c" /><div className="sphere-node node-d" />
      {/* Decorative core only — no hexagonal logo mark */}
    </motion.div>
    {heroCapabilities.map(({ label, icon: Icon, top, left, color, motion: floatMotion }, index) => <motion.button type="button" key={label} onClick={() => label === "Secure" && window.dispatchEvent(new CustomEvent("open-security-layer"))} className="sphere-badge" style={{ top, left, "--badge-accent": color } as CSSProperties} animate={{ y: [...floatMotion] }} transition={{ duration: 2.1 + index * 0.16, repeat: Infinity, ease: "easeInOut" }} data-testid={`hero-${label.toLowerCase().replaceAll(" ", "-")}-node`}><Icon size={17} /><span>{label}</span></motion.button>)}
    <span className="sphere-caption" data-testid="hero-sphere-caption">ZYLO CORE / 01 · LIVE SYSTEM</span>
  </motion.div>;
}

function IndustryVisual({ industry, compact = false, testId }: { industry: IndustryDefinition; compact?: boolean; testId: string }) {
  const Icon = industry.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`relative isolate ${compact ? "min-h-[280px]" : "min-h-[430px]"} overflow-hidden rounded-2xl border bg-gradient-to-br from-[#132c47] via-[#0b1b30] to-[#071426] p-5 sm:p-7`}
      style={{ borderColor: `${industry.accent}55` } as CSSProperties}
      data-testid={testId}
    >
      <div className="pointer-events-none absolute inset-0 opacity-35" style={{ backgroundImage: "linear-gradient(rgba(148,190,230,.10) 1px, transparent 1px), linear-gradient(90deg, rgba(148,190,230,.10) 1px, transparent 1px)", backgroundSize: "34px 34px" }} />
      <motion.div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full blur-3xl" style={{ backgroundColor: `${industry.accent}30` }} animate={{ x: [0, -28, 0], y: [0, 26, 0], scale: [0.85, 1.15, 0.85] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-cyan-400/10 blur-3xl" animate={{ x: [0, 24, 0], y: [0, -18, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div><p className="font-mono text-[9px] uppercase tracking-[0.22em] text-cyan-200/80">Industry intelligence / live view</p><h3 className="mt-2 font-heading text-xl font-semibold tracking-tight text-white sm:text-2xl">{industry.title}</h3></div>
        <span className="flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-emerald-200"><i className="size-1.5 animate-pulse rounded-full bg-emerald-300" /> Connected</span>
      </div>
      <div className="relative z-10 flex min-h-[210px] items-center justify-center sm:min-h-[260px]">
        <motion.div aria-hidden="true" className="absolute size-[170px] rounded-full border border-dashed sm:size-[220px]" style={{ borderColor: `${industry.accent}55` }} animate={{ rotate: 360 }} transition={{ duration: 48, repeat: Infinity, ease: "linear" }} />
        <motion.div aria-hidden="true" className="absolute size-[132px] rounded-full border sm:size-[176px]" style={{ borderColor: `${industry.accent}35` }} animate={{ scale: [0.94, 1.08, 0.94], opacity: [0.45, 0.9, 0.45] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="relative z-10 flex size-24 flex-col items-center justify-center rounded-3xl border bg-[#102b48]/90 shadow-[0_0_55px_rgba(59,130,246,0.22)] sm:size-32" style={{ borderColor: `${industry.accent}88`, boxShadow: `0 0 55px ${industry.accent}25` }} animate={{ y: [0, -8, 0], rotateY: [-5, 5, -5] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
          <Icon size={compact ? 32 : 42} strokeWidth={1.25} style={{ color: industry.accent }} />
          <span className="mt-3 max-w-[90%] text-center font-mono text-[8px] uppercase tracking-[0.12em] text-slate-200">{industry.system}</span>
        </motion.div>
        {[0, 1, 2, 3].map((point) => <motion.span key={point} className="absolute size-2 rounded-full" style={{ backgroundColor: industry.accent, left: `${[18, 78, 82, 20][point]}%`, top: `${[28, 24, 76, 78][point]}%`, boxShadow: `0 0 16px ${industry.accent}` }} animate={{ scale: [0.7, 1.5, 0.7], opacity: [0.35, 1, 0.35] }} transition={{ duration: 2.8 + point * 0.45, repeat: Infinity, ease: "easeInOut", delay: point * 0.25 }} />)}
        <motion.div className="absolute left-0 top-1/2 hidden -translate-y-1/2 rounded-xl border border-white/10 bg-[#0a1b2e]/90 p-3 backdrop-blur-md sm:block" animate={{ x: [0, -4, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}><span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-slate-200/90">Core system</span><strong className="mt-1 block text-xs text-white">{industry.system}</strong></motion.div>
        <motion.div className="absolute right-0 top-1/2 hidden -translate-y-1/2 rounded-xl border border-white/10 bg-[#0a1b2e]/90 p-3 backdrop-blur-md sm:block" animate={{ x: [0, 4, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}><span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-slate-200/90">Live signal</span><strong className="mt-1 block text-xs text-white">{industry.signal}</strong></motion.div>
      </div>
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <p className="max-w-sm text-xs leading-5 text-slate-200">{industry.detail}</p>
        <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-cyan-200/80">Zylo Core / sector mesh</span>
      </div>
    </motion.div>
  );
}

function SecurityLayerVisual({ selected, onSelect }: { selected: string; onSelect: (layer: string) => void }) {
  const layers = [
    ["Internet", "External traffic / identity requests", "#60a5fa", "Global traffic enters through controlled gateways and policy checks."],
    ["Firewall", "Perimeter policy / segmentation", "#0878e8", "Blocks unwanted traffic, separates zones, and enforces network policy."],
    ["Threat Detection", "Signals / anomaly analysis", "#f472b6", "Correlates events and flags suspicious behavior before it spreads."],
    ["Zero Trust", "Verify every request", "#a78bfa", "Identity, device posture, and context are evaluated continuously."],
    ["Encryption", "Data in transit / at rest", "#facc15", "Protects sensitive information with strong encryption and key controls."],
    ["Data / AI", "Protected business intelligence", "#34d399", "Turns trusted security and business signals into safe decisions."],
  ] as const;
  const active = layers.find(([name]) => name === selected) ?? layers[1];
  return <div className="security-visual" data-testid="security-layer-visual">
    <div className="security-scanline" />
    <div className="security-ring security-ring-a" /><div className="security-ring security-ring-b" /><div className="security-ring security-ring-c" />
    <div className="security-center"><ShieldCheck size={42} strokeWidth={1.15} /><span>ZERO TRUST</span><small>LIVE DEFENSE MESH</small></div>
    <div className="security-links">{layers.slice(0, -1).map(([name, , color], index) => <span key={name} className={`security-link security-link-${index + 1}`} style={{ "--security-color": color } as CSSProperties} />)}</div>
    {layers.map(([name, sub, color]) => <button key={name} type="button" onClick={() => onSelect(name)} className={`security-node security-node-${name.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")} ${selected === name ? "is-active" : ""}`} style={{ "--security-color": color } as CSSProperties}>
      <span className="security-node-dot" /><strong>{name}</strong><small>{sub}</small>
    </button>)}
    <div className="security-detail" style={{ "--security-color": active[2] } as CSSProperties}>
      <span className="font-mono text-[9px] uppercase tracking-[0.18em]">Selected layer</span>
      <strong>{active[0]}</strong><p>{active[3]}</p>
      <span className="security-pulse"><i /> Protection active</span>
    </div>
  </div>;
}

function AppButton({ children, onClick, variant = "primary", testId }: { children: ReactNode; onClick?: () => void; variant?: "primary" | "outline"; testId: string }) {
  return <Button onClick={onClick} variant={variant === "primary" ? "default" : "outline"} className={variant === "primary" ? "group h-12 rounded-none border border-amber-400/60 bg-gradient-to-r from-amber-400 to-orange-400 px-5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#17110a] shadow-[0_0_28px_rgba(245,158,11,0.16)] hover:from-amber-300 hover:to-orange-300" : "group h-12 rounded-none border-amber-200/25 bg-white/[0.025] px-5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#fff4e5] hover:border-orange-400/70 hover:bg-orange-400/[0.08]"} data-testid={testId}>{children}<ArrowUpRight className="ml-3 size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" /></Button>;
}

function DetailDialog({ open, onClose, eyebrow, title, description, columns, primaryLabel, onPrimary, testId }: { open: boolean; onClose: () => void; eyebrow: string; title: string; description: string; columns: { title: string; items: string[] }[]; primaryLabel: string; onPrimary: () => void; testId: string }) {
  return <Dialog open={open} onOpenChange={(isOpen) => { if (!isOpen) onClose(); }}><DialogContent showCloseButton={false} className="max-h-[88vh] max-w-3xl overflow-y-auto rounded-none border-blue-400/25 bg-[#070b15]/98 p-0 text-slate-100 shadow-[0_0_90px_rgba(8,120,232,0.16)] backdrop-blur-2xl" data-testid={testId}><div className="relative overflow-hidden border-b border-white/10 p-7 sm:p-10"><div className="tech-grid absolute inset-0 opacity-25" /><button onClick={onClose} className="absolute right-5 top-5 z-10 flex size-10 items-center justify-center border border-white/10 bg-black/20 text-slate-200 hover:border-blue-400/50 hover:text-blue-300" aria-label="Close details" data-testid={`${testId}-close-button`}><X size={17} /></button><DialogHeader className="relative pr-12"><p className="font-mono text-[10px] uppercase tracking-[0.24em] text-blue-400" data-testid={`${testId}-eyebrow`}>{eyebrow}</p><DialogTitle className="mt-4 font-heading text-3xl font-medium tracking-[-0.05em] text-white sm:text-5xl" data-testid={`${testId}-title`}>{title}</DialogTitle><DialogDescription className="mt-5 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base" data-testid={`${testId}-description`}>{description}</DialogDescription></DialogHeader></div><div className="grid gap-0 sm:grid-cols-2" data-testid={`${testId}-content`}>{columns.map((column, columnIndex) => <div key={column.title} className={`p-7 sm:p-9 ${columnIndex === 0 ? "border-b border-white/10 sm:border-b-0 sm:border-r" : ""}`} data-testid={`${testId}-column-${columnIndex + 1}`}><h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-200/90" data-testid={`${testId}-column-${columnIndex + 1}-title`}>{column.title}</h4><div className="mt-5 space-y-3">{column.items.map((item, itemIndex) => <div key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-200" data-testid={`${testId}-column-${columnIndex + 1}-item-${itemIndex + 1}`}><span className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-400 shadow-[0_0_8px_#168bff]" />{item}</div>)}</div></div>)}</div><div className="flex flex-col gap-4 border-t border-white/10 bg-white/[0.02] p-7 sm:flex-row sm:items-center sm:justify-between sm:px-9"><p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-300/90" data-testid={`${testId}-footer-note`}>Zylo Core / solution brief</p><Button onClick={onPrimary} className="group h-11 rounded-none bg-blue-400 px-5 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-slate-950 hover:bg-blue-300" data-testid={`${testId}-primary-button`}>{primaryLabel}<ArrowRight size={15} className="ml-3 transition-transform duration-300 group-hover:translate-x-1" /></Button></div></DialogContent></Dialog>;
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceDefinition | null>(null);
  const [selectedTechnology, setSelectedTechnology] = useState<TechnologyDefinition | null>(null);
  const [activeTechnologyPillar, setActiveTechnologyPillar] = useState(0);
  const [selectedProject, setSelectedProject] = useState<CaseStudyDefinition | null>(null);
  const [activeIndustry, setActiveIndustry] = useState(0);
  const [activeAboutSlide, setActiveAboutSlide] = useState(0);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [securityLayer, setSecurityLayer] = useState("Firewall");
  const [form, setForm] = useState<EnquiryCreate>({ full_name: "", company: "", email: "", phone: "", service_required: "", message: "" });
  const [thankYouOpen, setThankYouOpen] = useState(false);

  useEffect(() => {
    const slideTimer = window.setInterval(() => {
      setActiveTechnologyPillar((current) => (current + 1) % 3);
    }, 4800);
    return () => window.clearInterval(slideTimer);
  }, []);
  const aboutSlides = [
    { eyebrow: "01 / Connected infrastructure", title: "Infrastructure that stays ready.", copy: "Resilient networks, compute and systems designed to keep business moving.", icon: Server, accent: "#38bdf8", tags: ["NETWORKS", "DATA CENTRE", "UPTIME"] },
    { eyebrow: "02 / Cybersecurity", title: "Security at every layer.", copy: "Identity, protection and visibility working together to reduce risk.", icon: ShieldCheck, accent: "#60a5fa", tags: ["ZERO TRUST", "DEFENCE", "VISIBILITY"] },
    { eyebrow: "03 / Cloud platforms", title: "Cloud built to scale.", copy: "Secure, flexible platforms that adapt as your operations grow.", icon: Cloud, accent: "#a78bfa", tags: ["CLOUD", "RESILIENCE", "SCALE"] },
    { eyebrow: "04 / AI & automation", title: "Intelligence into action.", copy: "Connect data, automation and AI to make everyday work smarter.", icon: BrainCircuit, accent: "#22d3ee", tags: ["AI", "AUTOMATION", "INSIGHT"] },
  ];
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }); setMobileMenuOpen(false); };
  const startEnquiry = (serviceName: string, projectContext?: string) => { setForm((current) => ({ ...current, service_required: serviceName, message: projectContext ? `I would like to discuss a project similar to ${projectContext}. ` : current.message })); setSelectedService(null); setSelectedTechnology(null); setSelectedProject(null); window.setTimeout(() => scrollTo("contact"), 120); };
  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = "New Website Enquiry - Zylo Core";
    const body = [
      "A new enquiry has been submitted through the Zylo Core website.",
      "",
      `Full Name: ${form.full_name}`,
      `Company: ${form.company}`,
      `Business Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Service Required: ${form.service_required}`,
      "",
      "Project Details:",
      form.message,
    ].join("\n");
    // Open a Gmail compose page directly instead of relying on the visitor's
    // computer to have a default mail application configured for mailto: links.
    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent("hr@zylocoreit.com")}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const composeWindow = window.open(gmailComposeUrl, "_blank");
    // The site cannot verify that the visitor pressed Send in Gmail.
    // Show a clear next-step dialog rather than claiming the enquiry was received.
    if (composeWindow) {
      setThankYouOpen(true);
    } else {
      window.location.assign(gmailComposeUrl);
    }
  };
  useEffect(() => { document.body.style.overflow = mobileMenuOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [mobileMenuOpen]);
  useEffect(() => { const timer = window.setInterval(() => setActiveIndustry((current) => (current + 1) % industries.length), 4300); return () => window.clearInterval(timer); }, []);
  useEffect(() => { const timer = window.setInterval(() => setActiveAboutSlide((current) => (current + 1) % aboutSlides.length), 4600); return () => window.clearInterval(timer); }, []);
  useEffect(() => { const timer = window.setInterval(() => setActiveProjectIndex((current) => (current + 1) % caseStudies.length), 5200); return () => window.clearInterval(timer); }, []);
  useEffect(() => { const handler = () => setSecurityLayer("Firewall"); window.addEventListener("open-security-layer", handler); return () => window.removeEventListener("open-security-layer", handler); }, []);

  return <main className="min-h-screen w-full overflow-x-clip bg-[#071426] bg-[radial-gradient(ellipse_at_top,_#102944_0%,_#071426_48%,_#050d19_100%)] text-slate-100 selection:bg-amber-300 selection:text-slate-950" data-testid="zylo-core-homepage">
    <style>{`
      @keyframes zyloAuroraDrift {
        0%, 100% { background-position: 0% 50%; transform: translate3d(0, 0, 0) scale(1); }
        50% { background-position: 100% 50%; transform: translate3d(0, -8px, 0) scale(1.035); }
      }
      @keyframes zyloSoftFloat {
        0%, 100% { translate: 0 0; }
        50% { translate: 0 -4px; }
      }
      .zylo-section-motion { isolation: isolate; scroll-margin-top: 86px; }
      .zylo-section-motion::before {
        content: ""; position: absolute; inset: 0; z-index: 0; pointer-events: none;
        opacity: .38; background-image:
          radial-gradient(ellipse at 18% 24%, rgba(14,165,233,.13), transparent 34%),
          radial-gradient(ellipse at 82% 72%, rgba(99,102,241,.12), transparent 36%),
          linear-gradient(115deg, transparent 25%, rgba(103,232,249,.035) 50%, transparent 72%);
        background-size: 180% 180%, 180% 180%, 220% 100%;
        animation: zyloAuroraDrift 18s ease-in-out infinite;
      }
      .zylo-section-motion > * { position: relative; }
      .zylo-section-motion > .absolute { position: absolute; }
      [data-testid="contact-support-email"], [data-testid="contact-hr-email"], [data-testid="contact-phone"] {
        animation: zyloSoftFloat 7s ease-in-out infinite;
      }
      [data-testid="contact-hr-email"] { animation-delay: -2.3s; }
      [data-testid="contact-phone"] { animation-delay: -4.6s; }
      html { scroll-behavior: smooth; }
      body { min-width: 320px; overflow-x: hidden; }
      img, svg, video { max-width: 100%; }
      button, a, input, select, textarea { -webkit-tap-highlight-color: transparent; }
      select option { color: #f8fafc; background: #0b1a2d; }
      input, select, textarea { font-size: 16px; }
      [data-testid="contact-submit-button"] { min-height: 48px; }
      @media (max-width: 1023px) {
        [data-testid="desktop-navigation"] { display: none; }
        [data-testid="site-header"] { background: linear-gradient(105deg, rgba(91,55,14,.98), rgba(119,67,13,.98), rgba(146,75,13,.98)); }
      }
      @media (max-width: 767px) {
        .zylo-section-motion { scroll-margin-top: 78px; }
        .zylo-section-motion::before { opacity: .22; animation-duration: 24s; }
        [data-testid="hero-section"] { min-height: 0; padding-top: 6.5rem; }
        [data-testid="hero-section"] > div:nth-of-type(2) { gap: 2.25rem; }
        [data-testid="hero-copy"] { padding-top: .75rem; }
        [data-testid="hero-headline"] { font-size: clamp(2.65rem, 12vw, 4.5rem); line-height: .98; }
        [data-testid="hero-subheading"] { line-height: 1.75; }
        [data-testid="hero-actions"] { display: grid; grid-template-columns: minmax(0, 1fr); }
        [data-testid="hero-actions"] button { width: 100%; justify-content: center; }
        [data-testid="hero-trust-strip"] { gap: 1rem 1.25rem; }
        [data-testid="hero-visual"] { max-width: min(100%, 390px); }
        .sphere-stage { max-width: min(100%, 340px); }
        .sphere-badge { transform: scale(.86); transform-origin: center; }
        [data-testid="contact-location-grid"] { grid-template-columns: minmax(0, 1fr); }
        [data-testid="contact-uae-address"], [data-testid="contact-india-address"] { min-width: 0; }
        [data-testid="contact-uae-address"] p, [data-testid="contact-india-address"] p { overflow-wrap: anywhere; }
        [data-testid="about-stat-grid"] { gap: 1rem; }
        [data-testid="about-stat-grid"] .about-stat-number {
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          width: 100% !important;
          min-height: 1.15em !important;
          font-size: clamp(3.25rem, 14vw, 4.25rem) !important;
          line-height: .95 !important;
          font-weight: 900 !important;
          letter-spacing: -0.06em !important;
          color: #ffffff !important;
          text-shadow: 0 2px 18px rgba(255,255,255,.22);
        }
        [data-testid="about-stat-grid"] .about-stat-number > span {
          display: inline-block !important;
          font: inherit !important;
          font-size: inherit !important;
          line-height: inherit !important;
          color: inherit !important;
          white-space: nowrap !important;
        }
        [data-testid="about-stat-grid"] .about-stat-label {
          font-size: clamp(.78rem, 2.8vw, .92rem);
          line-height: 1.35;
          font-weight: 600;
          color: #f1f5f9;
        }
        [data-testid="contact-form"] { padding: 1.15rem; border-radius: 1.25rem; }
        [data-testid="contact-details"] { margin-top: 1.5rem; }
        [data-testid="footer-grid"] { grid-template-columns: minmax(0, 1fr); }
        [data-testid="footer-bottom"] { align-items: flex-start; overflow-wrap: anywhere; }
        [data-testid="site-footer"] img { width: 100%; height: 100%; }
        [data-testid="footer-logo-plate"] { width: 190px; height: 80px; }
        [data-testid="header-logo-plate"] { width: 150px; height: 60px; }
        .zylo-section-motion { padding-top: 4.25rem; padding-bottom: 4.25rem; }
        [data-testid="services-grid"] { grid-template-columns: minmax(0, 1fr); }
        [data-testid="service-card-01"], [data-testid^="service-card-"] { min-height: 0; padding: 1.35rem; }
      }
      @media (max-width: 420px) {
        [data-testid="site-header"] > div { padding-left: .85rem; padding-right: .85rem; }
        [data-testid="header-logo-plate"] { width: 138px; height: 56px; padding: 4px 8px; }
        [data-testid="brand-logo-button"] { width: 138px; }
        [data-testid="brand-logo-button"] img { width: 100%; height: 100%; }
        [data-testid="mobile-menu-toggle"] { width: 42px; height: 42px; }
        [data-testid="hero-headline"] { font-size: clamp(2.45rem, 11.5vw, 3.4rem); }
        [data-testid="about-stat-grid"] { gap: .75rem; }
        [data-testid="about-stat-grid"] > div { padding: .8rem; min-width: 0; }
        [data-testid="about-stat-grid"] .about-stat-number { font-size: clamp(3rem, 13.5vw, 3.7rem) !important; line-height: .95 !important; min-height: 1.15em !important; }
        [data-testid="about-stat-grid"] .about-stat-number > span { font-size: inherit !important; line-height: inherit !important; }
        [data-testid="about-stat-grid"] .about-stat-label { font-size: .78rem; line-height: 1.3; }
        [data-testid="site-footer"] { text-align: left; }
        [data-testid="footer-grid"] { gap: .85rem; }
        [data-testid="footer-grid"] > div { padding: 1.15rem; }
        [data-testid="footer-grid"] p, [data-testid="footer-grid"] a, [data-testid="footer-grid"] button { overflow-wrap: anywhere; }
        [data-testid="footer-bottom"] { padding: 1rem; font-size: 9px; }
        [data-testid="contact-form"] { padding: 1rem; }
        [data-testid="contact-submit-button"] { width: 100%; justify-content: center; }
      }
      @media (prefers-reduced-motion: reduce) {
        .zylo-section-motion::before, [data-testid="contact-support-email"], [data-testid="contact-hr-email"], [data-testid="contact-phone"] { animation: none !important; }
      }
    `}</style>
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cyan-300/20 bg-gradient-to-r from-[#071426]/[0.99] via-[#0b1b30]/[0.99] to-[#102b48]/[0.99] shadow-[0_8px_32px_rgba(0,0,0,0.34)] backdrop-blur-2xl" data-testid="site-header"><div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-5 sm:px-6 md:px-12"><button className="group flex h-full w-[172px] shrink-0 items-center justify-start" onClick={() => scrollTo("home")} data-testid="brand-logo-button" aria-label="Zylo Core home"><span id="header-logo-plate" data-testid="header-logo-plate" className="flex h-[68px] w-[168px] items-center justify-center rounded-xl border border-white/70 bg-[#f4f8ff] px-2.5 py-1.5 shadow-[0_4px_18px_rgba(0,0,0,0.18)]"><img src="/zylo-core-logo.png" alt="Zylo Core Information Technology" className="block h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-[1.02]" /></span></button><nav className="hidden items-center gap-5 xl:flex" aria-label="Primary navigation" data-testid="desktop-navigation">{navItems.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)} className="font-mono text-[10px] uppercase tracking-[0.15em] text-amber-50/90 hover:text-amber-300" data-testid={`nav-link-${id}`}>{label}</button>)}</nav><div className="flex items-center gap-3"><button className="hidden border border-amber-200/70 bg-gradient-to-r from-amber-300 to-orange-400 px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#241507] shadow-[0_0_22px_rgba(245,158,11,0.18)] hover:from-amber-200 hover:to-orange-300 sm:block" onClick={() => scrollTo("contact")} data-testid="header-get-started-button">Get Started</button><button className="flex size-11 items-center justify-center border border-amber-200/25 text-amber-50 xl:hidden" onClick={() => setMobileMenuOpen((open) => !open)} aria-label="Toggle menu" aria-expanded={mobileMenuOpen} aria-controls="mobile-menu-panel" data-testid="mobile-menu-toggle">{mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}</button></div></div><AnimatePresence>{mobileMenuOpen && <motion.div id="mobile-menu-panel" initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.24, ease: "easeOut" }} className="fixed inset-x-0 bottom-0 top-[76px] overflow-y-auto border-t border-amber-300/20 bg-[#70450f]/[0.99] px-5 py-6 shadow-2xl backdrop-blur-2xl xl:hidden" data-testid="mobile-navigation"><nav className="mx-auto flex max-w-xl flex-col" aria-label="Mobile navigation">{navItems.map(([label, id], index) => <motion.button key={id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.025 }} onClick={() => scrollTo(id)} className="flex min-h-14 w-full items-center justify-between border-b border-white/[0.08] py-4 text-left font-heading text-xl font-semibold text-amber-50" data-testid={`mobile-nav-link-${id}`}><span>{label}</span><ArrowUpRight size={17} className="text-amber-300" /></motion.button>)}<button onClick={() => scrollTo("contact")} className="mt-7 min-h-14 bg-gradient-to-r from-amber-300 to-orange-400 px-5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#241507]" data-testid="mobile-navigation-cta">Start a Project</button></nav></motion.div>}</AnimatePresence></header>

    <section id="home" className="relative min-h-[780px] overflow-hidden border-b border-white/[0.06] pt-28 sm:pt-32 lg:min-h-[860px] zylo-section-motion" data-testid="hero-section"><div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_36%,rgba(8,145,178,0.16),transparent_30%),radial-gradient(circle_at_20%_12%,rgba(59,130,246,0.10),transparent_26%)]" /><div className="tech-grid absolute inset-0 opacity-40" /><div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 sm:px-6 md:px-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 lg:pb-28"><motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-10 pt-8" data-testid="hero-copy"><p className="mb-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-amber-400" data-testid="hero-eyebrow"><span className="h-px w-8 sm:w-10 bg-amber-400" />Enterprise technology / ZYLOCORE</p><h1 className="max-w-4xl text-pretty font-heading text-[clamp(3rem,6vw,7.1rem)] font-bold leading-[0.91] tracking-[-0.075em] text-white" data-testid="hero-headline">Transforming<br /><span className="text-gradient">Technology.</span><br />Powering the Future.</h1><p className="mt-7 max-w-xl text-base leading-8 text-slate-200 sm:mt-8 sm:text-lg" data-testid="hero-subheading">We deliver intelligent IT solutions, cybersecurity, cloud infrastructure, AI, and digital transformation services that help businesses grow faster and operate smarter.</p><div className="mt-9 flex flex-wrap gap-3 sm:mt-10" data-testid="hero-actions"><AppButton onClick={() => scrollTo("services")} testId="hero-explore-services-button">Explore Our Services</AppButton><AppButton onClick={() => scrollTo("contact")} variant="outline" testId="hero-talk-expert-button">Talk to an Expert</AppButton></div><div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-5 sm:mt-16" data-testid="hero-trust-strip"><div data-testid="hero-trust-enterprise"><span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-200/90">Built for</span><span className="mt-1 block text-sm text-slate-200">Enterprise scale</span></div><div data-testid="hero-trust-uptime"><span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-200/90">Signal</span><span className="mt-1 flex items-center gap-2 text-sm text-slate-200"><span className="size-1.5 rounded-full bg-blue-400 shadow-[0_0_10px_#168bff]" />Systems online</span></div><div data-testid="hero-trust-location"><span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-200/90">Approach</span><span className="mt-1 block text-sm text-slate-200">Built around your business</span></div></div></motion.div><motion.div initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.15 }} className="relative mx-auto flex w-full max-w-[520px] items-center justify-center lg:ml-auto lg:mr-0 lg:translate-x-2" data-testid="hero-visual"><NetworkSphere /></motion.div></div><div className="absolute bottom-0 left-6 hidden items-center gap-3 font-mono text-[9px] uppercase tracking-[0.28em] text-slate-300/90 lg:flex" data-testid="hero-scroll-hint"><ArrowDownRight size={14} className="text-blue-400" /> Scroll to explore</div></section>

    <section id="about" className="about-section relative border-b border-white/[0.06] py-24 sm:py-32 zylo-section-motion" data-testid="about-section"><div className="mx-auto max-w-7xl px-6 md:px-12"><SectionIntro eyebrow="01 / About" title="Technology Built Around Your Business" copy="Zylo Core helps organizations modernize their IT infrastructure, improve cybersecurity, adopt cloud technologies, automate operations, and use AI to create measurable business value." /><div className="mt-16 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]" data-testid="about-content-grid"><div className="relative min-h-[430px] overflow-hidden border border-white/10 bg-gradient-to-br from-[#10243a] via-[#0b1b2e] to-[#081526] p-6 sm:p-10" data-testid="about-architecture-card"><div className="tech-grid absolute inset-0 opacity-30" /><div className="relative flex h-full flex-col justify-between"><div className="flex items-center justify-between"><span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-200/90">Architecture / 00—06</span><span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400"><span className="size-1.5 rounded-full bg-amber-400" />Live system</span></div><div className="relative mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center py-8" data-testid="about-architecture-diagram">
  <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
    <motion.div className="absolute h-[230px] w-[230px] rounded-full border border-cyan-300/20 sm:h-[290px] sm:w-[290px]" animate={{ rotate: 360 }} transition={{ duration: 34, repeat: Infinity, ease: "linear" }} />
    <motion.div className="absolute h-[185px] w-[185px] rounded-full border border-dashed border-blue-300/25 sm:h-[235px] sm:w-[235px]" animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} />
    <motion.span className="absolute h-3 w-3 rounded-full bg-cyan-200 shadow-[0_0_24px_rgba(103,232,249,0.95)]" animate={{ x: [0, 118, 0, -118, 0], y: [-100, 0, 100, 0, -100] }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }} />
    <motion.span className="absolute h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_20px_rgba(196,181,253,0.95)]" animate={{ x: [0, -95, 0, 95, 0], y: [90, 0, -90, 0, 90] }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} />
  </div>
  <div className="relative z-10 mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#071629]/75 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:p-8">
    <AnimatePresence mode="wait">
      {(() => { const slide = aboutSlides[activeAboutSlide]; const SlideIcon = slide.icon; return <motion.div key={slide.eyebrow} initial={{ opacity: 0, x: 36, filter: "blur(8px)" }} animate={{ opacity: 1, x: 0, filter: "blur(0px)" }} exit={{ opacity: 0, x: -28, filter: "blur(6px)" }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} className="relative min-h-[220px]">
        <div className="flex items-center justify-between gap-3"><span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-200">{slide.eyebrow}</span><span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-emerald-300"><span className="size-1.5 animate-pulse rounded-full bg-emerald-300" /> Live</span></div>
        <div className="mt-8 flex items-center gap-5"><motion.div className="flex size-20 shrink-0 items-center justify-center rounded-2xl border bg-white/[0.035]" style={{ borderColor: `${slide.accent}70`, boxShadow: `0 0 38px ${slide.accent}20` }} animate={{ y: [0, -7, 0], rotate: [0, 3, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}><SlideIcon size={38} style={{ color: slide.accent }} strokeWidth={1.4} /></motion.div><div><h3 className="font-heading text-2xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-3xl">{slide.title}</h3><p className="mt-3 max-w-sm text-sm leading-6 text-slate-200">{slide.copy}</p></div></div>
        <div className="mt-8 flex flex-wrap gap-2">{slide.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 font-mono text-[8px] tracking-[0.16em] text-slate-200">{tag}</span>)}</div>
      </motion.div>; })()}
    </AnimatePresence>
    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4"><div className="flex gap-2">{aboutSlides.map((slide, index) => <button key={slide.eyebrow} type="button" onClick={() => setActiveAboutSlide(index)} aria-label={`Show ${slide.eyebrow}`} aria-pressed={activeAboutSlide === index} className={`h-1.5 rounded-full transition-all duration-500 ${activeAboutSlide === index ? "w-10 bg-cyan-300" : "w-4 bg-white/20 hover:bg-white/45"}`} />)}</div><span className="font-mono text-[9px] tracking-[0.18em] text-slate-200/90">0{activeAboutSlide + 1} / 0{aboutSlides.length}</span></div>
  </div>
</div><div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-200/90"><span>Connected by design</span><span className="text-amber-400">ZYLO / CORE</span></div></div></div><div className="grid grid-cols-2 gap-5 sm:gap-6" data-testid="about-stat-grid">{[{ target: 10, suffix: "+", label: "Years Experience" }, { target: 100, suffix: "+", label: "Projects Delivered" }, { target: 50, suffix: "+", label: "Enterprise Clients" }, { target: 24, suffix: "/7", label: "IT Support" }].map(({ target, suffix, label }, index) => <motion.div key={label} whileHover={{ y: -7, scale: 1.035 }} transition={{ duration: .25 }} className="about-stat-card group relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden p-5 text-center text-white transition-all duration-300" data-testid={`about-stat-${index + 1}`}><span className="relative z-10 mb-4 font-mono text-[9px] uppercase tracking-[0.2em] text-amber-400/75">0{index + 1} / metric</span><strong className="about-stat-number relative z-10 mb-1 flex w-full items-center justify-center font-sans font-black tracking-tight text-white" style={{ fontSize: "clamp(3rem, 13.5vw, 4.25rem)", lineHeight: 0.95, fontWeight: 900 }}><AnimatedMetric value={target} suffix={suffix} /></strong><span className="about-stat-label relative z-10 mt-2 text-slate-100">{label}</span><span className="metric-orbit metric-orbit-a" aria-hidden="true" /><span className="metric-orbit metric-orbit-b" aria-hidden="true" /><span className="metric-spark" aria-hidden="true" /></motion.div>)}</div></div></div></section>

    <section id="services" className="relative border-b border-white/[0.06] py-24 sm:py-32 zylo-section-motion" data-testid="services-section"><div className="mx-auto max-w-7xl px-6 md:px-12"><div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><SectionIntro eyebrow="02 / Capabilities" title="Systems that move with ambition." copy="From the physical layer to intelligent operations, we build the dependable technology layer your next chapter needs." /><div className="max-w-xs border-l border-amber-400/40 pl-5 font-mono text-[10px] uppercase leading-6 tracking-[0.18em] text-slate-200/90" data-testid="services-aside-note">Select any service to see the approach, deliverables, and business outcomes.</div></div><div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3" data-testid="services-grid">{services.map((service) => { const Icon = service.icon; return <motion.button type="button" onClick={() => setSelectedService(service)} key={service.number} whileHover={{ y: -8, rotateX: 2, rotateY: -2 }} transition={{ duration: 0.25 }} className="group relative min-h-[360px] overflow-hidden border border-white/10 bg-white/[0.025] p-7 text-left [transform-style:preserve-3d] hover:border-amber-400/60 hover:bg-amber-400/[0.045]" data-testid={`service-card-${service.number}`}><div className={`absolute right-0 top-0 size-36 rounded-full blur-3xl ${service.accent === "cyan" ? "bg-blue-400/10" : service.accent === "blue" ? "bg-blue-500/10" : "bg-violet-500/10"}`} /><div className="relative flex items-start justify-between"><span className="font-mono text-xs text-slate-200/90">{service.number}</span><Icon size={28} strokeWidth={1.4} className="text-amber-400 drop-shadow-[0_0_12px_rgba(245,158,11,0.35)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:text-orange-300" /></div><div className="relative mt-20"><h3 className="font-heading text-2xl font-medium tracking-[-0.04em] text-white" data-testid={`service-title-${service.number}`}>{service.title}</h3><p className="mt-3 text-sm leading-7 text-slate-200" data-testid={`service-description-${service.number}`}>{service.description}</p></div><div className="relative mt-6 grid grid-cols-2 gap-y-2 border-t border-white/10 pt-4">{service.items.map((item) => <span key={item} className="flex items-center gap-2 text-xs text-slate-200/90" data-testid={`service-feature-${service.number}-${item.toLowerCase().replaceAll(" ", "-")}`}><Check size={12} className="text-amber-400" />{item}</span>)}</div><span className="absolute bottom-7 right-7 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-slate-300/90 group-hover:text-amber-300" data-testid={`service-open-label-${service.number}`}>View details <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" /></span></motion.button> })}</div></div></section>

    <section id="solutions" className="relative border-b border-white/[0.06] py-24 sm:py-32 zylo-section-motion" data-testid="solutions-section"><div className="mx-auto max-w-7xl px-6 md:px-12"><SectionIntro eyebrow="03 / Solutions" title="The invisible layer behind visible progress." copy="Secure the edge, unlock intelligence, and make every part of your digital estate work in concert." /><div className="mt-16 space-y-5"><motion.article initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="relative min-h-[470px] overflow-hidden border border-white/10 bg-[#070b14]" data-testid="cybersecurity-section"><img src="https://images.unsplash.com/photo-1728739529355-31dcaefd82b7?crop=entropy&cs=srgb&fm=jpg&q=80&w=1600" alt="Abstract glowing cybersecurity shield" className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-screen" data-testid="cybersecurity-background-image" /><div className="absolute inset-0 bg-[linear-gradient(90deg,#071426_0%,rgba(7,20,38,0.88)_40%,rgba(7,20,38,0.25)_100%)]" /><motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[-20%] w-[18%] bg-gradient-to-r from-transparent via-blue-300/10 to-transparent blur-xl" animate={{ x: [0, 950] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} /><div className="relative flex min-h-[470px] flex-col justify-between p-7 sm:p-12"><div className="flex items-center justify-between"><span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-400">Secure layer / 03</span><ShieldCheck size={24} className="text-blue-400" /></div><div className="max-w-xl"><h3 className="font-heading text-4xl font-medium tracking-[-0.06em] text-white sm:text-6xl" data-testid="cybersecurity-headline">Secure Your<br /><span className="text-gradient">Digital World.</span></h3><p className="mt-6 max-w-md text-sm leading-7 text-slate-200" data-testid="cybersecurity-copy">Turn exposure into confidence with a security posture that anticipates threats, protects endpoints, and keeps your business moving.</p><div className="mt-8 max-w-2xl"><SecurityLayerVisual selected={securityLayer} onSelect={setSecurityLayer} /></div><div className="mt-5 flex max-w-2xl flex-wrap gap-2">{["Firewall", "Threat Detection", "Zero Trust", "Encryption", "Data / AI"].map((item) => <button type="button" key={item} onClick={() => setSecurityLayer(item)} className={`security-chip ${securityLayer === item ? "is-active" : ""}`}>{item}</button>)}</div><div className="mt-8"><AppButton onClick={() => scrollTo("contact")} testId="protect-business-button">Protect Your Business</AppButton></div></div><div className="absolute bottom-10 right-12 hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-200/90 lg:flex" data-testid="security-status"><span className="size-2 rounded-full bg-blue-400 shadow-[0_0_12px_#168bff]" /> Threat surface monitored</div></div></motion.article><div className="grid gap-5 lg:grid-cols-2"><motion.article initial={{ opacity: 0, x: 25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="group relative min-h-[440px] overflow-hidden border border-white/10 bg-[#07101a] p-7 sm:p-10 transition-[border-color,box-shadow] duration-300 hover:border-blue-400/50 hover:shadow-[0_18px_60px_rgba(8,120,232,0.12)]" data-testid="ai-automation-section"><img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85" alt="Close-up of a real circuit board and computing hardware" className="absolute inset-0 h-full w-full object-cover object-center opacity-65 transition-transform duration-700 group-hover:scale-[1.03]" data-testid="ai-background-image" /><div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(3,8,18,0.98)_0%,rgba(3,8,18,0.76)_42%,rgba(3,8,18,0.12)_100%)]" /><motion.div aria-hidden="true" className="pointer-events-none absolute -right-10 top-8 size-52 rounded-full border border-cyan-200/20" animate={{ scale: [0.8, 1.15, 0.8], opacity: [0.2, 0.7, 0.2] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} /><div className="relative flex h-full flex-col justify-between"><div className="flex items-center justify-between"><span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ffb36b]">Intelligence / 04</span><BrainCircuit size={24} className="text-[#ffb36b]" /></div><div><h3 className="max-w-md font-heading text-3xl font-medium tracking-[-0.05em] text-white sm:text-5xl" data-testid="ai-headline">Intelligence that moves your business forward.</h3><div className="mt-7 flex flex-wrap gap-2">{["AI Automation", "Machine Learning", "Generative AI", "Predictive Analytics", "Intelligent Workflows"].map((item) => <span key={item} className="rounded-full border border-white/15 bg-black/20 px-3 py-2 text-xs text-slate-200" data-testid={`ai-feature-${item.toLowerCase().replaceAll(" ", "-")}`}>{item}</span>)}</div></div></div></motion.article><motion.article initial={{ opacity: 0, x: 25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="group relative min-h-[440px] overflow-hidden border border-white/10 bg-[#07101a] p-7 sm:p-10 transition-[border-color,box-shadow] duration-300 hover:border-blue-400/50 hover:shadow-[0_18px_60px_rgba(8,120,232,0.12)]" data-testid="cloud-section"><img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=85" alt="Real enterprise data centre server racks with blue status lights" className="absolute inset-0 h-full w-full object-cover object-center opacity-70 transition-transform duration-700 group-hover:scale-[1.03]" data-testid="cloud-background-image" /><div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(3,8,18,0.98)_0%,rgba(3,8,18,0.72)_44%,rgba(3,8,18,0.12)_100%)]" /><div className="relative flex h-full flex-col justify-between"><div className="flex items-center justify-between"><span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ffb36b]">Cloud fabric / 05</span><Cloud size={24} className="text-[#ffb36b]" /></div><div><h3 className="max-w-md font-heading text-3xl font-medium tracking-[-0.05em] text-white sm:text-5xl" data-testid="cloud-headline">Build faster.<br /><span className="text-violet-300">Scale smarter.</span></h3><div className="mt-7 flex flex-wrap items-center gap-2" data-testid="cloud-flow"><span className="rounded border border-violet-300/30 px-3 py-2 text-xs text-slate-200">Cloud</span><ChevronRight size={13} className="text-violet-300" /><span className="rounded border border-violet-300/30 px-3 py-2 text-xs text-slate-200">Servers</span><ChevronRight size={13} className="text-violet-300" /><span className="rounded border border-violet-300/30 px-3 py-2 text-xs text-slate-200">Apps</span><ChevronRight size={13} className="text-violet-300" /><span className="rounded border border-violet-300/30 px-3 py-2 text-xs text-slate-200">Users</span></div></div></div></motion.article></div></div></div></section>

    <section id="industries" className="relative isolate overflow-hidden border-b border-white/[0.06] py-20 sm:py-28 lg:py-36 zylo-section-motion" data-testid="industries-section">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_40%,rgba(22,139,255,0.16),transparent_34%),radial-gradient(circle_at_18%_78%,rgba(34,211,238,0.08),transparent_30%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "linear-gradient(rgba(96,165,250,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.18) 1px, transparent 1px)", backgroundSize: "48px 48px", maskImage: "radial-gradient(ellipse at center, black 10%, transparent 78%)" }} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 md:px-12">
        <SectionIntro eyebrow="04 / Industries" title="Built for the pressure points that matter." copy="Context changes everything. We bring the same technical depth to the specific constraints of your industry." />
        <div className="relative mt-14 overflow-hidden rounded-[2rem] border border-blue-300/20 bg-[#071629]/85 p-5 shadow-[0_28px_100px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:p-8 lg:p-10" data-testid="industry-ai-showcase">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 size-[28rem] rounded-full bg-blue-500/10 blur-[90px]" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div className="relative z-10">
              <div className="mb-7 flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-300/10 text-cyan-200"><BrainCircuit size={18} /></span><span className="font-mono text-[9px] uppercase tracking-[0.24em] text-cyan-200">AI industry intelligence</span><span className="ml-auto flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-emerald-300"><span className="size-1.5 animate-pulse rounded-full bg-emerald-300"/>Live scan</span></div>
              <AnimatePresence mode="wait">
                {(() => { const industry = industries[activeIndustry]; const Icon = industry.icon; return <motion.div key={industry.title} initial={{ opacity: 0, y: 24, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -18, filter: "blur(5px)" }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                  <p className="font-mono text-[10px] tracking-[0.22em] text-blue-300">SECTOR / 0{activeIndustry + 1} — 0{industries.length}</p>
                  <h3 className="mt-4 font-heading text-4xl font-semibold leading-[0.98] tracking-[-0.06em] text-white sm:text-6xl">{industry.title}</h3>
                  <p className="mt-5 max-w-lg text-base leading-8 text-slate-200">{industry.detail}</p>
                  <div className="mt-8 grid max-w-lg gap-3 sm:grid-cols-2">
                    <div className="border border-white/10 bg-white/[0.035] p-4"><span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-200/90">Connected system</span><p className="mt-2 text-sm font-medium text-white">{industry.system}</p></div>
                    <div className="border border-white/10 bg-white/[0.035] p-4"><span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-200/90">Intelligence signal</span><p className="mt-2 text-sm font-medium text-cyan-200">{industry.signal}</p></div>
                  </div>
                  <div className="mt-8 flex items-center gap-3"><span className="flex size-12 items-center justify-center rounded-2xl border bg-white/[0.04]" style={{ borderColor: `${industry.accent}70`, color: industry.accent }}><Icon size={24}/></span><span className="font-mono text-[9px] uppercase leading-5 tracking-[0.18em] text-slate-200/90">Adaptive architecture<br/><strong className="text-slate-200">Designed around your sector</strong></span></div>
                </motion.div>; })()}
              </AnimatePresence>
            </div>
            <div className="relative flex min-h-[330px] items-center justify-center sm:min-h-[420px]" data-testid="industry-ai-visual">
              <motion.div aria-hidden="true" className="absolute size-[260px] rounded-full border border-cyan-200/20 sm:size-[350px]" animate={{ rotate: 360 }} transition={{ duration: 42, repeat: Infinity, ease: "linear" }}><span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_22px_rgba(103,232,249,0.95)]"/><span className="absolute bottom-[12%] right-[8%] size-2 rounded-full bg-blue-300 shadow-[0_0_18px_rgba(96,165,250,0.9)]"/></motion.div>
              <motion.div aria-hidden="true" className="absolute size-[205px] rounded-full border border-dashed border-blue-300/25 sm:size-[285px]" animate={{ rotate: -360 }} transition={{ duration: 31, repeat: Infinity, ease: "linear" }} />
              <motion.div aria-hidden="true" className="absolute size-[145px] rounded-full border border-violet-300/20 sm:size-[205px]" animate={{ rotate: 360, scale: [0.96, 1.04, 0.96] }} transition={{ rotate: { duration: 24, repeat: Infinity, ease: "linear" }, scale: { duration: 6, repeat: Infinity, ease: "easeInOut" } }} />
              <div className="absolute inset-0 opacity-70" aria-hidden="true"><svg viewBox="0 0 500 360" className="h-full w-full"><path d="M250 180 L90 70 M250 180 L410 70 M250 180 L70 270 M250 180 L430 270 M250 180 L250 28 M250 180 L250 332" stroke="rgba(96,165,250,.25)" strokeWidth="1" strokeDasharray="4 7" fill="none"/><path d="M90 70 L410 70 L430 270 L70 270 Z" stroke="rgba(34,211,238,.13)" strokeWidth="1" fill="none"/></svg></div>
              {[[18,20],[82,20],[14,76],[86,76],[50,7],[50,92]].map(([x,y], index) => <motion.span key={`industry-node-${index}`} className="absolute size-3 rounded-full border border-cyan-100/60 bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,.85)]" style={{ left: `${x}%`, top: `${y}%` }} animate={{ scale: [0.65, 1.35, 0.65], opacity: [0.35, 1, 0.35] }} transition={{ duration: 2.8 + index * 0.35, delay: index * 0.2, repeat: Infinity, ease: "easeInOut" }} />)}
              <AnimatePresence mode="wait">{(() => { const industry = industries[activeIndustry]; const Icon = industry.icon; return <motion.div key={industry.title} initial={{ opacity: 0, scale: 0.72, rotate: -12, filter: "blur(8px)" }} animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 0.82, rotate: 12, filter: "blur(5px)" }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} className="relative z-10 flex size-32 flex-col items-center justify-center rounded-[2rem] border bg-[#0b2540]/95 text-center shadow-[0_0_90px_rgba(34,211,238,.18)] sm:size-40" style={{ borderColor: `${industry.accent}80` }}><Icon size={42} style={{ color: industry.accent }} strokeWidth={1.35}/><span className="mt-4 max-w-[110px] font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-white">{industry.title}</span></motion.div>; })()}</AnimatePresence>
              <motion.div className="absolute bottom-4 left-1/2 h-1 w-3/4 -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent blur-[2px]" animate={{ opacity: [0.2, 0.8, 0.2], scaleX: [0.72, 1, 0.72] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}/>
            </div>
          </div>
          <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5"><div className="flex flex-wrap gap-2">{industries.map((industry, index) => <button key={industry.title} type="button" onClick={() => setActiveIndustry(index)} aria-pressed={activeIndustry === index} className={`rounded-full border px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] transition-all duration-300 ${activeIndustry === index ? "border-cyan-300/60 bg-cyan-300/10 text-cyan-100 shadow-[0_0_20px_rgba(34,211,238,.12)]" : "border-white/10 text-slate-200/90 hover:border-white/30 hover:text-slate-200"}`}>{industry.title}</button>)}</div><span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-200/90">Auto intelligence cycle · 0{activeIndustry + 1} / 0{industries.length}</span></div>
        </div>
      </div>
    </section>

    <section id="technologies" className="relative overflow-hidden border-b border-white/[0.06] py-24 sm:py-32 zylo-section-motion" data-testid="technologies-section"><div className="mx-auto max-w-7xl px-6 md:px-12"><div className="flex flex-col justify-between gap-7 md:flex-row md:items-end"><SectionIntro eyebrow="05 / Technology stack" title="A connected ecosystem, not a vendor list." copy="We select the right primitives for your problem, then connect them into an operating system for growth. Select a category to explore its tools and use cases." /><span className="hidden font-mono text-[10px] uppercase tracking-[0.25em] text-slate-300/90 md:block" data-testid="technology-system-label">Stack / 2026</span></div><div className="mt-16 overflow-hidden border-y border-white/10 py-3" data-testid="technology-marquee"><motion.div className="flex min-w-max gap-3" animate={{ x: [0, -760] }} transition={{ duration: 21, repeat: Infinity, ease: "linear" }}>{[...technologyGroups, ...technologyGroups].map((group, index) => <button type="button" onClick={() => setSelectedTechnology(group)} key={`${group.label}-${index}`} className="flex items-center gap-3 border border-white/10 bg-white/[0.025] px-4 py-3 text-left hover:border-blue-400/50 hover:bg-blue-400/[0.06]" data-testid={`technology-group-${index + 1}`}><span className="font-mono text-[10px] uppercase tracking-[0.16em] text-blue-400">{group.label}</span><span className="h-3 w-px bg-white/15" />{group.technologies.map((technology) => <span key={technology} className="text-xs text-slate-200">{technology}</span>)}<ArrowUpRight size={13} className="ml-2 text-slate-300/90" /></button>)}</motion.div></div>
      <div className="relative mt-8 overflow-hidden rounded-[2rem] border border-blue-300/15 bg-gradient-to-br from-[#102b49] via-[#0b1e34] to-[#091629] px-4 py-10 sm:px-8" data-testid="technology-orbit-stage">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.18),transparent_42%),linear-gradient(135deg,rgba(255,255,255,0.035),transparent_55%)]" />
        <div className="relative mx-auto flex min-h-[420px] max-w-[560px] items-center justify-center">
          <motion.div aria-hidden="true" className="absolute h-[230px] w-[230px] rounded-full border border-blue-300/20 sm:h-[290px] sm:w-[290px]" animate={{ rotate: 360 }} transition={{ duration: 27, repeat: Infinity, ease: "linear" }} />
          <motion.div aria-hidden="true" className="absolute h-[285px] w-[285px] rounded-full border border-dashed border-cyan-200/20 sm:h-[370px] sm:w-[370px]" animate={{ rotate: -360 }} transition={{ duration: 36, repeat: Infinity, ease: "linear" }} />
          <motion.div className="relative z-10 flex size-28 flex-col items-center justify-center rounded-full border border-blue-200/40 bg-[#102d4b]/90 text-center shadow-[0_0_65px_rgba(59,130,246,0.28)] sm:size-36" animate={{ scale: [1, 1.045, 1] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            <Cpu className="mb-2 text-cyan-200" size={28} /><span className="font-mono text-[9px] font-bold tracking-[0.2em] text-white sm:text-[10px]">ZYLO CORE</span><span className="mt-1 text-[8px] uppercase tracking-[0.16em] text-blue-200/70">Technology mesh</span>
          </motion.div>
          {technologyGroups.map((group, index) => {
            const angle = (index / technologyGroups.length) * Math.PI * 2 - Math.PI / 2;
            const radius = 36;
            const left = 50 + Math.cos(angle) * radius;
            const top = 50 + Math.sin(angle) * radius;
            return <motion.button key={group.label} type="button" onClick={() => setSelectedTechnology(group)} className="absolute z-20 -translate-x-1/2 -translate-y-1/2 flex min-w-[88px] flex-col items-center gap-1 rounded-xl border border-blue-200/20 bg-[#102a46]/95 px-3 py-2.5 text-center shadow-lg backdrop-blur-md transition-colors hover:border-cyan-200/70 hover:bg-[#173c60] sm:min-w-[112px] sm:px-4" style={{ left: `${left}%`, top: `${top}%` }} animate={{ y: [0, -6, 0] }} transition={{ duration: 3 + index * 0.22, repeat: Infinity, ease: "easeInOut", delay: index * 0.12 }} data-testid={`technology-orbit-${group.label.toLowerCase().replaceAll(" ", "-")}`}><span className="font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-cyan-200 sm:text-[10px]">{group.label}</span><span className="text-[9px] text-slate-200 sm:text-[10px]">{group.technologies.slice(0, 2).join(" · ")}</span></motion.button>;
          })}
        </div>
        <p className="relative mt-2 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-blue-100/55">Select a technology node to explore its platforms and use cases</p>
      </div>
      <div className="relative mx-auto mt-7 max-w-3xl" data-testid="technology-pillars">
        {(() => {
          const pillars: { title: string; copy: string; icon: IconType; tag: string }[] = [
            { title: "Cloud-native", copy: "Infrastructure that flexes with demand.", icon: Cloud, tag: "Elastic infrastructure" },
            { title: "Intelligent by default", copy: "Signals that become better decisions.", icon: Bot, tag: "AI-powered insight" },
            { title: "Secure at the edge", copy: "Controls where your data actually lives.", icon: ShieldCheck, tag: "Protection everywhere" },
          ];
          const pillar = pillars[activeTechnologyPillar];
          const PillarIcon = pillar.icon;
          return (
            <div className="relative overflow-hidden rounded-2xl border border-blue-300/20 bg-gradient-to-br from-[#102b49] via-[#0b1e34] to-[#091629] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.24)] sm:p-8" aria-live="polite">
              <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 size-48 rounded-full bg-blue-400/10 blur-3xl" />
              <AnimatePresence mode="wait">
                <motion.div key={pillar.title} initial={{ opacity: 0, x: 42, filter: "blur(5px)" }} animate={{ opacity: 1, x: 0, filter: "blur(0px)" }} exit={{ opacity: 0, x: -34, filter: "blur(4px)" }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="relative flex min-h-[142px] items-center gap-5 sm:gap-7" data-testid={`technology-pillar-${pillar.title.toLowerCase().replaceAll(" ", "-")}`}>
                  <motion.div animate={{ rotate: [0, 7, -7, 0], scale: [1, 1.05, 1] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-cyan-200/25 bg-cyan-300/[0.08] text-cyan-200 shadow-[0_0_35px_rgba(34,211,238,0.12)] sm:size-20">
                    <PillarIcon size={34} strokeWidth={1.5} />
                  </motion.div>
                  <div className="min-w-0">
                    <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.24em] text-cyan-200/75">{pillar.tag} · 0{activeTechnologyPillar + 1} / 03</p>
                    <h3 className="font-heading text-2xl font-semibold tracking-tight text-white sm:text-3xl">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-200 sm:text-base">{pillar.copy}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="relative mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="flex items-center gap-2" aria-label="Technology pillar slides">
                  {pillars.map((item, index) => <button key={item.title} type="button" onClick={() => setActiveTechnologyPillar(index)} aria-label={`Show ${item.title} slide`} aria-pressed={activeTechnologyPillar === index} className={`h-1.5 rounded-full transition-all duration-500 ${activeTechnologyPillar === index ? "w-10 bg-cyan-300" : "w-4 bg-white/20 hover:bg-white/50"}`} />)}
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => setActiveTechnologyPillar((activeTechnologyPillar + 2) % 3)} className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-slate-200 transition-colors hover:border-cyan-200/50 hover:text-white">Prev</button>
                  <button type="button" onClick={() => setActiveTechnologyPillar((activeTechnologyPillar + 1) % 3)} className="rounded-full border border-cyan-200/30 bg-cyan-300/10 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-cyan-100 transition-colors hover:bg-cyan-300/20">Next</button>
                </div>
              </div>
            </div>
          );
        })()}
      </div></div></section>

    <section id="projects" className="relative overflow-hidden border-b border-white/[0.06] py-24 sm:py-32 zylo-section-motion" data-testid="projects-section">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_48%,rgba(8,120,232,0.12),transparent_34%)]" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <SectionIntro eyebrow="06 / Selected work" title="Outcomes have a shape." copy="A few examples of what happens when architecture, people, and momentum align. Open a project to see the challenge, solution, and implementation." />
        <div className="relative mt-14 overflow-hidden rounded-3xl border border-white/10 bg-[#09182a]/80 p-4 shadow-[0_28px_90px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-7" data-testid="case-studies-carousel">
          <div className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-blue-400/10 blur-3xl" />
          <AnimatePresence mode="wait">
            {(() => { const project = caseStudies[activeProjectIndex]; const ProjectIcon = project.industry === "Healthcare" ? HeartPulse : project.industry === "Financial Services" ? Landmark : Factory; return <motion.button type="button" onClick={() => setSelectedProject(project)} key={project.number} initial={{ opacity: 0, x: 54, filter: "blur(8px)" }} animate={{ opacity: 1, x: 0, filter: "blur(0px)" }} exit={{ opacity: 0, x: -42, filter: "blur(6px)" }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} whileHover={{ scale: 1.008 }} className="group relative grid min-h-[390px] w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#102a46] via-[#0b1b2e] to-[#071321] p-7 text-left sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-12" data-testid={`case-study-card-${project.number}`}>
              <div className="absolute inset-0 opacity-70" style={{ background: `radial-gradient(circle at 78% 28%, ${["rgba(22,139,255,0.25)","rgba(139,92,246,0.25)","rgba(34,211,238,0.2)"][activeProjectIndex % 3]}, transparent 38%)` }} />
              <div className="relative z-10 flex h-full flex-col justify-between"><div className="flex items-center gap-3"><span className="font-mono text-xs tracking-[0.22em] text-cyan-300">PROJECT / {project.number}</span><span className="h-px w-12 bg-cyan-300/50" /></div><div className="mt-14 lg:mt-0"><p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-200">{project.industry}</p><h3 className="mt-4 max-w-xl font-heading text-3xl font-semibold leading-tight tracking-[-0.05em] text-white sm:text-5xl">{project.title}</h3><p className="mt-5 max-w-lg text-sm leading-7 text-slate-200 sm:text-base">{project.description}</p><div className="mt-8 inline-flex items-center gap-3 border border-cyan-300/25 bg-cyan-300/[0.07] px-4 py-3"><span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-200">Outcome</span><strong className="text-sm text-cyan-200">{project.result}</strong></div></div></div>
              <div className="relative mt-10 flex min-h-[220px] items-center justify-center lg:mt-0"><motion.div className="absolute h-[220px] w-[220px] rounded-full border border-cyan-200/20 sm:h-[290px] sm:w-[290px]" animate={{ rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }} /><motion.div className="absolute h-[165px] w-[165px] rounded-full border border-dashed border-blue-200/30 sm:h-[220px] sm:w-[220px]" animate={{ rotate: -360 }} transition={{ duration: 16, repeat: Infinity, ease: "linear" }} /><motion.div className="relative flex size-32 flex-col items-center justify-center rounded-[2rem] border border-cyan-200/30 bg-[#0b2540]/90 shadow-[0_0_75px_rgba(34,211,238,0.16)] sm:size-40" animate={{ y: [0, -8, 0], boxShadow: ["0 0 45px rgba(34,211,238,0.10)","0 0 80px rgba(34,211,238,0.24)","0 0 45px rgba(34,211,238,0.10)"] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}><ProjectIcon size={42} className="text-cyan-200" /><span className="mt-3 font-mono text-[9px] tracking-[0.2em] text-white">LIVE OUTCOME</span></motion.div><span className="absolute left-[12%] top-[18%] size-2 rounded-full bg-cyan-200 shadow-[0_0_18px_#67e8f9]" /><span className="absolute bottom-[14%] right-[14%] size-2.5 rounded-full bg-violet-300 shadow-[0_0_18px_#c4b5fd]" /></div>
              <span className="absolute bottom-5 right-6 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-200/90">Open project brief <ArrowUpRight size={14} className="text-cyan-300 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></span>
            </motion.button>; })()}
          </AnimatePresence>
          <div className="relative mt-6 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">{caseStudies.map((project, index) => <button key={project.number} type="button" onClick={() => setActiveProjectIndex(index)} aria-label={`Show project ${project.number}: ${project.title}`} aria-pressed={activeProjectIndex === index} className={`h-1.5 rounded-full transition-all duration-500 ${activeProjectIndex === index ? "w-12 bg-cyan-300" : "w-5 bg-white/20 hover:bg-white/45"}`} />)}<span className="ml-3 font-mono text-[9px] tracking-[0.18em] text-slate-200/90">0{activeProjectIndex + 1} / 0{caseStudies.length}</span></div>
            <div className="flex items-center gap-2"><button type="button" onClick={() => setActiveProjectIndex((current) => (current - 1 + caseStudies.length) % caseStudies.length)} aria-label="Previous project" className="flex size-11 items-center justify-center rounded-full border border-white/15 text-slate-200 transition-colors hover:border-cyan-300/50 hover:text-cyan-200"><ChevronRight className="rotate-180" size={18} /></button><button type="button" onClick={() => setActiveProjectIndex((current) => (current + 1) % caseStudies.length)} aria-label="Next project" className="flex size-11 items-center justify-center rounded-full border border-white/15 text-slate-200 transition-colors hover:border-cyan-300/50 hover:text-cyan-200"><ChevronRight size={18} /></button></div>
          </div>
        </div>
        <div className="mt-7 flex justify-end"><AppButton onClick={() => setSelectedProject(caseStudies[activeProjectIndex])} variant="outline" testId="view-case-studies-button">View Case Study</AppButton></div>
      </div>
    </section>

    <section className="relative isolate overflow-hidden border-b border-white/[0.06] py-24 sm:py-32 zylo-section-motion" data-testid="why-us-section">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 top-1/2 size-[38rem] -translate-y-1/2 rounded-full bg-blue-500/[0.09] blur-[110px]" />
        <div className="absolute -left-24 bottom-0 size-[28rem] rounded-full bg-cyan-500/[0.06] blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.1]" style={{ backgroundImage: "radial-gradient(rgba(103,232,249,.8) .7px, transparent .7px)", backgroundSize: "28px 28px", maskImage: "linear-gradient(90deg, transparent, black 55%, black)" }} />
        <svg viewBox="0 0 900 620" preserveAspectRatio="xMidYMid slice" className="absolute right-0 top-0 h-full w-full opacity-40" aria-hidden="true"><g stroke="rgba(96,165,250,.32)" strokeWidth="1" fill="none"><path d="M530 310 L650 110 L790 185 L835 390 L680 510 L530 310 L390 190 L650 110 M390 190 L300 420 L530 310 L680 510 M790 185 L530 310 L835 390" strokeDasharray="5 8"/></g><g fill="rgba(103,232,249,.9)"><circle cx="530" cy="310" r="5"/><circle cx="650" cy="110" r="3"/><circle cx="790" cy="185" r="4"/><circle cx="835" cy="390" r="3"/><circle cx="680" cy="510" r="4"/><circle cx="390" cy="190" r="3"/><circle cx="300" cy="420" r="3"/></g></svg>
        {Array.from({ length: 18 }, (_, index) => <motion.span key={`why-ai-particle-${index}`} className="absolute rounded-full bg-cyan-200" style={{ left: `${12 + (index * 19) % 82}%`, top: `${8 + (index * 23) % 84}%`, width: index % 4 === 0 ? 4 : 2, height: index % 4 === 0 ? 4 : 2, boxShadow: "0 0 16px rgba(103,232,249,.85)" }} animate={{ x: [0, index % 2 ? 22 : -22, 0], y: [0, index % 3 ? -34 : 34, 0], opacity: [0.12, 0.9, 0.12], scale: [0.6, 1.4, 0.6] }} transition={{ duration: 5 + (index % 6) * 1.3, delay: index * 0.17, repeat: Infinity, ease: "easeInOut" }} />)}
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.8fr]">
          <SectionIntro eyebrow="07 / Why Zylo Core" title="Calm inside complexity." copy="High-stakes technology needs a partner that brings clarity, not theatre. That is the standard we build around." />
          <div className="relative mx-auto flex h-[230px] w-full max-w-[430px] items-center justify-center overflow-hidden rounded-[2rem] border border-cyan-300/15 bg-[#071629]/65" data-testid="why-ai-neural-visual">
            <motion.div className="absolute size-[190px] rounded-full border border-cyan-300/20" animate={{ rotate: 360 }} transition={{ duration: 34, repeat: Infinity, ease: "linear" }}><span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_18px_rgba(103,232,249,.9)]"/></motion.div>
            <motion.div className="absolute size-[145px] rounded-full border border-dashed border-blue-300/30" animate={{ rotate: -360 }} transition={{ duration: 24, repeat: Infinity, ease: "linear" }}/>
            <div className="absolute inset-0 flex items-center justify-center"><svg viewBox="0 0 320 220" className="h-full w-full"><g stroke="rgba(96,165,250,.38)" strokeWidth="1.2"><path d="M160 110 L70 48 M160 110 L250 48 M160 110 L55 168 M160 110 L265 168 M70 48 L250 48 M55 168 L265 168" fill="none" strokeDasharray="4 5"/></g></svg></div>
            {[[22,22],[78,22],[17,76],[83,76],[50,10],[50,90]].map(([x,y], index) => <motion.span key={`why-node-${index}`} className="absolute size-2.5 rounded-full border border-cyan-100/70 bg-cyan-300 shadow-[0_0_16px_rgba(103,232,249,.9)]" style={{ left: `${x}%`, top: `${y}%` }} animate={{ scale: [0.65, 1.5, 0.65], opacity: [0.3, 1, 0.3] }} transition={{ duration: 2.6 + index * .3, delay: index * .18, repeat: Infinity, ease: "easeInOut" }}/>) }
            <motion.div className="relative z-10 flex size-20 items-center justify-center rounded-2xl border border-cyan-200/40 bg-[#0c2945]/95 text-cyan-100 shadow-[0_0_55px_rgba(34,211,238,.22)]" animate={{ scale: [0.94, 1.06, 0.94], boxShadow: ["0 0 35px rgba(34,211,238,.12)", "0 0 70px rgba(34,211,238,.32)", "0 0 35px rgba(34,211,238,.12)"] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}><BrainCircuit size={34}/></motion.div>
            <span className="absolute bottom-4 left-5 font-mono text-[8px] uppercase tracking-[0.2em] text-cyan-200/65">Neural intelligence mesh</span><span className="absolute right-5 top-4 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-emerald-300"><span className="size-1.5 animate-pulse rounded-full bg-emerald-300"/> Connected</span>
          </div>
        </div>
        <div className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="advantages-grid">
          {advantages.map((advantage, index) => { const Icon = advantage.icon; return <motion.div key={advantage.title} initial={{ opacity: 0, y: 28, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.65, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -8, scale: 1.02 }} className="group relative isolate overflow-hidden border border-white/10 bg-[#08182a]/75 p-6 backdrop-blur-xl" data-testid={`advantage-${index + 1}`}>
            <motion.span aria-hidden="true" className="absolute -left-1/2 top-0 h-px w-1/2 bg-gradient-to-r from-transparent via-cyan-200 to-transparent" animate={{ x: [0, 620] }} transition={{ duration: 5.5 + index * .3, delay: index * .4, repeat: Infinity, ease: "linear" }}/>
            <div className="absolute -right-10 -top-10 size-28 rounded-full bg-blue-400/10 blur-2xl transition-opacity duration-500 group-hover:bg-cyan-300/20" />
            <div className="relative flex items-center justify-between"><span className="font-mono text-[9px] tracking-[0.2em] text-slate-300/90">0{index + 1} / SIGNAL</span><motion.span className="flex size-11 items-center justify-center rounded-xl border border-blue-300/20 bg-blue-300/[0.07] text-blue-300" animate={{ y: [0, -4, 0], rotate: [0, 2, 0] }} transition={{ duration: 4 + index * .25, repeat: Infinity, ease: "easeInOut" }}><Icon size={22}/></motion.span></div>
            <h3 className="relative mt-7 font-heading text-xl font-semibold tracking-[-0.035em] text-white">{advantage.title}</h3><p className="relative mt-3 text-sm leading-7 text-slate-200">{advantage.detail}</p>
            <div className="relative mt-6 h-px overflow-hidden bg-white/10"><motion.span className="block h-full w-1/3 bg-gradient-to-r from-blue-400 via-cyan-200 to-violet-300" animate={{ x: ["-100%", "300%"] }} transition={{ duration: 4.8 + index * .25, delay: index * .35, repeat: Infinity, ease: "linear" }}/></div>
          </motion.div>; })}
        </div>
      </div>
    </section>

    <section className="relative isolate overflow-hidden border-b border-white/[0.06] py-24 sm:py-32 zylo-section-motion" data-testid="process-section">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,rgba(22,139,255,.11),transparent_48%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "linear-gradient(rgba(96,165,250,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,.25) 1px, transparent 1px)", backgroundSize: "44px 44px", maskImage: "radial-gradient(ellipse at center, black 10%, transparent 78%)" }} />
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><SectionIntro eyebrow="08 / How we work" title="Progress, made visible." copy="A measured process keeps big transformation legible, aligned, and moving." /><span className="max-w-[200px] font-mono text-[10px] uppercase leading-6 tracking-[0.18em] text-slate-200/90" data-testid="process-note">Every phase has a signal. Every signal has an owner.</span></div>
        <div className="relative mt-16" data-testid="process-timeline">
          <div aria-hidden="true" className="absolute left-[4%] right-[4%] top-8 hidden h-px overflow-hidden bg-blue-300/15 lg:block"><motion.span className="block h-full w-1/4 bg-gradient-to-r from-transparent via-cyan-200 to-transparent shadow-[0_0_16px_rgba(103,232,249,.8)]" animate={{ x: ["-100%", "500%"] }} transition={{ duration: 7, repeat: Infinity, ease: "linear" }}/></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {processSteps.map((step, index) => { const StepIcon = processStepIcons[index]; return <motion.div key={step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: .65, delay: index * .09, ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -9, borderColor: "rgba(103,232,249,.5)" }} className="group relative overflow-hidden border border-white/10 bg-gradient-to-b from-[#102640]/95 to-[#081629]/95 p-5 shadow-[0_18px_50px_rgba(0,0,0,.16)]" data-testid={`process-step-${index + 1}`}>
              <motion.div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-blue-400 via-cyan-200 to-violet-300" initial={{ scaleX: .15, opacity: .4 }} whileInView={{ scaleX: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: .9, delay: index * .1 }}/>
              <div className="relative flex items-center justify-between"><span className="font-mono text-[10px] tracking-[0.2em] text-cyan-200">PHASE / 0{index + 1}</span><span className="font-mono text-[9px] text-slate-300/90">{String(index + 1).padStart(2, "0")}/06</span></div>
              <motion.div className="relative my-8 flex size-14 items-center justify-center rounded-2xl border border-blue-300/25 bg-blue-300/[0.07] text-cyan-200" animate={{ boxShadow: ["0 0 0 rgba(34,211,238,0)", "0 0 28px rgba(34,211,238,.18)", "0 0 0 rgba(34,211,238,0)"] }} transition={{ duration: 3.4, delay: index * .28, repeat: Infinity, ease: "easeInOut" }}><StepIcon size={24} strokeWidth={1.8}/><motion.span className="absolute -right-1 -top-1 size-3 rounded-full border-2 border-[#102640] bg-cyan-200" animate={{ scale: [.7, 1.2, .7], opacity: [.5, 1, .5] }} transition={{ duration: 2.2, delay: index * .22, repeat: Infinity }}/></motion.div>
              <h3 className="font-heading text-xl font-semibold tracking-[-0.035em] text-white">{step}</h3><p className="mt-3 min-h-[52px] text-xs leading-6 text-slate-200">{index === 0 ? "Align on the opportunity and define success." : index === 1 ? "Turn requirements into clear priorities." : index === 2 ? "Shape the architecture and delivery plan." : index === 3 ? "Build, integrate and bring the solution live." : index === 4 ? "Validate controls, resilience and trust." : "Measure outcomes and continuously improve."}</p>
              <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 font-mono text-[8px] uppercase tracking-[0.16em] text-slate-200/90"><span className="size-1.5 rounded-full bg-emerald-300 shadow-[0_0_9px_rgba(110,231,183,.8)]"/> Signal verified</div>
              <motion.span aria-hidden="true" className="pointer-events-none absolute -left-1/2 top-0 h-full w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/[0.045] to-transparent" animate={{ x: [0, 520] }} transition={{ duration: 6.5, delay: index * .55, repeat: Infinity, ease: "linear" }}/>
            </motion.div>; })}
          </div>
        </div>
        <div className="mt-8 flex items-center justify-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-200/90"><BrainCircuit size={15} className="text-cyan-300"/><span>Human-led delivery · AI-assisted insight · Continuous improvement</span></div>
      </div>
    </section>

    <section className="relative isolate overflow-hidden border-b border-white/[0.06] py-28 sm:py-36 zylo-section-motion" data-testid="cta-section">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_50%_50%,rgba(8,120,232,0.18),transparent_42%),radial-gradient(circle_at_88%_18%,rgba(139,92,246,0.14),transparent_30%),radial-gradient(circle_at_12%_82%,rgba(34,211,238,0.10),transparent_28%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(148,163,184,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.07) 1px, transparent 1px)", backgroundSize: "54px 54px", maskImage: "radial-gradient(ellipse at center, black 15%, transparent 76%)" }} />
      <motion.div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 size-[min(82vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-300/15" animate={{ rotate: 360, scale: [0.94, 1.04, 0.94], opacity: [0.25, 0.7, 0.25] }} transition={{ rotate: { duration: 72, repeat: Infinity, ease: "linear" }, scale: { duration: 12, repeat: Infinity, ease: "easeInOut" }, opacity: { duration: 12, repeat: Infinity, ease: "easeInOut" } }}>
        <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_24px_rgba(103,232,249,0.9)]" />
      </motion.div>
      <motion.div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 size-[min(62vw,560px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-300/15" animate={{ rotate: -360, scale: [1.04, 0.96, 1.04] }} transition={{ rotate: { duration: 54, repeat: Infinity, ease: "linear" }, scale: { duration: 10, repeat: Infinity, ease: "easeInOut" } }}>
        <span className="absolute right-[10%] top-[15%] size-2.5 rounded-full bg-violet-200 shadow-[0_0_22px_rgba(196,181,253,0.9)]" />
      </motion.div>
      {[
        { x: "7%", y: "16%", size: 118, color: "rgba(34,211,238,0.14)", dx: 34, dy: 54, duration: 13 },
        { x: "18%", y: "70%", size: 72, color: "rgba(59,130,246,0.18)", dx: -28, dy: -42, duration: 11 },
        { x: "31%", y: "12%", size: 44, color: "rgba(139,92,246,0.2)", dx: 22, dy: 38, duration: 9 },
        { x: "43%", y: "82%", size: 92, color: "rgba(34,211,238,0.12)", dx: 38, dy: -36, duration: 15 },
        { x: "58%", y: "10%", size: 64, color: "rgba(59,130,246,0.17)", dx: -24, dy: 46, duration: 12 },
        { x: "72%", y: "76%", size: 128, color: "rgba(139,92,246,0.13)", dx: -42, dy: -30, duration: 16 },
        { x: "87%", y: "20%", size: 86, color: "rgba(34,211,238,0.13)", dx: 30, dy: 48, duration: 14 },
        { x: "94%", y: "66%", size: 54, color: "rgba(59,130,246,0.2)", dx: -32, dy: -38, duration: 10 },
        { x: "12%", y: "48%", size: 28, color: "rgba(147,197,253,0.24)", dx: 18, dy: -26, duration: 8 },
        { x: "81%", y: "48%", size: 34, color: "rgba(196,181,253,0.22)", dx: -20, dy: 28, duration: 9 },
        { x: "51%", y: "90%", size: 38, color: "rgba(103,232,249,0.2)", dx: 26, dy: -24, duration: 11 },
        { x: "64%", y: "30%", size: 22, color: "rgba(147,197,253,0.26)", dx: -16, dy: 22, duration: 7 },
      ].map((orb, index) => <motion.span key={`cta-orb-${index}`} className="absolute rounded-full border border-white/10" style={{ left: orb.x, top: orb.y, width: orb.size, height: orb.size, background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.22), ${orb.color} 42%, transparent 78%)`, boxShadow: `0 0 42px ${orb.color}`, filter: "blur(0.3px)" }} animate={{ x: [0, orb.dx, 0], y: [0, orb.dy, 0], scale: [0.88, 1.12, 0.88], opacity: [0.35, 0.9, 0.35] }} transition={{ duration: orb.duration, delay: index * 0.35, repeat: Infinity, ease: "easeInOut" }} />)}
      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center md:px-12">
        <motion.p initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }} className="font-mono text-[10px] uppercase tracking-[0.28em] text-blue-300" data-testid="cta-eyebrow">Next / Start here</motion.p>
        <motion.h2 initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.08 }} className="mx-auto mt-5 max-w-4xl font-heading text-5xl font-medium tracking-[-0.07em] text-white sm:text-7xl" data-testid="cta-headline">Ready to build<br /><span className="text-gradient">the future?</span></motion.h2>
        <motion.p initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.16 }} className="mx-auto mt-6 max-w-lg text-base leading-8 text-slate-200" data-testid="cta-copy">Let&apos;s create smarter, more secure and scalable technology solutions for your business.</motion.p>
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.24 }} className="mt-9 flex flex-wrap justify-center gap-3"><AppButton onClick={() => scrollTo("contact")} testId="start-project-button">Start a Project</AppButton><AppButton onClick={() => scrollTo("contact")} variant="outline" testId="cta-contact-button">Contact Us</AppButton></motion.div>
      </div>
    </section>

    <section id="contact" className="relative py-24 sm:py-32 zylo-section-motion" data-testid="contact-section">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <SectionIntro
              eyebrow="09 / Contact"
              title="Bring us the hard part."
              copy="Tell us where the system is under pressure. We will bring the right people, questions, and next move."
            />
            <div className="mt-12 grid gap-4" data-testid="contact-details">
              <div className="grid gap-3 sm:grid-cols-2">
                <a href="mailto:support@zylocoreit.com" className="group flex min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-sm text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]" data-testid="contact-support-email">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300"><Mail size={19} /></span>
                  <span className="min-w-0"><span className="mb-1 block font-mono text-[9px] uppercase tracking-[0.18em] text-slate-200/90">Support email</span><span className="break-all">support@zylocoreit.com</span></span>
                  <ArrowUpRight size={16} className="ml-auto shrink-0 text-slate-200/90 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300" />
                </a>
                <a href="mailto:hr@zylocoreit.com" className="group flex min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-sm text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-400/[0.06]" data-testid="contact-hr-email">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300"><Mail size={19} /></span>
                  <span className="min-w-0"><span className="mb-1 block font-mono text-[9px] uppercase tracking-[0.18em] text-slate-200/90">Careers & HR</span><span className="break-all">hr@zylocoreit.com</span></span>
                  <ArrowUpRight size={16} className="ml-auto shrink-0 text-slate-200/90 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-300" />
                </a>
              </div>
              <a href="tel:+97142955773" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-sm text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-400/[0.07]" data-testid="contact-phone">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300"><Phone size={19} /></span>
                <span><span className="mb-1 block font-mono text-[9px] uppercase tracking-[0.18em] text-slate-200/90">Landline</span>+971 4 295 5773</span>
                <ArrowUpRight size={16} className="ml-auto shrink-0 text-slate-200/90 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-300" />
              </a>
              <div className="grid grid-cols-1 gap-4" data-testid="contact-location-grid">
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-400/[0.07] to-white/[0.025] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40" data-testid="contact-uae-address">
                  <div className="grid grid-cols-[40px_minmax(0,1fr)] items-start gap-x-4 gap-y-3">
                    <span className="row-span-2 flex size-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300"><MapPin size={19} /></span>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300">UAE · </p>
                      <p className="text-sm font-semibold text-white">Dubai, United Arab Emirates</p>
                    </div>
                    <p className="min-w-0 text-sm leading-7 text-slate-200">
                      No-313, Al Khaleej Center,<br />
                      Sheikh Sabah Al-Ahmad Al-Jaber Al-Sabah St,<br />
                      Sharaf-DG Metro Station,<br />
                      Dubai, United Arab Emirates.
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-blue-400/[0.07] to-white/[0.025] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/40" data-testid="contact-india-address">
                  <div className="grid grid-cols-[40px_minmax(0,1fr)] items-start gap-x-4 gap-y-3">
                    <span className="row-span-2 flex size-10 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300"><MapPin size={19} /></span>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-300">India · Branch Office</p>
                      <p className="text-sm font-semibold text-white">Bengaluru, Karnataka</p>
                    </div>
                    <p className="min-w-0 text-sm leading-7 text-slate-200">
                      International Tech Park,<br />
                      Pattandur Agrahara, Whitefield,<br />
                      Bengaluru Main Rd,<br />
                      Karnataka, India – 560066.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
            className="relative"
          >
            <div className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-blue-400/20 via-transparent to-violet-400/15 blur-2xl" />
            <form onSubmit={submitForm} className="relative overflow-hidden rounded-3xl border border-blue-200/20 bg-gradient-to-br from-[#142b45] via-[#10243b] to-[#0b1a2d] p-6 text-white shadow-[0_28px_90px_rgba(0,0,0,0.42)] sm:p-9 lg:p-10" data-testid="contact-form">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500" />
              <div className="mb-8 flex items-start justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200/20 bg-blue-300/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-200"><Sparkles size={13} /> Start a conversation</div>
                  <h3 className="font-heading text-3xl font-semibold tracking-[-0.045em] sm:text-4xl" style={{ color: "#f8fbff" }} data-testid="contact-form-title">Send an enquiry</h3>
                  <p className="mt-2 text-sm leading-6" style={{ color: "#b8c9dc" }}>Share a few details and our team will be in touch.</p>
                </div>
                
              </div>

              <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
                <div><label htmlFor="full_name" className="mb-2 block text-xs font-semibold text-slate-200" data-testid="label-full-name">Full Name <span className="text-blue-600">*</span></label><input id="full_name" autoComplete="name" required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className="w-full rounded-xl border border-blue-100/15 bg-[#09182a]/80 px-4 py-3.5 text-sm text-slate-100 outline-none transition-all duration-200 placeholder:text-slate-200/90 hover:border-blue-200/40 focus:border-cyan-300 focus:bg-[#10243b] focus:ring-4 focus:ring-cyan-300/10" placeholder="Your name" data-testid="contact-full-name-input" /></div>
                <div><label htmlFor="company" className="mb-2 block text-xs font-semibold text-slate-200" data-testid="label-company">Company <span className="text-blue-600">*</span></label><input id="company" autoComplete="organization" required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full rounded-xl border border-blue-100/15 bg-[#09182a]/80 px-4 py-3.5 text-sm text-slate-100 outline-none transition-all duration-200 placeholder:text-slate-200/90 hover:border-blue-200/40 focus:border-cyan-300 focus:bg-[#10243b] focus:ring-4 focus:ring-cyan-300/10" placeholder="Company name" data-testid="contact-company-input" /></div>
                <div><label htmlFor="email" className="mb-2 block text-xs font-semibold text-slate-200" data-testid="label-email">Business email <span className="text-blue-600">*</span></label><input id="email" type="email" inputMode="email" autoComplete="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-blue-100/15 bg-[#09182a]/80 px-4 py-3.5 text-sm text-slate-100 outline-none transition-all duration-200 placeholder:text-slate-200/90 hover:border-blue-200/40 focus:border-cyan-300 focus:bg-[#10243b] focus:ring-4 focus:ring-cyan-300/10" placeholder="you@company.com" data-testid="contact-email-input" /></div>
                <div><label htmlFor="phone" className="mb-2 block text-xs font-semibold text-slate-200" data-testid="label-phone">Phone <span className="text-blue-600">*</span></label><input id="phone" type="tel" inputMode="tel" autoComplete="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-xl border border-blue-100/15 bg-[#09182a]/80 px-4 py-3.5 text-sm text-slate-100 outline-none transition-all duration-200 placeholder:text-slate-200/90 hover:border-blue-200/40 focus:border-cyan-300 focus:bg-[#10243b] focus:ring-4 focus:ring-cyan-300/10" placeholder="+91 000 000 0000" data-testid="contact-phone-input" /></div>
                <div className="sm:col-span-2"><label htmlFor="service_required" className="mb-2 block text-xs font-semibold text-slate-200" data-testid="label-service">Service Required <span className="text-blue-600">*</span></label><select id="service_required" required value={form.service_required} onChange={(e) => setForm({ ...form, service_required: e.target.value })} className="w-full appearance-none rounded-xl border border-blue-100/15 bg-[#09182a]/80 px-4 py-3.5 text-sm text-slate-100 outline-none transition-all duration-200 hover:border-blue-200/40 focus:border-cyan-300 focus:bg-[#10243b] focus:ring-4 focus:ring-cyan-300/10" data-testid="contact-service-select"><option value="">Select a service</option>{services.map((service) => <option key={service.title} value={service.title}>{service.title}</option>)}</select></div>
                <div className="sm:col-span-2"><label htmlFor="message" className="mb-2 block text-xs font-semibold text-slate-200" data-testid="label-message">Project details <span className="text-blue-600">*</span></label><textarea id="message" required minLength={10} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="min-h-32 w-full resize-y rounded-xl border border-blue-100/15 bg-[#09182a]/80 px-4 py-3.5 text-sm text-slate-100 outline-none transition-all duration-200 placeholder:text-slate-200/90 hover:border-blue-200/40 focus:border-cyan-300 focus:bg-[#10243b] focus:ring-4 focus:ring-cyan-300/10" placeholder="What are you trying to make possible?" data-testid="contact-message-input" /></div>
              </div>

              <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-xs leading-5 text-slate-200" data-testid="contact-form-note"><LockKeyhole size={13} className="mr-1 inline-block text-blue-600" /> Gmail will open with your details filled in. Review the message and press Send to submit your enquiry.</p>
                <Button type="submit" className="group h-12 rounded-xl bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 px-6 font-semibold text-[#211405] shadow-lg shadow-amber-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-amber-300 hover:to-orange-300 hover:shadow-xl hover:shadow-amber-600/25" data-testid="contact-submit-button">Open Gmail Draft<ArrowRight size={17} className="ml-3 transition-transform duration-300 group-hover:translate-x-1" /></Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>

    {selectedService && <DetailDialog open onClose={() => setSelectedService(null)} eyebrow={`${selectedService.number} / Service`} title={selectedService.title} description={selectedService.overview} columns={[{ title: "What we deliver", items: selectedService.deliverables }, { title: "Business outcomes", items: selectedService.outcomes }]} primaryLabel="Request this service" onPrimary={() => startEnquiry(selectedService.title)} testId="service-detail-dialog" />}
    {selectedTechnology && <DetailDialog open onClose={() => setSelectedTechnology(null)} eyebrow="Technology capability" title={selectedTechnology.label} description={selectedTechnology.summary} columns={[{ title: "Platforms & practices", items: selectedTechnology.technologies }, { title: "Best-fit use cases", items: selectedTechnology.useCases }]} primaryLabel="Talk to a specialist" onPrimary={() => startEnquiry("Digital Transformation")} testId="technology-detail-dialog" />}
    {selectedProject && <DetailDialog open onClose={() => setSelectedProject(null)} eyebrow={`${selectedProject.number} / ${selectedProject.industry}`} title={selectedProject.title} description={`Challenge — ${selectedProject.challenge} Solution — ${selectedProject.solution}`} columns={[{ title: "Implementation", items: selectedProject.implementation }, { title: "Measured result", items: [selectedProject.result, "Delivered through a secure, phased rollout", "Designed for long-term ownership"] }]} primaryLabel="Start a similar project" onPrimary={() => startEnquiry("Digital Transformation", selectedProject.title)} testId="project-detail-dialog" />}
    <Dialog open={thankYouOpen} onOpenChange={setThankYouOpen}>
      <DialogContent className="max-w-md rounded-2xl border border-cyan-300/30 bg-[#0b1b30] p-7 text-white shadow-[0_24px_80px_rgba(0,0,0,0.55)]" data-testid="enquiry-next-step-dialog">
        <DialogHeader>
          <div className="mb-3 flex size-12 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-300/10 text-cyan-300"><Check size={24} /></div>
          <DialogTitle className="text-2xl font-bold text-white">Thank you!</DialogTitle>
          <DialogDescription className="pt-2 text-sm leading-7 text-slate-200">
            Your email draft has opened in Gmail. Please review it and press Send to submit your enquiry. Our team will contact you shortly after we receive your email .
          </DialogDescription>
        </DialogHeader>
        <Button onClick={() => setThankYouOpen(false)} className="mt-4 h-11 w-full rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 font-semibold text-[#211405] hover:from-amber-300 hover:to-orange-300">Got it</Button>
      </DialogContent>
    </Dialog>
    <footer className="relative isolate overflow-hidden border-t-2 border-amber-400/70 bg-[radial-gradient(ellipse_at_12%_0%,rgba(245,158,11,0.24),transparent_36%),radial-gradient(ellipse_at_88%_100%,rgba(14,165,233,0.22),transparent_34%),linear-gradient(135deg,#102b48_0%,#10243b_48%,#071426_100%)] text-white" data-testid="site-footer">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent" />
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 py-14 md:px-12">
        <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr_1fr_1fr]" data-testid="footer-grid">
          <div className="rounded-2xl border border-amber-200/20 bg-white/[0.055] p-6 shadow-[0_18px_55px_rgba(0,0,0,0.18)] backdrop-blur-sm">
            <button className="flex items-center" onClick={() => scrollTo("home")} data-testid="footer-brand-button" aria-label="Zylo Core home">
              <span id="footer-logo-plate" data-testid="footer-logo-plate" className="flex h-[88px] w-[210px] max-w-full items-center justify-center rounded-xl border border-white/70 bg-[#f4f8ff] px-3 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.22)]">
                <img src="/zylo-core-logo.png" alt="Zylo Core Information Technology" className="block h-full w-full object-contain object-center transition-transform duration-500 hover:scale-[1.02]" />
              </span>
            </button>
            <p className="mt-6 max-w-xs text-sm leading-7 text-white/90" data-testid="footer-description">Intelligent infrastructure for businesses building what comes next.</p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-amber-200">
              <span className="size-1.5 animate-pulse rounded-full bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.9)]" /> Technology. Built for what’s next.
            </div>
          </div>
          <div className="rounded-2xl border border-cyan-200/20 bg-gradient-to-br from-white/[0.10] to-white/[0.045] p-6 shadow-[0_14px_38px_rgba(0,0,0,0.20)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/55 hover:from-white/[0.14] hover:to-white/[0.06]">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-amber-300" data-testid="footer-services-heading">Services</p>
            <div className="mt-6 space-y-4">{["Infrastructure", "Cybersecurity", "Cloud solutions", "Artificial intelligence"].map((item) => <button key={item} onClick={() => scrollTo("services")} className="block text-left text-[15px] font-medium text-slate-100 transition-all duration-200 hover:translate-x-1 hover:text-amber-300" data-testid={`footer-service-${item.toLowerCase().replaceAll(" ", "-")}`}>{item}</button>)}</div>
          </div>
          <div className="rounded-2xl border border-cyan-200/20 bg-gradient-to-br from-white/[0.10] to-white/[0.045] p-6 shadow-[0_14px_38px_rgba(0,0,0,0.20)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/55 hover:from-white/[0.14] hover:to-white/[0.06]">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-amber-300" data-testid="footer-company-heading">Company</p>
            <div className="mt-6 space-y-4">{["About", "Industries", "Technology stack", "Selected work"].map((item, index) => <button key={item} onClick={() => scrollTo(["about", "industries", "technologies", "projects"][index])} className="block text-left text-[15px] font-medium text-slate-100 transition-all duration-200 hover:translate-x-1 hover:text-amber-300" data-testid={`footer-company-${item.toLowerCase().replaceAll(" ", "-")}`}>{item}</button>)}</div>
          </div>
          <div className="rounded-2xl border border-cyan-200/20 bg-gradient-to-br from-white/[0.10] to-white/[0.045] p-6 shadow-[0_14px_38px_rgba(0,0,0,0.20)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/55 hover:from-white/[0.14] hover:to-white/[0.06]">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-amber-300" data-testid="footer-connect-heading">Connect</p>
            <div className="mt-6 space-y-4">
              <a href="mailto:support@zylocoreit.com" className="block break-all text-[15px] font-medium text-slate-100 transition-colors hover:text-amber-300" data-testid="footer-support-email-link">support@zylocoreit.com</a>
              <a href="mailto:hr@zylocoreit.com" className="block break-all text-[15px] font-medium text-slate-100 transition-colors hover:text-amber-300" data-testid="footer-hr-email-link">hr@zylocoreit.com</a>
              <a href="tel:+97142955773" className="block text-[15px] font-medium text-slate-100 transition-colors hover:text-amber-300" data-testid="footer-phone-link">+971 4 295 5773</a>
              <button onClick={() => scrollTo("contact")} className="block text-left text-sm text-white/85 transition-colors hover:text-amber-200" data-testid="footer-contact-link">Contact form</button>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-xl border border-amber-200/30 bg-[#061326]/75 px-6 py-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-100 sm:flex-row sm:items-center" data-testid="footer-bottom">
          <span data-testid="footer-copyright">© 2022 Zylo Core. All Rights Reserved.</span>
          <span className="text-amber-200" data-testid="footer-status">Designed for the next signal <span className="ml-2 inline-block animate-pulse text-amber-300">●</span></span>
        </div>
      </div>
    </footer>
  </main>;
}
