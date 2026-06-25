import React, { useState } from "react";
import { 
  Sparkles, 
  Brain, 
  Zap, 
  TrendingUp, 
  Check, 
  ChevronUp, 
  ChevronDown, 
  Clock, 
  ShieldCheck,
  Play
} from "lucide-react";
import GradientText from "./GradientText";

interface BrandHeroProps {
  onSimulateGoal?: (title: string) => void;
  onTriggerRescue?: () => void;
}

export default function BrandHero({ onSimulateGoal, onTriggerRescue }: BrandHeroProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [activeDemoTab, setActiveDemoTab] = useState<"planner" | "recovery" | "coaching">("planner");
  const [isCustomizable, setIsCustomizable] = useState<boolean>(true);

  return (
    <div className="bg-gradient-to-br from-indigo-950/30 to-[#121026]/40 border border-indigo-900/35 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl transition-all duration-500">
      
      {/* Background ambient light */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header section of the Brand Hero */}
      <div className="flex justify-between items-start gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-mono font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-indigo-400" />
              Brand Introduction
            </span>
            <span className="text-[10px] bg-purple-500/10 border border-purple-500/20 text-purple-300 font-mono font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Neuro-Adaptive
            </span>
          </div>
          
          <div className="space-y-3">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight max-w-4xl">
              Deconstruct Milestones. Sustain Flow.{" "}
              <span className="block sm:inline">
                Shield Your Focus with{" "}
                <GradientText
                  colors={["#a5b4fc", "#c084fc", "#6366f1"]}
                  animationSpeed={6}
                  showBorder={false}
                  className="inline font-black"
                >
                  FlowMind AI
                </GradientText>
              </span>
            </h1>
            <p className="text-sm md:text-base text-slate-300 max-w-3xl font-light leading-relaxed">
              The ultimate neuro-adaptive companion that automatically breaks complex goals into deep-focus intervals, calculates real-time cognitive loads, and registers protective recovery buffers to eliminate burnout.
            </p>
            
            {/* Core Problem Callout */}
            <div className="mt-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl p-4 max-w-3xl flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-rose-500/20 flex items-center justify-center text-rose-300 mt-0.5 shrink-0">
                <Brain className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs font-mono font-bold text-rose-300 uppercase tracking-wider">
                  The Key Problem FlowMind AI Addresses:
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Traditional productivity tools demand rigid schedules, ignoring cognitive fatigue and complex goal overload. This leads directly to <strong>analysis paralysis</strong> (being overwhelmed by large milestones) or <strong>burnout</strong> (late-day mental fatigue slumps). FlowMind AI dynamically partitions your goals and buffers your schedule in response to real-time cognitive loads to preserve your focal energy.
                </p>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-indigo-950/60 border border-indigo-900/45 hover:border-indigo-800/60 hover:bg-indigo-900/50 p-2 rounded-xl text-indigo-300 hover:text-white transition active:scale-95 flex items-center gap-1.5 text-xs font-mono font-bold shrink-0"
          title={isOpen ? "Collapse guide" : "Expand guide"}
        >
          {isOpen ? (
            <>
              <span className="hidden sm:inline">COLLAPSE</span>
              <ChevronUp className="w-4 h-4" />
            </>
          ) : (
            <>
              <span className="hidden sm:inline">WHAT IS THIS?</span>
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </>
          )}
        </button>
      </div>

      {/* Expandable Core Pillars & Sandbox */}
      {isOpen && (
        <div className="mt-6 pt-6 border-t border-indigo-950/70 space-y-6">
          
          {/* Three pillars layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <div className="bg-[#090812]/50 hover:bg-[#0c0a18]/60 p-4 rounded-2xl border border-indigo-950/50 transition-all duration-300">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center text-indigo-400 mb-3">
                <Brain className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-white mb-1.5 font-sans">
                1. Full-Stack Task Planner
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Our Planner Agent translates abstract milestones into atomic, 30-minute deep focus intervals. Perfect for breaking down complex research, code bases, or designs.
              </p>
            </div>

            <div className="bg-[#090812]/50 hover:bg-[#0c0a18]/60 p-4 rounded-2xl border border-indigo-950/50 transition-all duration-300">
              <div className="w-8 h-8 rounded-xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-rose-400 mb-3">
                <Zap className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-white mb-1.5 font-sans">
                2. Burnout Mitigation
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Dynamically computes cognitive load and burnout risks in real time. If fatigue indexes spike, the Recovery Agent instantly creates protective interval cushions.
              </p>
            </div>

            <div className="bg-[#090812]/50 hover:bg-[#0c0a18]/60 p-4 rounded-2xl border border-indigo-950/50 transition-all duration-300">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 mb-3">
                <TrendingUp className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-white mb-1.5 font-sans">
                3. Proactive AI Coaching
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Evaluates completed cycles and timeframe consistency to output actionable behavioral suggestions and custom scheduling advice.
              </p>
            </div>

          </div>

          {/* Benefit-Focused Solution Grid */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-300">
                How FlowMind AI Solves Your Core Productivity Challenges
              </h3>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Problem 1 */}
              <div className="bg-[#090812]/40 border border-indigo-950 p-5 rounded-2xl flex gap-4 items-start hover:border-indigo-900/30 transition duration-300">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
                  <Brain className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-mono font-bold text-indigo-300 uppercase">
                    Challenge: Goal Paralysis & Vague Targets
                  </h4>
                  <p className="text-sm font-bold text-white">
                    Overwhelmed by abstract, massive projects?
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed font-light">
                    Sustained work gets stalled before it begins. FlowMind's <strong className="text-indigo-300 font-medium">Deconstructive Task-Partitioning</strong> translates abstract milestones into granular 30-minute hyper-focused sprints with clear-cut, micro-objectives so starting is effortless.
                  </p>
                </div>
              </div>

              {/* Problem 2 */}
              <div className="bg-[#090812]/40 border border-indigo-950 p-5 rounded-2xl flex gap-4 items-start hover:border-indigo-900/30 transition duration-300">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 shrink-0 mt-0.5">
                  <Zap className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-mono font-bold text-rose-300 uppercase">
                    Challenge: Fatigue & Late-Day Slumps
                  </h4>
                  <p className="text-sm font-bold text-white">
                    Hitting a cognitive wall mid-afternoon?
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed font-light">
                    Forcing focus under exhaustion damages neural stamina. FlowMind's <strong className="text-rose-300 font-medium">Adaptive Resilience Buffer</strong> dynamically schedules restorative break intervals to lower cognitive load, keeping you sharp without entering the red zone.
                  </p>
                </div>
              </div>

              {/* Problem 3 */}
              <div className="bg-[#090812]/40 border border-indigo-950 p-5 rounded-2xl flex gap-4 items-start hover:border-indigo-900/30 transition duration-300">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-mono font-bold text-amber-300 uppercase">
                    Challenge: Missed Milestones & Setbacks
                  </h4>
                  <p className="text-sm font-bold text-white">
                    Distractions throwing your entire day off?
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed font-light">
                    When typical rigid calendars fail, panic sets in. FlowMind's <strong className="text-amber-300 font-medium">Proactive Deadline Rescue</strong> immediately pivots to recalculate focus margins, creating rescue blocks today to salvage your output before real deadlines slip.
                  </p>
                </div>
              </div>

              {/* Problem 4 */}
              <div className="bg-[#090812]/40 border border-indigo-950 p-5 rounded-2xl flex gap-4 items-start hover:border-indigo-900/30 transition duration-300">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-mono font-bold text-emerald-300 uppercase">
                    Challenge: Stagnant Work Habits
                  </h4>
                  <p className="text-sm font-bold text-white">
                    Unsure which tasks drain your mental reserves?
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed font-light">
                    Proactive growth requires objective observation. FlowMind's <strong className="text-emerald-300 font-medium">Empirical Trend Coaching</strong> provides continuous feedback on focal consistency index, providing tailored behavioral advice to optimize your focus windows.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Core Tour Playground */}
          <div className="bg-[#07060f]/80 rounded-2xl border border-indigo-950/80 overflow-hidden">
            <div className="border-b border-indigo-950 p-4 bg-indigo-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-300">
                  Interactive AI Engine Sandbox
                </span>
              </div>
              
              {/* Sandbox Tab selectors */}
              <div className="flex gap-1.5 bg-black/40 p-1 rounded-lg border border-indigo-950/40">
                <button
                  onClick={() => setActiveDemoTab("planner")}
                  className={`px-3 py-1 rounded text-[10px] font-mono font-bold uppercase transition ${
                    activeDemoTab === "planner"
                      ? "bg-indigo-600 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Planner
                </button>
                <button
                  onClick={() => setActiveDemoTab("recovery")}
                  className={`px-3 py-1 rounded text-[10px] font-mono font-bold uppercase transition ${
                    activeDemoTab === "recovery"
                      ? "bg-indigo-600 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Fatigue Shield
                </button>
                <button
                  onClick={() => setActiveDemoTab("coaching")}
                  className={`px-3 py-1 rounded text-[10px] font-mono font-bold uppercase transition ${
                    activeDemoTab === "coaching"
                      ? "bg-indigo-600 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  AI Coaching
                </button>
              </div>
            </div>

            <div className="p-5 flex flex-col md:flex-row gap-6 items-start md:items-center">
              <div className="flex-1 space-y-3">
                {activeDemoTab === "planner" && (
                  <>
                    <h4 className="text-sm font-bold text-white flex items-center gap-1.5 font-sans">
                      <Brain className="w-4 h-4 text-indigo-400" />
                      Milestone Decomposition Agent
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed font-light">
                      Large tasks often cause analysis paralysis. Below you can immediately seed a pre-configured goal template to witness how the full-stack agent creates granular schedule checkpoints automatically.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1.5">
                      <button
                        onClick={() => onSimulateGoal?.("Deconstruct Deep Learning Model Architecture")}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-mono font-semibold text-[10px] px-3  py-1.5 rounded-lg transition active:scale-95 flex items-center gap-1 border border-indigo-500/20 shadow-md shadow-indigo-600/15"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        Seed AI Architecture Project
                      </button>
                      <button
                        onClick={() => onSimulateGoal?.("Formulate Cloud Security Compliance Framework")}
                        className="bg-[#121026] hover:bg-indigo-950/60 text-indigo-300 hover:text-white font-mono font-semibold text-[10px] px-3 py-1.5 rounded-lg transition border border-indigo-900/30"
                      >
                        Seed Security Compliance Goal
                      </button>
                    </div>
                  </>
                )}

                {activeDemoTab === "recovery" && (
                  <>
                    <h4 className="text-sm font-bold text-white flex items-center gap-1.5 font-sans">
                      <Zap className="w-4 h-4 text-rose-400" />
                      Dynamic Fatigue Cushioning
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed font-light">
                      When cognitive stress climbs past 80%, the schedule shouldn't remain rigid. Clicking below triggers the **Recovery Agent** to instantly compress target blocks and push protective buffers to prevent stress accumulation.
                    </p>
                    <button
                      onClick={onTriggerRescue}
                      className="bg-rose-950/40 hover:bg-rose-900/50 text-rose-300 hover:text-white font-mono font-semibold text-[10px] px-3.5 py-1.5 rounded-lg transition active:scale-95 flex items-center gap-1.5 border border-rose-900/50 shadow-md shadow-rose-900/5"
                    >
                      <ShieldCheck className="w-4 h-4 text-rose-400" />
                      Simulate Burnout Alert & Reschedule
                    </button>
                  </>
                )}

                {activeDemoTab === "coaching" && (
                  <>
                    <h4 className="text-sm font-bold text-white flex items-center gap-1.5 font-sans">
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                      Empirical Performance Analytics
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed font-light">
                      FlowMind calculates efficiency based on actual focal consistency. In the bottom logs, the AI Coach generates interactive behavioral advice daily. You can log focal sessions or complete current sub-tasks to update your statistics live!
                    </p>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 bg-emerald-950/30 border border-emerald-900/20 px-3 py-1.5 rounded-lg w-fit">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Consistency: <strong>94% Optimal Buffer Margin</strong></span>
                    </div>
                  </>
                )}
              </div>

              {/* Graphical visualizer matching the brand's look */}
              <div className="w-full md:w-56 shrink-0 bg-[#06040d] border border-indigo-950/60 p-4 rounded-xl flex flex-col justify-between h-36 font-mono text-[10px]">
                <div className="flex justify-between items-center text-slate-500">
                  <span>AI SYSTEM ENGINE</span>
                  <span className="text-emerald-400">ONLINE</span>
                </div>
                
                <div className="space-y-2 py-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Decomposition Rate:</span>
                    <span className="text-indigo-400 font-bold">14 steps/min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Target Safety Buffer:</span>
                    <span className="text-indigo-400 font-bold">15-min gap</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Stress Risk Margin:</span>
                    <span className="text-indigo-400 font-bold">Optimal</span>
                  </div>
                </div>

                <div className="w-full h-1 bg-indigo-950 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 animate-pulse" style={{ width: "85%" }} />
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* Expectation Alignment Section: Customizable vs. Generic */}
      <div className="mt-8 pt-6 border-t border-indigo-950/80 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5 font-sans">
              <Sparkles className="w-4 h-4 text-purple-400" />
              Expectation Alignment: Is FlowMind Customizable or Generic?
            </h3>
            <p className="text-xs text-slate-400">
              To align expectations before you begin: FlowMind AI is a <strong>highly customizable cognitive engine</strong> tailored to your personal mental cycles, not a static generic template.
            </p>
          </div>

          <div className="flex bg-indigo-950/40 p-1 rounded-xl border border-indigo-900/30 self-start sm:self-center shrink-0">
            <button
              type="button"
              onClick={() => setIsCustomizable(true)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all duration-200 ${
                isCustomizable
                  ? "bg-indigo-600 text-white shadow"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Customizable Mode (Active)
            </button>
            <button
              type="button"
              onClick={() => setIsCustomizable(false)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all duration-200 ${
                !isCustomizable
                  ? "bg-rose-950/60 text-rose-300 border border-rose-900/30"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Generic Presets Mode
            </button>
          </div>
        </div>

        {isCustomizable ? (
          <div className="bg-indigo-950/25 border border-indigo-500/20 rounded-2xl p-5 space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider">
                  Personalized Inputs
                </span>
                <h4 className="text-xs font-bold text-white">Dynamic Fatigue Scales</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                  Rather than static timelines, schedules expand or contract based on active work metrics and your selected exhaustion levels.
                </p>
              </div>

              <div className="space-y-1 border-t md:border-t-0 md:border-l border-indigo-950/60 pt-3 md:pt-0 md:pl-4">
                <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider">
                  Behavioral Adaptivity
                </span>
                <h4 className="text-xs font-bold text-white">Tailored AI Prompts</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                  The Partitioner uses real-time context to decompose complex titles, adapting tone and depth based on historic goals.
                </p>
              </div>

              <div className="space-y-1 border-t md:border-t-0 md:border-l border-indigo-950/60 pt-3 md:pt-0 md:pl-4">
                <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider">
                  Configurable Cushion
                </span>
                <h4 className="text-xs font-bold text-white">Interactive Buffer Scaling</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                  Select and override safety buffer times, target sprint lengths, and active rest cycles on-the-fly inside the workspace.
                </p>
              </div>
            </div>

            <div className="text-[10px] bg-indigo-500/10 border border-indigo-500/25 p-3 rounded-xl text-indigo-300 font-mono leading-relaxed">
              <strong>💡 Verified:</strong> You are interacting with the <strong>Customizable Engine</strong>. Every goal partition, coaching counseling line, and fatigue shield buffer adjusts in response to your live profile telemetry.
            </div>
          </div>
        ) : (
          <div className="bg-rose-950/10 border border-rose-500/15 rounded-2xl p-5 space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1 opacity-70">
                <span className="text-[10px] font-mono text-rose-400 font-bold uppercase tracking-wider">
                  Standard Schedules
                </span>
                <h4 className="text-xs font-bold text-white">Fixed Pomodoro Loops</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                  Ignores cumulative fatigue, demanding a strict 25/5 rhythm regardless of current exhaustion levels.
                </p>
              </div>

              <div className="space-y-1 opacity-70 border-t md:border-t-0 md:border-l border-rose-950/40 pt-3 md:pt-0 md:pl-4">
                <span className="text-[10px] font-mono text-rose-400 font-bold uppercase tracking-wider">
                  Non-Contextual
                </span>
                <h4 className="text-xs font-bold text-white">Flat Milestone Lists</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                  Simple item checklists that do not leverage recursive sub-dependencies or decompose complex targets.
                </p>
              </div>

              <div className="space-y-1 opacity-70 border-t md:border-t-0 md:border-l border-rose-950/40 pt-3 md:pt-0 md:pl-4">
                <span className="text-[10px] font-mono text-rose-400 font-bold uppercase tracking-wider">
                  Rigid Pipelines
                </span>
                <h4 className="text-xs font-bold text-white">No Resilience Recovery</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                  If you fall behind or miss a deadline, the schedule remains un-pivoted, piling up delayed tasks and inducing panic.
                </p>
              </div>
            </div>

            <div className="text-[10px] bg-rose-500/10 border border-rose-500/25 p-3 rounded-xl text-rose-300 font-mono leading-relaxed">
              <strong>⚠️ Warning:</strong> Generic preset modes are static and un-customized. We highly recommend sticking to FlowMind's <strong>Customizable Mode</strong> to align with your personal mental fatigue profile and project depth.
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
