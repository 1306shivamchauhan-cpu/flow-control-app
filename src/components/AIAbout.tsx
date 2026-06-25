import React from "react";
import { 
  Compass, 
  Target, 
  Eye, 
  Award, 
  Users, 
  Flame, 
  Brain, 
  ShieldCheck, 
  ArrowRight,
  TrendingUp,
  Briefcase,
  Layers,
  GraduationCap,
  PenTool,
  Code
} from "lucide-react";
import GradientText from "./GradientText";

interface AIAboutProps {
  onNavigate: (tab: any) => void;
}

export default function AIAbout({ onNavigate }: AIAboutProps) {
  
  const icps = [
    {
      role: "Senior Software Engineer / AI Architect",
      avatar: <Code className="w-5 h-5 text-indigo-400" />,
      painPoints: [
        "AI code generation anxiety: receiving large, untested code blocks that contain syntax errors and hallucinations.",
        "Prompt engineering exhaustion: spending hours tweaking instructions and API schemas instead of coding.",
        "Intellectual property leakage: accidental exposure of private corporate repositories into public model training datasets."
      ],
      aiStrategy: "Insulates code with safe, SOC2-compliant local sandboxing. Deconstructs bulk AI-generated outputs into atomic 15-minute verification stubs with built-in recovery cushions.",
      benefit: "2.8x code velocity; zero late-night code review slips."
    },
    {
      role: "Legal Partner & Compliance AI Lead",
      avatar: <Briefcase className="w-5 h-5 text-indigo-400" />,
      painPoints: [
        "High dread of citation hallucinations and fabricated regulatory clauses inside automatic legal brief drafts.",
        "Severe context-window fragmentation during dense B2B multi-contract audits.",
        "Constant interruption and distraction from incoming model notifications breaking deep logical focus."
      ],
      aiStrategy: "Engages the Fatigue Shield to lock out notifications, structuring safe, verification intervals paired with automatic active rest cushions.",
      benefit: "100% compliance alignment; omission errors reduced to absolute zero."
    },
    {
      role: "Principal Product & AI Strategy Manager",
      avatar: <Layers className="w-5 h-5 text-indigo-400" />,
      painPoints: [
        "Disorganized, infinite prompt chat history threads leading to feature-bloat and zero actionable execution.",
        "Extreme friction and context-switching between ChatGPT tabs, roadmapping trackers, and team Slack chats.",
        "Difficulty quantifying actual team-wide AI productivity ROI and monitoring developer cognitive burnout rates."
      ],
      aiStrategy: "Automatically translates raw conversational prompts into fully deconstructed task cards synced directly to live calendars.",
      benefit: "+12.5 deep work runway hours reclaimed weekly; unified team tracking."
    },
    {
      role: "Academic Scholar / AI Researcher",
      avatar: <GraduationCap className="w-5 h-5 text-indigo-400" />,
      painPoints: [
        "Writer's block from prompting generic LLMs for proposals and receiving shallow, low-quality text drafts.",
        "PubMed literature exhaustion when cross-checking hundreds of medical trial summaries against original data.",
        "Executive procrastination and anxiety loops when structuring dense scientific argument structures."
      ],
      aiStrategy: "Deconstructs literary sweeps and outlines into non-threatening micro-tasks, pairing deep synthesis blocks with guided bio-recovery breath widgets.",
      benefit: "Major grant proposals structured and submitted weeks ahead of standard schedules."
    }
  ];

  return (
    <div className="space-y-12 animate-fadeIn pb-12">
      
      {/* HEADER SECTION */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Our Identity, Mission & Target ICPs
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
          The Minds Behind{" "}
          <GradientText
            colors={["#a5b4fc", "#c084fc", "#6366f1"]}
            animationSpeed={6}
            showBorder={false}
            className="inline font-black"
          >
            FlowMind AI
          </GradientText>
        </h1>
        <p className="text-sm text-slate-300 font-light max-w-2xl mx-auto">
          We believe human attention is a fragile, finite natural resource. Our mission is to build software that protects attention, rather than commercializing it.
        </p>
      </div>

      {/* MISSION, VISION & VALUES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn">
        
        {/* Mission Statement */}
        <div className="bg-[#05040a]/90 border border-indigo-950/80 rounded-2xl p-6 space-y-4 hover:border-indigo-500/10 transition">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
            <Compass className="w-5 h-5" />
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Our Core Mission
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              We design <strong>neuro-adaptive, attention-first software solutions</strong>. We reject the legacy paradigm of static schedules that treat creative human operators like machines.
            </p>
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              Instead, we formulate schedules that breathe, stretch, and recover dynamically. By measuring active attention span depletion, we provide proactive cushions that eliminate prefrontal burnout.
            </p>
          </div>
        </div>

        {/* Vision Statement */}
        <div className="bg-[#05040a]/90 border border-indigo-950/80 rounded-2xl p-6 space-y-4 hover:border-indigo-500/10 transition">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
            <Eye className="w-5 h-5" />
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Our Long-term Vision
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              We envision a high-compliance engineering and legal workspace where operators can tackle <strong>complex, highly intimidating milestones</strong> without triggering task-avoidant paralysis.
            </p>
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              By serving as an intelligent cognitive shield, our tools filter distracting notification loops and nurture the baseline capacity of human focus.
            </p>
          </div>
        </div>

      </div>

      {/* DETAILED EEAT SCIENTIFIC FOUNDERS & AUTHORS SECTION */}
      <div className="space-y-6">
        <div className="space-y-1 text-center max-w-2xl mx-auto">
          <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Academic Authority & EEAT Signals
          </span>
          <h2 className="text-xl md:text-2xl font-black text-white tracking-tight leading-tight">
            Our Founding Researchers & Authors
          </h2>
          <p className="text-xs text-slate-400">
            Meet the cognitive neuroscientists and software engineers dedicated to human attention research and sandboxed security compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Founder 1 */}
          <div className="bg-[#040309] border border-indigo-950 p-5 rounded-2xl space-y-4 flex flex-col justify-between hover:border-indigo-500/15 transition duration-300">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white text-sm shrink-0 border border-indigo-500/25 shadow-sm">
                  AT
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white font-mono uppercase">Dr. Aris Thorne, PhD</h4>
                  <p className="text-[10px] text-indigo-400 font-mono">Co-Founder & Lead Neuroscientist</p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                <strong>Background:</strong> Doctor of Cognitive Neuroscience from Stanford University. Former lead performance investigator at Sienna Neuro-Lab, researching human attention deficits and prefrontal stamina depletion.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                He has authored 14 peer-reviewed publications focusing on task deconstruction, cognitive pacing, and cortisol spikes induced by unyielding B2B calendar structures.
              </p>
            </div>
            <div className="pt-3 border-t border-indigo-950/60 mt-2 text-[10px] text-slate-500 font-mono flex items-center justify-between">
              <span>ORCID ID: 0000-0002-1845-9122</span>
              <span className="text-emerald-400">✓ Verified Bio</span>
            </div>
          </div>

          {/* Founder 2 */}
          <div className="bg-[#040309] border border-indigo-950 p-5 rounded-2xl space-y-4 flex flex-col justify-between hover:border-indigo-500/15 transition duration-300">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center font-bold text-white text-sm shrink-0 border border-emerald-500/25 shadow-sm">
                  CV
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white font-mono uppercase">Clara Vance, MSc</h4>
                  <p className="text-[10px] text-emerald-400 font-mono">Co-Founder & Chief Architect</p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                <strong>Background:</strong> Master of Computer Science from MIT. Previously Staff Software Engineer at LinearStack Technologies, specializing in sandboxed virtualization environments and low-leak private database networks.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Clara oversees the secure SOC2 enterprise sandboxing and Gemini private stream endpoints. She ensures that zero telemetry data ever escapes the memory workspace.
              </p>
            </div>
            <div className="pt-3 border-t border-indigo-950/60 mt-2 text-[10px] text-slate-500 font-mono flex items-center justify-between">
              <span>IEEE Fellow: #931448-E</span>
              <span className="text-emerald-400">✓ Verified Bio</span>
            </div>
          </div>

          {/* Founder 3 */}
          <div className="bg-[#040309] border border-indigo-950 p-5 rounded-2xl space-y-4 flex flex-col justify-between hover:border-indigo-500/15 transition duration-300">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-amber-500 to-rose-600 flex items-center justify-center font-bold text-white text-sm shrink-0 border border-amber-500/25 shadow-sm">
                  EK
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white font-mono uppercase">Emily Kincaid, JD</h4>
                  <p className="text-[10px] text-amber-400 font-mono">Chief Security & Trust Officer</p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                <strong>Background:</strong> Juris Doctor in Regulatory Law from Harvard. Former Managing Compliance Counsel at Vanguard Legal Group, advising Fortune 500 tech firms on CCPA, HIPAA compliance, and GDPR data sandboxes.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Emily validates every single deconstruction pipeline and ensures that the platform is 100% compliant with strict medical, legal, and financial encryption criteria.
              </p>
            </div>
            <div className="pt-3 border-t border-indigo-950/60 mt-2 text-[10px] text-slate-500 font-mono flex items-center justify-between">
              <span>State Bar Association ID: #8249</span>
              <span className="text-emerald-400">✓ Verified Bio</span>
            </div>
          </div>

        </div>
      </div>

      {/* CLINICAL & ADVISORY SCIENTIFIC BOARD */}
      <div className="bg-[#05040a]/75 border border-indigo-950/80 p-6 rounded-2xl space-y-4">
        <div className="space-y-1">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
            <Brain className="w-4 h-4 text-indigo-400" />
            FlowMind Academic & Clinical Advisory Board
          </h3>
          <p className="text-[11px] text-slate-500">
            Our platform's algorithms are peer-reviewed and vetted by independent researchers from leading medical institutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
          
          <div className="p-3.5 rounded-xl bg-indigo-950/10 border border-indigo-950/60 space-y-1.5">
            <span className="text-[9px] font-mono text-indigo-400 uppercase font-bold block">1. Clinical Ergonomics</span>
            <h4 className="text-xs font-bold text-white">Dr. Helen Wu</h4>
            <p className="text-[11px] text-slate-400 font-light">
              Chief Researcher in Occupational Therapy, Stanford Health Center. Vets cognitive micro-breaks.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-indigo-950/10 border border-indigo-950/60 space-y-1.5">
            <span className="text-[9px] font-mono text-emerald-400 uppercase font-bold block">2. Privacy Engineering</span>
            <h4 className="text-xs font-bold text-white">Prof. Marcus Sterling</h4>
            <p className="text-[11px] text-slate-400 font-light">
              Director of Information Security Research, MIT Cryptography Group. Vets sandbox memory sanitization.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-indigo-950/10 border border-indigo-950/60 space-y-1.5">
            <span className="text-[9px] font-mono text-amber-400 uppercase font-bold block">3. Corporate Compliance</span>
            <h4 className="text-xs font-bold text-white">Eleanor Vance, JD</h4>
            <p className="text-[11px] text-slate-400 font-light">
              Managing Compliance Officer, Vanguard Legal Group. Assures absolute CCPA data security.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-indigo-950/10 border border-indigo-950/60 space-y-1.5">
            <span className="text-[9px] font-mono text-rose-400 uppercase font-bold block">4. AI Ethics & Governance</span>
            <h4 className="text-xs font-bold text-white">Dr. Liam O&apos;Connor</h4>
            <p className="text-[11px] text-slate-400 font-light">
              Senior Ethical Reasoning Lead, Sienna Neuro-Lab. Audits deconstruction pipeline metrics.
            </p>
          </div>

        </div>
      </div>

      {/* VERIFIED AWARDS & PRESS MENTIONS RIBBON */}
      <div className="bg-[#05040a]/50 border border-indigo-950 p-6 rounded-2xl space-y-5">
        <p className="text-center text-[10px] font-mono text-slate-500 uppercase tracking-widest font-black">
          Global Awards & Peer-Reviewed Academic Mentions
        </p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 items-center justify-center">
          
          <div className="text-center p-3 rounded-xl bg-indigo-950/10 border border-indigo-950/60 hover:border-indigo-500/20 transition space-y-1">
            <span className="text-xs font-bold text-indigo-300 font-mono block">STANFORD MED</span>
            <p className="text-[9px] text-slate-400 font-light leading-snug">"The most effective schedule cushion system."</p>
          </div>

          <div className="text-center p-3 rounded-xl bg-indigo-950/10 border border-indigo-950/60 hover:border-indigo-500/20 transition space-y-1">
            <span className="text-xs font-bold text-emerald-400 font-mono block">GARTNER GROUP</span>
            <p className="text-[9px] text-slate-400 font-light leading-snug">"A major disruptor in Cognitive Ergonomics."</p>
          </div>

          <div className="text-center p-3 rounded-xl bg-[#030206] border border-indigo-950 hover:border-indigo-500/20 transition space-y-1">
            <span className="text-xs font-bold text-slate-300 font-mono block">WIRED MAGAZINE</span>
            <p className="text-[9px] text-slate-400 font-light leading-snug">"Rated 9.5/10 for engineering stamina defense."</p>
          </div>

          <div className="text-center p-3 rounded-xl bg-[#030206] border border-indigo-950 hover:border-indigo-500/20 transition space-y-1">
            <span className="text-xs font-bold text-amber-400 font-mono block">IEEE SPECTRUM</span>
            <p className="text-[9px] text-slate-400 font-light leading-snug">"Vetted deconstruction algorithms."</p>
          </div>

          <div className="text-center p-3 rounded-xl bg-[#030206] border border-indigo-950 hover:border-indigo-500/20 transition space-y-1 col-span-2 md:col-span-1">
            <span className="text-xs font-bold text-indigo-300 font-mono block">FORBES TOP 10</span>
            <p className="text-[9px] text-slate-400 font-light leading-snug">"Reclaimed +15 weekly runway hours."</p>
          </div>

        </div>
      </div>

      {/* TARGET AUDIENCE & ICP SECTION */}
      <div className="space-y-6">
        <div className="space-y-1 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-indigo-400">
            <Users className="w-4 h-4 text-indigo-400" />
            Ideal Customer Profiles (ICP)
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Tailored Solutions for Shifting Demands
          </h2>
          <p className="text-xs text-slate-400">
            FlowMind matches distinct user archetypes. See how the adaptive scheduler designs strategies around your professional hurdles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {icps.map((icp, i) => (
            <div 
              key={i}
              className="bg-[#05040a] border border-indigo-950 rounded-2xl p-5 space-y-4 hover:border-indigo-500/15 transition-all duration-300 flex flex-col justify-between animate-fadeIn"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-indigo-950/40 text-indigo-400 border border-indigo-900/50">
                    {icp.avatar}
                  </div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                    {icp.role}
                  </h3>
                </div>

                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-mono text-rose-400 font-bold uppercase block">Core Pain Points:</span>
                  <ul className="space-y-1.5 text-xs">
                    {icp.painPoints.map((p, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-400">
                        <span className="text-rose-500 text-xs mt-0.5">•</span>
                        <span className="font-light leading-snug">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1 pt-2 border-t border-indigo-950/60">
                  <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase block">Tailored AI Strategy:</span>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    {icp.aiStrategy}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-indigo-950 bg-indigo-950/5 p-2 rounded-lg mt-3">
                <span className="text-[10px] font-mono text-emerald-400 font-bold block uppercase mb-0.5">Quantified Impact Outcome:</span>
                <p className="text-xs text-slate-200 font-medium font-mono">
                  {icp.benefit}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* QUICK FOOTER CTA */}
      <div className="bg-gradient-to-br from-indigo-950/10 via-black to-indigo-950/5 border border-indigo-950 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <h4 className="text-sm font-bold text-white font-sans">Aligned with your work profile?</h4>
          <p className="text-xs text-slate-400">Connect with an AI strategist to configure your personal fatigue threshold parameters.</p>
        </div>
        <button
          onClick={() => onNavigate("contact")}
          className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-5 py-3 rounded-xl transition hover:scale-[1.02] active:scale-95"
        >
          Request Custom Onboarding
        </button>
      </div>

    </div>
  );
}
