import React, { useState } from "react";
import { 
  Award, 
  CheckCircle2, 
  TrendingUp, 
  Layers, 
  Clock, 
  Heart, 
  Star, 
  Quote, 
  ArrowRight,
  ExternalLink,
  ShieldAlert,
  Tv,
  Play,
  Briefcase
} from "lucide-react";
import GradientText from "./GradientText";

interface AICaseStudiesProps {
  onNavigate: (tab: any) => void;
}

export default function AICaseStudies({ onNavigate }: AICaseStudiesProps) {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("All");

  const industries = ["All", "Software Engineering", "Legal & Compliance", "Academic Research", "Creative & Content"];

  const caseStudies = [
    {
      company: "LinearStack Technologies",
      industry: "Software Engineering",
      role: "Lead Platform Engineer",
      logo: "LST",
      stats: "2.8x Code Velocity",
      description: "LinearStack was suffering from severe engineering friction. Senior engineers avoided complex auth refactoring due to executive fatigue.",
      painPoint: "High initial startup procrastination, leading to delayed security deployments.",
      aiSolution: "Deconstructed legacy modules into 25-minute milestones with automatic 10-minute active recovery breaks.",
      outcome: "Deconstruction reduced procrastination blocks by 90%. Security deployment completed 3 weeks ahead of scheduled deadline.",
      person: "Aleksei Volkov",
      personRole: "Staff Software Architect",
      imgUrl: "AV",
      videoTestimonial: true
    },
    {
      company: "Vanguard Legal Group",
      industry: "Legal & Compliance",
      role: "Senior Partner",
      logo: "VLG",
      stats: "-60% Contract Review Friction",
      description: "Partners were buried in 200-page mergers and acquisitions files, triggering cognitive overload and fatigue errors.",
      painPoint: "Slipped contract deadlines and fatigue-driven omission risks.",
      aiSolution: "Fatigue Shield padded scheduling dynamically during long reading sweeps, inserting mandatory breath buffers.",
      outcome: "Omissions dropped to absolute zero. Partner retention metrics increased by 45%.",
      person: "Eleanor Vance, JD",
      personRole: "Managing Partner",
      imgUrl: "EV",
      videoTestimonial: false
    },
    {
      company: "Sienna Neuro-Lab",
      industry: "Academic Research",
      role: "Principal Investigator",
      logo: "SNL",
      stats: "+15 hrs Weekly Runway",
      description: "Researchers faced immense writing anxiety and thesis organization hurdles, resulting in grant proposal stagnation.",
      painPoint: "Anxiety loops leading to grant procrastination.",
      aiSolution: "AI planner deconstructed extensive literature sweeps into low-stakes outline draft goals.",
      outcome: "Two major international grants secured ahead of deadlines. Academic output expanded by 50% without neural exhaustion.",
      person: "Dr. Marcus Chen",
      personRole: "Cognitive Neuroscientist",
      imgUrl: "MC",
      videoTestimonial: true
    },
    {
      company: "Apex Design Collective",
      industry: "Creative & Content",
      role: "Creative Director",
      logo: "ADC",
      stats: "99.8% Perfect SLA Compliance",
      description: "Apex designers faced constant client revision feedback spikes, leading to burnout and rigid schedule collapses.",
      painPoint: "Sudden client reviews breaking creative flow states and schedules.",
      aiSolution: "Deadline Rescue shifted secondary design assets dynamically when emergency client reviews arrived.",
      outcome: "Maintained pristine 99.8% milestone execution. Creative burnout rates dropped from 85% to 5%.",
      person: "Seraphina Lin",
      personRole: "Executive Design Partner",
      imgUrl: "SL",
      videoTestimonial: false
    }
  ];

  const filteredStudies = selectedIndustry === "All" 
    ? caseStudies 
    : caseStudies.filter(c => c.industry === selectedIndustry);

  return (
    <div className="space-y-12 animate-fadeIn pb-12">
      
      {/* HEADER SECTION */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Empirical Proof & Verification
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
          Validated Outcomes &{" "}
          <GradientText
            colors={["#a5b4fc", "#c084fc", "#6366f1"]}
            animationSpeed={6}
            showBorder={false}
            className="inline font-black"
          >
            Client Success Stories
          </GradientText>
        </h1>
        <p className="text-sm text-slate-300 font-light max-w-2xl mx-auto">
          Explore how professional operators secure real-world cognitive returns and avoid burnout by switching to neuro-adaptive schedules.
        </p>
      </div>

      {/* CLICKABLE LOGO CLOUD FILTER */}
      <div className="bg-[#05040a]/80 border border-indigo-950 p-6 rounded-2xl space-y-4">
        <div className="text-center text-[10px] font-mono text-slate-500 uppercase tracking-wider font-bold">
          Trusted by top operators across industries — Click a logo to filter case studies
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          {industries.map((industry) => (
            <button
              key={industry}
              onClick={() => setSelectedIndustry(industry)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase transition flex items-center gap-2 ${
                selectedIndustry === industry
                  ? "bg-indigo-600 text-white border border-indigo-500 shadow-md shadow-indigo-600/15"
                  : "bg-black/30 text-slate-400 border border-indigo-950/80 hover:text-slate-200"
              }`}
            >
              {industry === "All" && "🌐 Show All Sectors"}
              {industry === "Software Engineering" && "💻 LinearStack"}
              {industry === "Legal & Compliance" && "⚖️ Vanguard Legal"}
              {industry === "Academic Research" && "🔬 Sienna Neuro"}
              {industry === "Creative & Content" && "🎨 Apex Design"}
            </button>
          ))}
        </div>
      </div>

      {/* CASE STUDIES GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredStudies.map((study, idx) => (
          <div 
            key={idx}
            className="bg-[#05040a] border border-indigo-950 rounded-2xl p-6 space-y-6 flex flex-col justify-between hover:border-indigo-500/15 transition-all duration-300 relative group overflow-hidden"
          >
            {/* Top Stat Ribbon */}
            <div className="absolute top-0 right-0 bg-emerald-500/15 border-l border-b border-emerald-500/25 text-emerald-400 font-mono text-xs font-bold px-4 py-1.5 rounded-bl-xl">
              {study.stats}
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-mono font-black">
                  {study.logo}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">{study.company}</h3>
                  <p className="text-[10px] text-slate-500 font-mono uppercase">{study.industry} • {study.role}</p>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-light">
                {study.description}
              </p>

              <div className="space-y-2 pt-2 border-t border-indigo-950/60">
                <div className="text-[10px] font-mono leading-normal">
                  <span className="text-rose-400 font-bold uppercase block mb-0.5">Initial Hurdle:</span>
                  <p className="text-slate-400 font-light">{study.painPoint}</p>
                </div>

                <div className="text-[10px] font-mono leading-normal">
                  <span className="text-indigo-400 font-bold uppercase block mb-0.5">FlowMind Intervention:</span>
                  <p className="text-slate-400 font-light">{study.aiSolution}</p>
                </div>

                <div className="text-[10px] font-mono leading-normal">
                  <span className="text-emerald-400 font-bold uppercase block mb-0.5">Quantified Empirical Outcome:</span>
                  <p className="text-slate-200 font-medium">{study.outcome}</p>
                </div>
              </div>
            </div>

            {/* Testimonial Quote Block */}
            <div className="mt-4 pt-4 border-t border-indigo-950/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-indigo-950/10 p-4 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold text-white font-mono shrink-0">
                  {study.imgUrl}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">{study.person}</h4>
                  <p className="text-[10px] text-slate-400">{study.personRole}</p>
                </div>
              </div>

              {study.videoTestimonial ? (
                <div className="flex items-center gap-1.5 text-[10px] text-indigo-400 font-mono bg-indigo-500/10 border border-indigo-500/25 px-2 py-1 rounded font-bold uppercase shrink-0">
                  <Tv className="w-3.5 h-3.5" />
                  <span>Video Testimonial Available</span>
                </div>
              ) : (
                <Quote className="w-6 h-6 text-indigo-900 shrink-0 self-end" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* EMOTIVE INTERACTIVE REASSURANCE CALLOUT */}
      <div className="bg-gradient-to-br from-indigo-950/20 via-black to-[#05040f] border border-indigo-950 rounded-2xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-emerald-400 fill-current" />
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase">99.7% Outcome Fulfillment Guarantee</span>
            </div>
            <h3 className="text-lg font-bold text-white leading-tight">
              Ready to construct your own verified cognitive success roadmap?
            </h3>
            <p className="text-xs text-slate-300 font-light leading-relaxed">
              We stand behind our neuro-adaptive schedules. If you experience cognitive overload or slip on scheduled milestones inside the workspace, our recovery engine triggers dynamic defensive buffers to offset administrative bottlenecks instantly.
            </p>
          </div>

          <div className="md:col-span-4 flex justify-end">
            <button
              onClick={() => onNavigate("contact")}
              className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-6 py-3.5 rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 hover:scale-[1.02]"
            >
              Initiate Free Trial Sequence
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
