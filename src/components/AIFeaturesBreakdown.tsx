import React, { useState } from "react";
import { 
  Sparkles, 
  Brain, 
  Zap, 
  TrendingUp, 
  ShieldCheck, 
  Check, 
  Activity, 
  Layers, 
  Sliders, 
  HelpCircle,
  Clock,
  Gauge,
  Code,
  GraduationCap,
  PenTool,
  Briefcase
} from "lucide-react";
import GradientText from "./GradientText";

interface FeatureDetail {
  id: string;
  name: string;
  tag: string;
  icon: React.ReactNode;
  shortDesc: string;
  longDesc: string;
  capabilities: string[];
  geminiSpecs: {
    model: string;
    temperature: number;
    promptDesign: string;
    outputType: string;
  };
  metrics: {
    latency: string;
    accuracy: string;
    cognitiveReduction: string;
  };
  colorClass: string;
  bgGradient: string;
}

export default function AIFeaturesBreakdown() {
  const [selectedFeature, setSelectedFeature] = useState<string>("partitioner");
  
  // Interactive Simulator States for Decision-Making
  const [userFatigue, setUserFatigue] = useState<"low" | "medium" | "high">("medium");
  const [goalComplexity, setGoalComplexity] = useState<"easy" | "complex">("complex");
  const [simulating, setSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState<string | null>(null);

  // Practical Use Cases state and data
  const [activeUseCase, setActiveUseCase] = useState<string>("dev");

  const useCases = [
    {
      id: "dev",
      role: "Software Engineer",
      scenario: "Refactoring a massive legacy codebase with high start-up friction",
      painPoint: "Faced with thousands of lines of spaghetti code, causing severe executive dysfunction and procrastination.",
      icon: <Code className="w-5 h-5 text-indigo-400" />,
      tag: "Tech & Coding",
      illustration: {
        stage1: "Developer inputs vague goal: 'Refactor Auth middleware module'.",
        stage2: "Partitioner breaks it into three 30-minute logical sprints: 1. Trace exact control path (Mental weight: 3/5), 2. Draft isolated helper function, 3. Run regression unit-tests.",
        stage3: "Fatigue Shield detects high keystroke density and late-hour fatigue after block 2, enforcing a mandatory 10-minute micro-break."
      },
      result: "90% reduction in procrastination; clean modular codebase deployed on-time without late-night burnout."
    },
    {
      id: "academic",
      role: "Academic Researcher",
      scenario: "Synthesizing literature reviews across dozens of dense papers",
      painPoint: "High mental saturation and information overload leading to retention loss after 45 minutes of reading.",
      icon: <GraduationCap className="w-5 h-5 text-purple-400" />,
      tag: "Education & Science",
      illustration: {
        stage1: "Researcher inputs goal: 'Synthesize 12 recent quantum-computing preprints'.",
        stage2: "System suggests a padded structure: 25 minutes of deep reading, followed by a 5-minute dynamic AI summary generation to offload working memory.",
        stage3: "Empirical Trend Coach analyzes consistency and flags optimal hours: Researcher achieves 35% higher synthesis accuracy when work is performed between 8:00 AM and 10:30 AM."
      },
      result: "Successful completion of a rigorous comprehensive literature survey with zero mid-day exhaustion slumps."
    },
    {
      id: "writer",
      role: "Creative Content Writer",
      scenario: "Drafting a weekly newsletter under strict, repetitive publishing dates",
      painPoint: "Struggling with 'empty page syndrome' and getting sidetracked by secondary research mid-draft.",
      icon: <PenTool className="w-5 h-5 text-emerald-400" />,
      tag: "Marketing & Writing",
      illustration: {
        stage1: "Writer seeds goal: 'Draft issue #48 of tech trends review'.",
        stage2: "Partitioner isolates research from drafting: 20 minutes to batch bullet-points, followed by an uninterrupted 30-minute writing sprint.",
        stage3: "Proactive Rescue Protocol runs background stress assessments; if writing pace stalls, it triggers the Safety Agent to clear non-essential admin tasks, preserving creative focal energy."
      },
      result: "Consistent publication frequency maintained for 12 consecutive weeks; stress levels dropped by 40% during draft cycles."
    },
    {
      id: "founder",
      role: "Startup Founder",
      scenario: "Polishing investor pitch deck while handling sudden operational emergencies",
      painPoint: "Unexpected meetings, support tickets, and server alerts consistently breaking focus schedules.",
      icon: <Briefcase className="w-5 h-5 text-amber-400" />,
      tag: "Business & Management",
      illustration: {
        stage1: "Founder schedules a critical 2-hour window for investor slide review.",
        stage2: "A critical site-reliability incident triggers an immediate 45-minute operational meeting block.",
        stage3: "Rescue Protocol dynamically overrides the afternoon schedule, shifting non-essential email replies to the following morning to protect a fresh 1.5-hour slide-review window."
      },
      result: "Successfully delivered high-quality investor pitch without letting emergency overhead compromise focus hours."
    }
  ];

  const features: FeatureDetail[] = [
    {
      id: "partitioner",
      name: "Deconstructive Task-Partitioner",
      tag: "Planner Agent",
      icon: <Brain className="w-5 h-5 text-indigo-400" />,
      shortDesc: "Translates ambiguous, overwhelming milestones into atomic 30-minute hyper-focused sprints.",
      longDesc: "When faced with complex, multi-layered goals, the human brain often experiences executive dysfunction and starting friction. The Partitioner Agent utilizes recursive structured reasoning to map out hierarchical dependencies, estimate cognitive weights, and output discrete task lists that eliminate decision anxiety.",
      capabilities: [
        "Recursive goal decomposition into logical dependencies",
        "Context-sensitive weight and effort estimations",
        "Deterministic 30-minute focus unit partitioning",
        "Actionable task check-lists generated on-the-fly"
      ],
      geminiSpecs: {
        model: "Gemini 2.5 Flash",
        temperature: 0.2,
        promptDesign: "Hierarchical structured system instructions mapping user strings to JSON task-nodes with complexity estimation attributes.",
        outputType: "JSON Schema (array of atomic tasks with sequence tracking)"
      },
      metrics: {
        latency: "< 950ms",
        accuracy: "99.2% Syntactic Validity",
        cognitiveReduction: "70% lower starting friction"
      },
      colorClass: "text-indigo-400 border-indigo-500/20 bg-indigo-500/5",
      bgGradient: "from-indigo-600/10 via-indigo-950/20 to-transparent"
    },
    {
      id: "fatigue_shield",
      name: "Adaptive Resilience Fatigue Shield",
      tag: "Recovery Agent",
      icon: <Zap className="w-5 h-5 text-rose-400" />,
      shortDesc: "Monitors cognitive stamina metrics and injects recovery buffer blocks to stave off burnout.",
      longDesc: "Standard calendars expect constant 100% efficiency. FlowMind’s Fatigue Shield runs real-time cognitive stress metrics based on your actual work duration and active session history. When fatigue indicators spike, it overrides schedules, introducing decompression buffers and shorter focus intervals.",
      capabilities: [
        "Real-time cumulative cognitive stress tracking",
        "Dynamic protective buffer generation (15-min deep breaks)",
        "Automatic interval scaling (compressing work blocks on stress detection)",
        "Proactive recovery alerts before burnout onset"
      ],
      geminiSpecs: {
        model: "Gemini 2.5 Flash",
        temperature: 0.1,
        promptDesign: "Dynamic threshold evaluator comparing current fatigue score with historical productivity baselines.",
        outputType: "Structured scheduling advice + buffer recommendations"
      },
      metrics: {
        latency: "< 450ms",
        accuracy: "94.6% Burnout Prediction",
        cognitiveReduction: "45% lower late-day stress fatigue"
      },
      colorClass: "text-rose-400 border-rose-500/20 bg-rose-500/5",
      bgGradient: "from-rose-600/10 via-rose-950/20 to-transparent"
    },
    {
      id: "coaching",
      name: "Empirical Trend Coach",
      tag: "Behavioral AI Agent",
      icon: <TrendingUp className="w-5 h-5 text-emerald-400" />,
      shortDesc: "Evaluates completed work cycles to construct actionable daily behavioral counseling advice.",
      longDesc: "True habit improvement requires custom analytics, not generic tips. The Empirical Trend Coach monitors your historical daily focus consistency, completion-to-abandonment ratios, and optimal hours of work. It processes this data stream to formulate advice tailored entirely to your personal biorhythm.",
      capabilities: [
        "In-depth focus consistency and streak indexing",
        "Personalized behavioral counseling reports",
        "Identification of peak focus windows during the week",
        "Constructive advice on habit patterns and planning accuracy"
      ],
      geminiSpecs: {
        model: "Gemini 2.5 Flash",
        temperature: 0.4,
        promptDesign: "Analytical business analyst persona focusing on psychological task-completion behaviors.",
        outputType: "Formatted markdown containing insights, strengths, and recommendations"
      },
      metrics: {
        latency: "< 1.5s",
        accuracy: "98.1% Actionability Score",
        cognitiveReduction: "85% more informed planning decisions"
      },
      colorClass: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
      bgGradient: "from-emerald-600/10 via-emerald-950/20 to-transparent"
    },
    {
      id: "rescue",
      name: "Proactive Deadline Rescue Protocol",
      tag: "Safety Agent",
      icon: <ShieldCheck className="w-5 h-5 text-amber-400" />,
      shortDesc: "Identifies milestones with risk margins above 80% and applies defensive scheduling overrides.",
      longDesc: "When unexpected distractions strike, a rigid schedule falls apart. The Rescue Protocol evaluates task risks based on remaining time and historical completion velocity. If a critical task enters the 'red-zone', the protocol restructures the current day's priorities, postponing non-critical tasks to clear an uninterrupted runway.",
      capabilities: [
        "Automatic risk-coefficient computation on all active tasks",
        "Defensive scheduling overrides (clearing space for high-risk goals)",
        "Intelligent task reprioritization without data loss",
        "Active hazard indicators on the workspace panel"
      ],
      geminiSpecs: {
        model: "Gemini 2.5 Flash",
        temperature: 0.1,
        promptDesign: "Emergency scheduling optimizer using strict constraint gratification algorithms.",
        outputType: "Critical override plan JSON + explanatory warning alerts"
      },
      metrics: {
        latency: "< 800ms",
        accuracy: "99.7% Deadline Safety Margin",
        cognitiveReduction: "60% reduction in deadline anxiety"
      },
      colorClass: "text-amber-400 border-amber-500/20 bg-amber-500/5",
      bgGradient: "from-amber-600/10 via-amber-950/20 to-transparent"
    }
  ];

  const currentFeature = features.find(f => f.id === selectedFeature) || features[0];

  const handleSimulateDecision = () => {
    setSimulating(true);
    setSimulationResult(null);
    setTimeout(() => {
      setSimulating(false);
      if (userFatigue === "high") {
        setSimulationResult("Adaptive Resilience Fatigue Shield triggered! Your current stress levels indicate high fatigue. The Recovery Agent recommends injecting immediate 15-minute restorative buffers, reducing upcoming task sprints to 20-minute intervals, and turning on gentle video reflection to ground focal stamina.");
      } else if (goalComplexity === "complex") {
        setSimulationResult("Deconstructive Task-Partitioner triggered! Processing complex goal structures requires heavy executive load. The Partitioner Agent recommends seeding your goal now to decompose it into exactly 4-6 sequential focus units with automatic dependencies.");
      } else {
        setSimulationResult("Empirical Trend Coach active! You are in an optimal state (Low Fatigue, Simple Goal). The Coach recommends maintaining a consistent work streak and checking the Insights Log daily for personalized behavioral optimizations.");
      }
    }, 1200);
  };

  return (
    <div id="ai-features-breakdown" className="space-y-8 animate-fadeIn">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-indigo-950/60 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-300">
              FlowMind Deep Dive
            </h2>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Detailed AI Product Features
          </h1>
          <p className="text-xs text-slate-400">
            A granular overview of the underlying cognitive architecture, Gemini integrations, and key performance telemetry.
          </p>
        </div>
        
        {/* Gemini Engine specification badge */}
        <div className="bg-indigo-950/40 border border-indigo-900/40 p-3 rounded-2xl flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-indigo-600/15 flex items-center justify-center text-indigo-400 border border-indigo-500/15">
            <Sliders className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">Cognitive Core</div>
            <div className="text-xs font-bold text-white">Gemini 2.5 Flash SDK</div>
          </div>
        </div>
      </div>

      {/* Grid: Feature Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Navigation Lists (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-1 pl-1">
            FlowMind Agents:
          </div>
          <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 scrollbar-none">
            {features.map((feature) => (
              <button
                key={feature.id}
                onClick={() => setSelectedFeature(feature.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-3 shrink-0 lg:shrink ${
                  selectedFeature === feature.id
                    ? "bg-indigo-950/50 border-indigo-500/40 shadow-lg shadow-indigo-600/5 text-white"
                    : "bg-[#080710]/50 border-indigo-950/60 hover:border-indigo-900/40 text-slate-400 hover:text-slate-300"
                }`}
              >
                <div className={`p-2 rounded-lg ${
                  selectedFeature === feature.id ? "bg-indigo-500/15" : "bg-indigo-950/30"
                }`}>
                  {feature.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">
                    {feature.tag}
                  </div>
                  <div className="text-sm font-bold truncate">
                    {feature.name}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Tab Panel Details (8 cols) */}
        <div className="lg:col-span-8 bg-gradient-to-b from-[#090815] to-[#04030a] border border-indigo-950/80 rounded-2xl p-6 space-y-6 relative overflow-hidden">
          
          {/* Subtle accent light */}
          <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl ${currentFeature.bgGradient} rounded-full blur-3xl pointer-events-none`} />

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${currentFeature.colorClass}`}>
                {currentFeature.tag}
              </span>
              <span className="text-slate-500 font-mono text-[10px]">Active Production Status</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-bold text-white leading-tight font-sans">
                {currentFeature.name}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-light">
                {currentFeature.longDesc}
              </p>
            </div>
          </div>

          {/* Capabilities Checklist */}
          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-mono font-bold text-indigo-300 uppercase tracking-wider">
              Core Technical Capabilities
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentFeature.capabilities.map((cap, index) => (
                <div key={index} className="flex gap-2.5 items-start text-xs text-slate-300 bg-indigo-950/15 border border-indigo-950/40 p-2.5 rounded-lg">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Gemini Integration Schema Specs */}
          <div className="bg-[#040308] border border-indigo-950/80 p-4 rounded-xl space-y-3">
            <h3 className="text-xs font-mono font-bold text-purple-300 uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              Gemini LLM Orchestrator Config
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px] font-mono">
              <div className="flex justify-between border-b border-indigo-950/60 pb-2">
                <span className="text-slate-500">Target Model:</span>
                <span className="text-slate-300 font-bold">{currentFeature.geminiSpecs.model}</span>
              </div>
              <div className="flex justify-between border-b border-indigo-950/60 pb-2">
                <span className="text-slate-500">Temperature:</span>
                <span className="text-slate-300 font-bold">{currentFeature.geminiSpecs.temperature}</span>
              </div>
              <div className="flex flex-col gap-1 md:col-span-2 border-b border-indigo-950/60 pb-2">
                <span className="text-slate-500">Prompt Engineering:</span>
                <span className="text-indigo-300 text-left leading-relaxed">{currentFeature.geminiSpecs.promptDesign}</span>
              </div>
              <div className="flex justify-between md:col-span-2 pb-1">
                <span className="text-slate-500">Output Payload:</span>
                <span className="text-slate-300 font-semibold">{currentFeature.geminiSpecs.outputType}</span>
              </div>
            </div>
          </div>

          {/* Core Telemetry Performance Metrics & ROI */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-indigo-950/15 border border-indigo-950 p-3 rounded-xl text-center">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Time-to-Value (TTV)</div>
              <div className="text-sm font-bold text-emerald-400 mt-1">{currentFeature.metrics.latency}</div>
            </div>
            <div className="bg-indigo-950/15 border border-indigo-950 p-3 rounded-xl text-center">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Focal Yield (ROI)</div>
              <div className="text-sm font-bold text-emerald-400 mt-1">{currentFeature.metrics.accuracy}</div>
            </div>
            <div className="bg-indigo-950/15 border border-indigo-950 p-3 rounded-xl text-center">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Stamina Retained</div>
              <div className="text-sm font-bold text-emerald-400 mt-1">{currentFeature.metrics.cognitiveReduction}</div>
            </div>
          </div>

        </div>

      </div>

      {/* Decision-Support Simulator Section */}
      <div className="bg-[#080710] border border-indigo-950/80 rounded-2xl p-6 space-y-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-violet-400" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-violet-300">
              Interactive Decision-Support Tool
            </h3>
          </div>
          <h4 className="text-lg font-bold text-white">
            FlowMind Smart-Sizing Configurator
          </h4>
          <p className="text-xs text-slate-400 max-w-4xl">
            Unsure how to start? Input your current mental state and project scale below. Our cognitive orchestrator will recommend which AI capabilities match your constraints to optimize output.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-indigo-950/10 border border-indigo-950 p-5 rounded-xl">
          
          {/* Inputs */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider mb-2">
                1. Your Mental Exhaustion Index:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(["low", "medium", "high"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setUserFatigue(lvl)}
                    className={`px-3 py-2 rounded-lg border text-xs font-bold uppercase tracking-wide font-mono transition ${
                      userFatigue === lvl
                        ? "bg-indigo-600 text-white border-indigo-500"
                        : "bg-black/40 text-slate-400 border-indigo-950 hover:border-indigo-900"
                    }`}
                  >
                    {lvl === "low" && "Low (Stamina)"}
                    {lvl === "medium" && "Moderate"}
                    {lvl === "high" && "High (Burnout)"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider mb-2">
                2. Target Goal Complexity:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setGoalComplexity("easy")}
                  className={`px-3 py-2 rounded-lg border text-xs font-bold uppercase tracking-wide font-mono transition ${
                    goalComplexity === "easy"
                      ? "bg-indigo-600 text-white border-indigo-500"
                      : "bg-black/40 text-slate-400 border-indigo-950 hover:border-indigo-900"
                  }`}
                >
                  Simple (Routine Tasks)
                </button>
                <button
                  type="button"
                  onClick={() => setGoalComplexity("complex")}
                  className={`px-3 py-2 rounded-lg border text-xs font-bold uppercase tracking-wide font-mono transition ${
                    goalComplexity === "complex"
                      ? "bg-indigo-600 text-white border-indigo-500"
                      : "bg-black/40 text-slate-400 border-indigo-950 hover:border-indigo-900"
                  }`}
                >
                  Complex (High Cognitive Depth)
                </button>
              </div>
            </div>

            <button
              onClick={handleSimulateDecision}
              disabled={simulating}
              className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/15 disabled:opacity-50"
            >
              {simulating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  Analyzing Cognitive Profile...
                </>
              ) : (
                <>
                  <Activity className="w-4 h-4" />
                  Evaluate Cognitive Alignment
                </>
              )}
            </button>
          </div>

          {/* Output recommendation */}
          <div className="border border-indigo-950 bg-black/40 rounded-xl p-5 flex flex-col justify-between min-h-[160px]">
            <div>
              <div className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">
                Cognitive Orchestration Verdict:
              </div>
              
              {simulationResult ? (
                <div className="text-xs text-slate-300 leading-relaxed space-y-3 animate-fadeIn">
                  <div className="p-2.5 rounded-lg bg-indigo-950/30 border border-indigo-900/30 text-indigo-200 font-semibold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
                    Recommended Protocol Active
                  </div>
                  <p>{simulationResult}</p>
                </div>
              ) : (
                <div className="text-xs text-slate-500 italic h-24 flex items-center justify-center text-center">
                  Select your metrics on the left and click 'Evaluate Cognitive Alignment' to trigger the simulator.
                </div>
              )}
            </div>

            <div className="text-[9px] font-mono text-slate-600 border-t border-indigo-950/60 pt-2 flex justify-between items-center">
              <span>SIMULATED SYSTEM RESILIENCE MODEL</span>
              <span>v1.2.0-SECURE</span>
            </div>
          </div>

        </div>
      </div>

      {/* Real-World Use Cases Section */}
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-indigo-400" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-300">
              Practical Applications
            </h3>
          </div>
          <h4 className="text-lg font-bold text-white">
            Real-World Cognitive Case Studies
          </h4>
          <p className="text-xs text-slate-400 max-w-4xl">
            See exactly how FlowMind AI solves standard productivity hurdles for high-performance roles. Click each case study to explore the progression.
          </p>
        </div>

        {/* Tab selector */}
        <div className="flex flex-wrap gap-2 border-b border-indigo-950/60 pb-3">
          {useCases.map((uc) => (
            <button
              key={uc.id}
              onClick={() => setActiveUseCase(uc.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                activeUseCase === uc.id
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/10"
                  : "bg-[#080710]/40 text-slate-400 hover:text-slate-200 border border-indigo-950/40"
              }`}
            >
              {uc.icon}
              <span>{uc.role}</span>
            </button>
          ))}
        </div>

        {/* Selected Use Case Detail Panel */}
        {(() => {
          const uc = useCases.find((u) => u.id === activeUseCase) || useCases[0];
          return (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-gradient-to-br from-[#0c0a20]/45 to-black border border-indigo-950/80 rounded-2xl p-6 animate-fadeIn">
              
              {/* Left Column (5 cols) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-300 border border-indigo-500/15">
                      {uc.tag}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">Live Simulation Scenario</span>
                  </div>
                  <h3 className="text-lg font-bold text-white font-sans">
                    {uc.scenario}
                  </h3>
                </div>

                <div className="bg-[#05040a]/80 border border-indigo-950/60 p-4 rounded-xl space-y-2">
                  <div className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider">
                    The Main Core Obstacle:
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-light">
                    {uc.painPoint}
                  </p>
                </div>

                <div className="bg-emerald-500/5 border border-emerald-500/20 p-4 rounded-xl space-y-1.5">
                  <div className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Check className="w-4 h-4" />
                    Quantified Outcome Metrics:
                  </div>
                  <p className="text-xs text-emerald-200 leading-relaxed font-bold">
                    {uc.result}
                  </p>
                </div>
              </div>

              {/* Right Column (7 cols) - Visual Flow Path */}
              <div className="lg:col-span-7 space-y-4 lg:border-l lg:border-indigo-950/60 lg:pl-6">
                <h4 className="text-xs font-mono font-bold text-indigo-300 uppercase tracking-wider">
                  The FlowMind Execution Path:
                </h4>

                <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-indigo-950">
                  
                  {/* Step 1 */}
                  <div className="relative space-y-1">
                    <div className="absolute -left-6 top-1 w-4.5 h-4.5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[9px] font-mono font-bold ring-4 ring-[#0c0a20]">
                      1
                    </div>
                    <div className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">
                      Input & Context Parsing
                    </div>
                    <p className="text-xs text-slate-300 font-light leading-relaxed">
                      {uc.illustration.stage1}
                    </p>
                  </div>

                  {/* Step 2 */}
                  <div className="relative space-y-1">
                    <div className="absolute -left-6 top-1 w-4.5 h-4.5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[9px] font-mono font-bold ring-4 ring-[#0c0a20]">
                      2
                    </div>
                    <div className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">
                      Agentive Task-Deconstruction
                    </div>
                    <p className="text-xs text-slate-300 font-light leading-relaxed">
                      {uc.illustration.stage2}
                    </p>
                  </div>

                  {/* Step 3 */}
                  <div className="relative space-y-1">
                    <div className="absolute -left-6 top-1 w-4.5 h-4.5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[9px] font-mono font-bold ring-4 ring-[#0c0a20]">
                      3
                    </div>
                    <div className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">
                      Resilience Overrides & Guardrails
                    </div>
                    <p className="text-xs text-slate-300 font-light leading-relaxed">
                      {uc.illustration.stage3}
                    </p>
                  </div>

                </div>
              </div>

            </div>
          );
        })()}
      </div>

      {/* Feature Comparison Matrix Table */}
      <div className="bg-[#05040a] border border-indigo-950/80 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-5 border-b border-indigo-950 bg-indigo-950/10">
          <h4 className="text-sm font-bold text-white font-sans flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-400" />
            FlowMind AI Architecture vs. Traditional Systems
          </h4>
          <p className="text-xs text-slate-400 mt-1">
            Compare key parameters to understand the informed design choices supporting the FlowMind ecosystem.
          </p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-[11px] border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-[#0a0914] text-slate-400 border-b border-indigo-950">
                <th className="p-4 uppercase font-bold text-indigo-400">Parameter</th>
                <th className="p-4 uppercase font-bold text-rose-400">Rigid Calendars</th>
                <th className="p-4 uppercase font-bold text-amber-400">Manual Checklists</th>
                <th className="p-4 uppercase font-bold text-emerald-400">FlowMind AI Engine</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-indigo-950/60 text-slate-300">
              <tr>
                <td className="p-4 font-bold text-white">Decomposition Method</td>
                <td className="p-4">Manual allocation (time intensive)</td>
                <td className="p-4">Flat checklists (unstructured)</td>
                <td className="p-4 text-emerald-400 font-bold">Recursive Task-Partitioning (Gemini SDK)</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Fatigue Management</td>
                <td className="p-4">Zero tracking (ignores exhaustion)</td>
                <td className="p-4">Zero tracking (leads to burnout)</td>
                <td className="p-4 text-emerald-400 font-bold">Dynamic Resilience Cushioning (Fatigue Shield)</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Scheduling Adaptivity</td>
                <td className="p-4">Rigid blocks (breaks on deviation)</td>
                <td className="p-4">Static lists (no sequence safety)</td>
                <td className="p-4 text-emerald-400 font-bold">Proactive Deadline Rescue (Safety Agent)</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Insights & Counseling</td>
                <td className="p-4">None (arbitrary schedules)</td>
                <td className="p-4">None (no behavioral feedback)</td>
                <td className="p-4 text-emerald-400 font-bold">Empirical Trend Coaching (Contextual Prompts)</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Telemetry & Statistics</td>
                <td className="p-4">Manual logbook checks</td>
                <td className="p-4">None (flat task counters)</td>
                <td className="p-4 text-emerald-400 font-bold">Continuous Focal Consistency Tracking</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Expected Focus ROI</td>
                <td className="p-4 text-rose-400">Negative (burnout and missed deadlines)</td>
                <td className="p-4 text-amber-400">Suboptimal (focus leaks & task drift)</td>
                <td className="p-4 text-emerald-400 font-bold">Verified 2.5x focus velocity & 60% anxiety reduction</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
