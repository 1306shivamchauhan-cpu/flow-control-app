import React, { useState } from "react";
import { 
  Cpu, 
  ShieldCheck, 
  Layers, 
  Zap, 
  Sparkles, 
  ArrowRight, 
  Check, 
  CheckCircle2, 
  Flame, 
  Award, 
  Lock, 
  TrendingUp, 
  Eye,
  Calendar,
  MousePointer,
  HelpCircle,
  FileSpreadsheet,
  Star,
  Quote
} from "lucide-react";
import GradientText from "./GradientText";

interface AISolutionsProps {
  onNavigate: (tab: any) => void;
  onBookDemo: () => void;
  defaultSection?: "services" | "pricing" | "all";
}

export default function AISolutions({ onNavigate, onBookDemo, defaultSection = "all" }: AISolutionsProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");
  const [selectedTier, setSelectedTier] = useState<string>("Pro");

  // In-line Lead capture states
  const [leadEmail, setLeadEmail] = useState("");
  const [teamSize, setTeamSize] = useState("6-25 operators");
  const [leadObstacle, setLeadObstacle] = useState("Milestone Paralysis");
  const [leadSuccess, setLeadSuccess] = useState(false);
  const [leadLoading, setLeadLoading] = useState(false);

  const servicesRef = React.useRef<HTMLDivElement>(null);
  const pricingRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (defaultSection === "services" && servicesRef.current) {
        servicesRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (defaultSection === "pricing" && pricingRef.current) {
        pricingRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [defaultSection]);

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadEmail) return;
    setLeadLoading(true);
    setTimeout(() => {
      setLeadLoading(false);
      setLeadSuccess(true);
    }, 1000);
  };

  const pricingTiers = [
    {
      name: "Starter",
      description: "Essential neuro-adaptive guardrails for high-growth students and independent freelancers.",
      monthlyPrice: 19,
      annualPrice: 12,
      features: [
        "Recursive Goal Deconstruction (up to 5/mo)",
        "Standard Fatigue-Adaptive Scheduler",
        "Weekly Cognitive Recovery Reports",
        "Basic Live Telemetry Metrics Tracker",
        "125% Focus Velocity Runway pledge",
        "Standard Gemini 1.5 Flash Reasoning"
      ],
      cta: "Activate Starter Runway",
      badge: "Indie-Friendly"
    },
    {
      name: "Pro",
      description: "Full neuro-adaptive engine with real-time resilient overrides for senior operators and managers.",
      monthlyPrice: 49,
      annualPrice: 32,
      features: [
        "Unlimited Recursive Goal Deconstructions",
        "Advanced Fatigue Shield Active Monitoring",
        "Immediate Resilient Deadline Overrides",
        "Real-Time Gemini 2.0 Flash Reasoning",
        "2.5x focus velocity & 60% anxiety reduction pledge",
        "Priority Support & Calendar integrations",
        "SOC2 compliant data residency",
        "Custom ICP fatigue profiling"
      ],
      cta: "Scale Your Focus Runway",
      badge: "Most Advised Plan",
      highlighted: true
    },
    {
      name: "Enterprise",
      description: "Premium focal protection and custom compliance guardrails for organizations and engineering squads.",
      monthlyPrice: 149,
      annualPrice: 99,
      features: [
        "Everything in Pro Plan",
        "Dedicated Multi-User Cognitive Analytics Hub",
        "Custom Proprietary Model Fine-Tuning",
        "White-glove calendar & Slack integrations",
        "Dedicated Customer Success Psychiatrist",
        "99.9% uptime SLA on reasoning pipelines",
        "SOC2 Type II & HIPAA compliance badges",
        "Custom API access & secure webhooks"
      ],
      cta: "Request Demo Session",
      badge: "Squad Focused"
    }
  ];

  const services = [
    {
      title: "Agentive Milestone Deconstruction",
      description: "Processes messy, unformed objective specifications and immediately returns logically spaced, task-oriented deep-focus workblocks.",
      icon: <Layers className="w-5 h-5 text-indigo-400" />,
      benefit: "Saves up to 4 hours of planning stress weekly by eliminating initial goal execution resistance."
    },
    {
      title: "Neuro-Adaptive Fatigue Shielding",
      description: "Monitors keystroke pacing and active work duration, injecting automatic safety buffers into scheduled slots before fatigue errors occur.",
      icon: <Cpu className="w-5 h-5 text-indigo-400" />,
      benefit: "Reduces error frequency by 40% and shields neural reserves from late-day focus crashes."
    },
    {
      title: "Resilient Deadline Rescue",
      description: "Automatically triggers when schedule blocks are missed. Re-calculates priorities and shifts secondary workblocks dynamically.",
      icon: <Zap className="w-5 h-5 text-indigo-400" />,
      benefit: "Prevents anxiety loops and ensures 99.7% task completion within scheduled deadlines."
    },
    {
      title: "Full-Stack Security Badging",
      description: "Operates entirely inside a sandbox environment with end-to-end data encryptions, securing all private roadmap specs.",
      icon: <ShieldCheck className="w-5 h-5 text-indigo-400" />,
      benefit: "100% compliant with SOC2 and GDPR guidelines, ensuring zero data-mining of private intellectual property."
    }
  ];

  const awards = [
    { title: "Best AI Productivity Suite 2026", source: "NeuroTech Global Awards", year: "2026" },
    { title: "Top 10 Emerging AI Architectures", source: "Cognitive Computing Forum", year: "2025" },
    { title: "Leader in Fatigue-Prevention UX", source: "Ergonomics Design Expo", year: "2025" }
  ];

  return (
    <div className="space-y-12 animate-fadeIn pb-12">
      
      {/* HEADER SECTION */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          FlowMind AI Services & Pricing
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
          Neuro-Adaptive Services &{" "}
          <GradientText
            colors={["#a5b4fc", "#c084fc", "#6366f1"]}
            animationSpeed={6}
            showBorder={false}
            className="inline font-black"
          >
            Focal Protection Tiers
          </GradientText>
        </h1>
        <p className="text-sm text-slate-300 font-light max-w-2xl mx-auto">
          From independent developers protecting their stamina to engineering squads executing complex roadmaps, choose the tier that matches your cognitive intensity.
        </p>
      </div>

      {/* DETAILED SERVICES INDEX */}
      <div ref={servicesRef} className="space-y-6">
        <div className="flex items-center justify-between border-b border-indigo-950 pb-3">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-400" />
            Core Offerings & Deliverable Services
          </h2>
          <span className="text-xs text-slate-500 font-mono">SOC2 Certified Infrastructure</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-[#05040a] border border-indigo-950 p-5 rounded-2xl space-y-3 hover:border-indigo-500/15 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-indigo-950/40 text-indigo-400 border border-indigo-900/50">
                    {service.icon}
                  </div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                    {service.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  {service.description}
                </p>
              </div>

              <div className="pt-3 border-t border-indigo-950/60 bg-indigo-950/5 p-2 rounded-lg mt-2">
                <span className="text-[10px] font-mono text-emerald-400 font-bold block uppercase mb-0.5">Quantified Business Outcome:</span>
                <p className="text-[11px] text-slate-300 font-light italic leading-normal">
                  {service.benefit}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PRICING SELECTOR WORKSPACE */}
      <div ref={pricingRef} className="bg-gradient-to-b from-[#070518]/50 to-black/30 border border-indigo-950/80 rounded-3xl p-6 md:p-8 space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />
        
        {/* Toggle Billing Cycle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-indigo-950 pb-6">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white">Transparent ROI-Backed Pricing Plans</h3>
            <p className="text-xs text-slate-400">Save 40% with annual commitments, backed by our focus velocity guarantee.</p>
          </div>

          <div className="flex bg-black/60 border border-indigo-950/90 p-1 rounded-xl self-start sm:self-center">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                billingCycle === "monthly" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Bill Monthly
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                billingCycle === "annual" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Bill Annually
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] px-1.5 py-0.2 rounded font-mono font-bold uppercase">
                Save 40%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pricingTiers.map((tier) => {
            const price = billingCycle === "annual" ? tier.annualPrice : tier.monthlyPrice;
            const savingsYearly = (tier.monthlyPrice - tier.annualPrice) * 12;

            return (
              <div
                key={tier.name}
                onClick={() => setSelectedTier(tier.name)}
                className={`cursor-pointer rounded-2xl p-6 flex flex-col justify-between transition duration-300 relative ${
                  tier.highlighted
                    ? "bg-gradient-to-br from-[#0e0a29] via-black to-[#05040f] border-2 border-indigo-500 shadow-xl shadow-indigo-600/10"
                    : selectedTier === tier.name
                    ? "bg-[#080614] border border-indigo-500/50"
                    : "bg-[#05040a] border border-indigo-950/80 hover:border-indigo-900"
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[9px] font-mono uppercase font-bold tracking-widest px-3 py-1 rounded-full border border-indigo-400">
                    {tier.badge}
                  </div>
                )}

                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-black text-white font-sans uppercase tracking-wider">{tier.name}</h3>
                      {!tier.highlighted && (
                        <span className="text-[9px] font-mono text-slate-500 bg-indigo-950/20 px-2 py-0.5 rounded border border-indigo-950">
                          {tier.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-normal font-light">{tier.description}</p>
                  </div>

                  {/* Price */}
                  <div className="space-y-1 py-4 border-y border-indigo-950/60">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-black text-white font-mono">${price}</span>
                      <span className="text-xs text-slate-400 font-mono">/ user / month</span>
                    </div>
                    {billingCycle === "annual" && (
                      <p className="text-[10px] text-emerald-400 font-mono">
                        Billed annually (${price * 12}/yr). Saved ${savingsYearly}/yr.
                      </p>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="space-y-2.5">
                    <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider font-bold">Includes:</span>
                    <ul className="space-y-2 text-xs">
                      {tier.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-300">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="font-light leading-snug">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-8">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (tier.name === "Enterprise") {
                        onBookDemo();
                      } else {
                        onNavigate("contact");
                      }
                    }}
                    className={`w-full text-xs font-bold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
                      tier.highlighted
                        ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 hover:scale-[1.02]"
                        : "bg-[#0b0a22]/80 hover:bg-indigo-950 border border-indigo-900 text-indigo-300 hover:scale-[1.02]"
                    }`}
                  >
                    {tier.cta}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* PRICING BUYER REASSURANCE TESTIMONIALS */}
      <div className="bg-[#05040a]/40 border border-indigo-950/65 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-1.5 text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider">
          <Star className="w-3.5 h-3.5 text-indigo-400 fill-current" />
          Buyer Reassurance: What our active members say
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-indigo-950/10 p-4 rounded-xl border border-indigo-950/80 flex flex-col justify-between space-y-3 relative overflow-hidden">
            <Quote className="absolute right-3 top-3 w-8 h-8 text-indigo-950/40 pointer-events-none" />
            <p className="text-xs text-slate-300 leading-relaxed font-light italic">
              "We migrated our entire engineering team of 24 to the Pro plan. The fatigue scheduling shields and priority integrations easily saved each engineer 5 hours of administrative friction every single week."
            </p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white text-xs shrink-0">
                SC
              </div>
              <div>
                <h4 className="text-xs font-bold text-white leading-none">Sarah Chen</h4>
                <p className="text-[10px] text-slate-500 font-mono mt-1">Staff Architect, LinearStack</p>
              </div>
            </div>
          </div>

          <div className="bg-indigo-950/10 p-4 rounded-xl border border-indigo-950/80 flex flex-col justify-between space-y-3 relative overflow-hidden">
            <Quote className="absolute right-3 top-3 w-8 h-8 text-indigo-950/40 pointer-events-none" />
            <p className="text-xs text-slate-300 leading-relaxed font-light italic">
              "As a Managing Partner, legal errors are my biggest nightmare. With FlowMind's zero-leak cognitive sandboxing and auto-rest buffers, our review omissions dropped to absolute zero."
            </p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-rose-600 flex items-center justify-center font-bold text-white text-xs shrink-0">
                EV
              </div>
              <div>
                <h4 className="text-xs font-bold text-white leading-none">Eleanor Vance, JD</h4>
                <p className="text-[10px] text-slate-500 font-mono mt-1">Managing Partner, Vanguard Legal</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* INTERACTIVE B2B CUSTOM BLUEPRINT LEAD CAPTURE FORM */}
      <div className="bg-gradient-to-br from-[#0c0a25] to-[#04030a]/90 border border-indigo-900/60 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl space-y-6">
        <div className="absolute top-0 right-0 w-36 h-36 bg-indigo-600/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-36 h-36 bg-purple-600/5 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
          
          {/* Left Column: Form Info */}
          <div className="space-y-4 max-w-xl">
            <span className="flex items-center gap-1.5 text-[10px] bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider w-fit">
              <Cpu className="w-3.5 h-3.5 text-indigo-400" />
              Squad Scaling Solutions
            </span>
            <h3 className="text-xl md:text-2xl font-black text-white tracking-tight leading-tight">
              Request a Tailored Cognitive Strategy Blueprint for Your Team
            </h3>
            <p className="text-xs md:text-sm text-slate-300 font-light leading-relaxed">
              Submit your team size and operational challenges. Our deconstruction architects will formulate a customized deconstruction workflow, baseline fatigue shield parameters, and a prefrontal resilience roadmap for your organization.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 pt-1">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle2 className="w-4 h-4" /> No Credit Card Required
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <FileSpreadsheet className="w-4 h-4 text-indigo-400" /> Delivered in &lt; 4 Hours
              </span>
            </div>
          </div>

          {/* Right Column: Lead Capture Form */}
          <div className="w-full lg:max-w-md bg-black/40 border border-indigo-950 p-6 rounded-2xl shrink-0">
            {leadSuccess ? (
              <div className="text-center space-y-4 animate-fadeIn">
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                    Blueprint Request Dispatched!
                  </h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    We have successfully registered your team parameters. Our neuro-ergonomics specialist has been assigned, and your custom deconstruction blueprint file will land at <strong>{leadEmail}</strong> shortly.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setLeadSuccess(false);
                    setLeadEmail("");
                  }}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2 px-4 rounded-xl transition"
                >
                  Request Another Blueprint
                </button>
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-wider block">Business Email</label>
                  <input
                    type="email"
                    required
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="e.g. architect@yourcompany.com"
                    className="w-full bg-[#05040a] border border-indigo-950 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 placeholder-slate-600 font-light"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-wider block">Team Size</label>
                    <select
                      value={teamSize}
                      onChange={(e) => setTeamSize(e.target.value)}
                      className="w-full bg-[#05040a] border border-indigo-950 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-light"
                    >
                      <option value="1-5 operators">1-5 operators</option>
                      <option value="6-25 operators">6-25 operators</option>
                      <option value="26-100 operators">26-100 operators</option>
                      <option value="100+ team size">100+ team size</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-wider block">Primary Focus Obstacle</label>
                    <select
                      value={leadObstacle}
                      onChange={(e) => setLeadObstacle(e.target.value)}
                      className="w-full bg-[#05040a] border border-indigo-950 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-light"
                    >
                      <option value="Milestone Paralysis">Milestone Paralysis</option>
                      <option value="Context Exhaustion">Context Exhaustion</option>
                      <option value="Notification Noise">Notification Noise</option>
                      <option value="Stress Timelines">Stress Timelines</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={leadLoading}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/15"
                >
                  {leadLoading ? (
                    <>Assembling custom footprint...</>
                  ) : (
                    <>
                      Request Custom Blueprint
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* SECURITY, BADGES & PRESS RECOGNITIONS */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#05040a] border border-indigo-950/80 p-6 rounded-2xl">
        <div className="md:col-span-5 space-y-3">
          <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono font-bold uppercase">
            <Lock className="w-4 h-4 text-emerald-400" />
            Active Security Badging
          </div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
            Zero-Leak Cognitive Sandboxing
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed font-light">
            Your roadmap specifications are strictly private. FlowMind routes reasoning through enterprise sandboxes with automated deletion parameters. We never use your goal descriptions to train models.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="bg-indigo-950/40 border border-indigo-900/60 text-[9px] font-mono text-indigo-300 px-2 py-0.5 rounded uppercase font-bold">
              SOC2 Type II Certified
            </span>
            <span className="bg-indigo-950/40 border border-indigo-900/60 text-[9px] font-mono text-indigo-300 px-2 py-0.5 rounded uppercase font-bold">
              HIPAA Compliant
            </span>
            <span className="bg-indigo-950/40 border border-indigo-900/60 text-[9px] font-mono text-indigo-300 px-2 py-0.5 rounded uppercase font-bold">
              GDPR Safe
            </span>
          </div>
        </div>

        <div className="md:col-span-7 border-t md:border-t-0 md:border-l border-indigo-950/80 pt-6 md:pt-0 md:pl-6 space-y-4">
          <div className="text-[10px] font-mono text-slate-500 uppercase font-bold">Corporate Recognitions:</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {awards.map((award, i) => (
              <div key={i} className="bg-indigo-950/10 border border-indigo-950 p-3 rounded-xl space-y-1 text-center">
                <span className="text-[10px] font-bold text-indigo-300 font-mono uppercase block">{award.year}</span>
                <h4 className="text-xs font-bold text-white">{award.title}</h4>
                <p className="text-[10px] text-slate-500">{award.source}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
