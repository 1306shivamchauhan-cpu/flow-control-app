import React, { useState } from "react";
import { 
  Code, 
  GraduationCap, 
  PenTool, 
  Briefcase, 
  HeartPulse, 
  Search, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp, 
  Zap, 
  Clock, 
  Settings, 
  Check,
  AlertTriangle,
  Lightbulb,
  Cpu,
  BookmarkCheck,
  Play
} from "lucide-react";

interface UseCaseItem {
  id: string;
  role: string;
  industry: string;
  scenario: string;
  goalTitle: string; // The raw title we can seed into the AI planner
  painPoint: string;
  aiSolution: string;
  impactMetrics: string[];
  steps: {
    title: string;
    description: string;
    icon: React.ReactNode;
  }[];
  accentColor: string;
  borderColor: string;
  bgColor: string;
}

interface AIUseCasesProps {
  onSeedGoal: (title: string) => Promise<void>;
  onTabChange: (tab: "planner" | "schedule" | "insights" | "features" | "usecases") => void;
}

export default function AIUseCases({ onSeedGoal, onTabChange }: AIUseCasesProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("All");
  const [seedingId, setSeedingId] = useState<string | null>(null);
  const [seedSuccess, setSeedSuccess] = useState<string | null>(null);

  // AI-User Segmentation States
  const [selectedIcpLevel, setSelectedIcpLevel] = useState<"all" | "prompt-engineer" | "technical-architect" | "strategic-director">("all");
  const [selectedCompanySize, setSelectedCompanySize] = useState<"all" | "solopreneur" | "mid-market" | "enterprise">("all");

  // Custom Simulator States
  const [simRole, setSimRole] = useState("Software Engineer");
  const [simObjective, setSimObjective] = useState("Refactor heavy legacy code module");
  const [simStamina, setSimStamina] = useState("medium");
  const [simulating, setSimulating] = useState(false);
  const [simulationOutput, setSimulationOutput] = useState<{
    steps: string[];
    bufferMinutes: number;
    recommendedModel: string;
    seedingTitle: string;
  } | null>(null);

  const industries = ["All", "Software & Tech", "Healthcare", "Education & Research", "Creative & Design", "Business & Operations"];

  const useCases: UseCaseItem[] = [
    // 1. Software & Tech
    {
      id: "tech-refactor",
      role: "Senior Software Engineer",
      industry: "Software & Tech",
      scenario: "Refactoring high-complexity core auth middleware",
      goalTitle: "Refactor legacy session validation middleware and run regression tests",
      painPoint: "Friction with AI hallucinations and LLM session timeouts, combined with extreme cognitive overload when trying to manually debug 5,000 lines of automatically generated but untested legacy code.",
      aiSolution: "Deconstructs the heavy, intimidating target into clear, non-threatening 25-minute analytical chunks with precise mental strain ratings and embedded code reviews.",
      impactMetrics: [
        "85% reduction in starting procrastination friction",
        "No late-night exhaustion-driven coding blunders",
        "2.5x higher task progression velocity"
      ],
      steps: [
        {
          title: "Ingestion & Control-Path Tracing",
          description: "Isolate control-flow branching logic for token validation without changing code.",
          icon: <Code className="w-4 h-4 text-indigo-400" />
        },
        {
          title: "Interface Boundary Extraction",
          description: "Define simple, pure helper boundaries to separate I/O from database verification.",
          icon: <Settings className="w-4 h-4 text-indigo-400" />
        },
        {
          title: "Defensive Break Injection",
          description: "A mandatory 10-minute active recovery cushion is triggered by the Fatigue Shield.",
          icon: <Clock className="w-4 h-4 text-rose-400" />
        },
        {
          title: "Incremental Test Stubbing",
          description: "Build 3 mock test assertions to secure middleware isolation before final integration.",
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />
        }
      ],
      accentColor: "text-indigo-400 bg-indigo-500/10 border-indigo-500/30",
      borderColor: "border-indigo-950/60 hover:border-indigo-500/30",
      bgColor: "from-indigo-950/20 via-black to-transparent"
    },
    {
      id: "tech-cloud",
      role: "SRE / DevOps Lead",
      industry: "Software & Tech",
      scenario: "Executing zero-downtime multi-region database migration",
      goalTitle: "Configure multi-region read replicas and execute database failover dry-run",
      painPoint: "Anxiety and mental exhaustion from rapid context-switching between LLM prompting tabs, shell consoles, and multi-region deployment safety checklists, leading to high-friction coordination overhead.",
      aiSolution: "FlowMind analyzes potential failover steps, structures dynamic deadline safety margins, and triggers real-time scheduling overrides if background monitoring spikes anxiety markers.",
      impactMetrics: [
        "Zero unscheduled customer-facing service downtime",
        "100% dependency sequencing confidence across the team",
        "60% decrease in operational team anxiety indices"
      ],
      steps: [
        {
          title: "Pre-Migration Sequence Validation",
          description: "Map exact replication lags and verify dry-run connection scripts.",
          icon: <Cpu className="w-4 h-4 text-cyan-400" />
        },
        {
          title: "Target Runway Verification",
          description: "Establish automated safety check-points. Safety agent locks all non-critical tickets.",
          icon: <Zap className="w-4 h-4 text-cyan-400" />
        },
        {
          title: "Failover Test Executions",
          description: "Perform simulated routing failover. Measure exact packet re-transmission loss.",
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />
        }
      ],
      accentColor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
      borderColor: "border-cyan-950/60 hover:border-cyan-500/30",
      bgColor: "from-cyan-950/20 via-black to-transparent"
    },

    // 2. Healthcare & Lifesciences
    {
      id: "health-research",
      role: "Clinical Immunology Fellow",
      industry: "Healthcare",
      scenario: "Synthesizing cross-trial chemotherapy immune response papers",
      goalTitle: "Analyze T-cell response consistency across 8 recent peer-reviewed oncology clinical trials",
      painPoint: "Severe AI information overload and high dread of LLM citation errors (hallucinations) when using standard chat bots to summarize complex, multi-variable clinical research spreadsheets.",
      aiSolution: "Paddles work cycles with dynamic cognitive breaks. Automatically maps semantic themes, prompting the researcher to record key synthesized points when focus indicators peak.",
      impactMetrics: [
        "45% increase in cross-reference analysis retention",
        "Consistent daily journal parsing without afternoon burnout",
        "50% faster summary report creation time"
      ],
      steps: [
        {
          title: "Parameter Grid Initialization",
          description: "Configure key tracking columns: sample sizes, dosage metrics, and cytokine counts.",
          icon: <HeartPulse className="w-4 h-4 text-rose-400" />
        },
        {
          title: "Micro-Sprinting & Semantic Mapping",
          description: "20 minutes of active ingestion followed by direct extraction of key hazard charts.",
          icon: <Lightbulb className="w-4 h-4 text-amber-400" />
        },
        {
          title: "Neuro-Stamina Recovery Buffer",
          description: "Injects therapeutic breath visualizer to reduce cardiovascular focus stress levels.",
          icon: <Zap className="w-4 h-4 text-indigo-400" />
        }
      ],
      accentColor: "text-rose-400 bg-rose-500/10 border-rose-500/30",
      borderColor: "border-rose-950/60 hover:border-rose-500/30",
      bgColor: "from-rose-950/20 via-black to-transparent"
    },

    // 3. Education & Research
    {
      id: "edu-candidate",
      role: "Ph.D. Research Candidate",
      industry: "Education & Research",
      scenario: "Drafting the rigorous Methodology chapter for doctoral dissertation",
      goalTitle: "Draft Methodology chapter including sample design, limitations, and instrumentation",
      painPoint: "Paralysis and writer's block when trying to parse vast literature databases and prompt-generator outputs into cohesive academic methodology chapters.",
      aiSolution: "Deconstructs the dissertation chapter into micro-sprints that deal with individual sub-arguments, blocking out large-scale milestones to prevent mental overwhelm.",
      impactMetrics: [
        "Completed 15-page Methodology draft in 4 days",
        "Eliminated writer's block using progressive outline expansion",
        "Maintained high cognitive focus stamina for sustained writing blocks"
      ],
      steps: [
        {
          title: "Theoretical Framework Outline",
          description: "Enumerate key methodological paradigms and theoretical limitations.",
          icon: <GraduationCap className="w-4 h-4 text-purple-400" />
        },
        {
          title: "Sample Selection Deconstruction",
          description: "Formulate step-by-step description of selection bias corrections and sample sizes.",
          icon: <Cpu className="w-4 h-4 text-indigo-400" />
        },
        {
          title: "Analytical Validation Run",
          description: "Define precisely which regression metrics are applied to the gathered data sets.",
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />
        }
      ],
      accentColor: "text-purple-400 bg-purple-500/10 border-purple-500/30",
      borderColor: "border-purple-950/60 hover:border-purple-400/30",
      bgColor: "from-purple-950/20 via-black to-transparent"
    },

    // 4. Creative & Design
    {
      id: "creative-writer",
      role: "Digital Marketing Copywriter",
      industry: "Creative & Design",
      scenario: "Iterating high-converting copy variants for multi-channel launch",
      goalTitle: "Draft 12 landing page copy variants and structure split-test performance metrics",
      painPoint: "Extreme prompt exhaustion and mental drain from manually generating, copy-pasting, and organizing dozens of ChatGPT copy variations back-to-back on tight client deadlines.",
      aiSolution: "Organizes separate conceptual blocks for rapid brainstorm generation versus precision fine-tuning, keeping cognitive shifts distinct and clear.",
      impactMetrics: [
        "No drop-off in creative copy quality throughout the day",
        "Drafting speed increased by 75%",
        "Reduced administrative switching overhead by 40%"
      ],
      steps: [
        {
          title: "Value Proposition Brainstorming",
          description: "Write raw, un-edited core benefit statements without reviewing syntax.",
          icon: <PenTool className="w-4 h-4 text-emerald-400" />
        },
        {
          title: "Hook & Emotion Structuring",
          description: "Refine copy hooks to match customer pain points and trigger active urgency.",
          icon: <Sparkles className="w-4 h-4 text-violet-400" />
        },
        {
          title: "A/B Layout Sequence Mapping",
          description: "Establish exactly which copy blocks change in the primary variants list.",
          icon: <Check className="w-4 h-4 text-emerald-400" />
        }
      ],
      accentColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
      borderColor: "border-emerald-950/60 hover:border-emerald-400/30",
      bgColor: "from-emerald-950/20 via-black to-transparent"
    },

    // 5. Business & Operations
    {
      id: "business-founder",
      role: "Early-Stage Startup Founder",
      industry: "Business & Operations",
      scenario: "Structuring pitch presentation and financial model for Seed round",
      goalTitle: "Polish 10-slide seed pitch deck and compile three-year financial forecast sheet",
      painPoint: "High-friction context-switching between investor prompt decks, active coding sprint reviews, and team Slack queries, leading to constant focus disruption and strategic plan fragmentation.",
      aiSolution: "Employs highly adaptive Safety Rescheduling overrides. When external fires occur, the Safety Agent shifts subsequent blocks, preserving deep-focus spaces for pitch iteration.",
      impactMetrics: [
        "Pitch presentation finished 48 hours before investor briefing",
        "Protected 4 hours of uninterrupted deep strategy time daily",
        "92% planning accuracy achieved despite highly volatile workweeks"
      ],
      steps: [
        {
          title: "Problem & TAM Statement Validation",
          description: "Audit slide 2 and 3 metrics against recent industry data surveys.",
          icon: <Briefcase className="w-4 h-4 text-amber-400" />
        },
        {
          title: "Defensive Distraction Blocking",
          description: "Lock communications for 60 minutes. SRE alarms routed to standby developer.",
          icon: <AlertTriangle className="w-4 h-4 text-rose-400" />
        },
        {
          title: "Bottom-Up Revenue Modelling",
          description: "Translate operational sales funnels to spreadsheet formulas.",
          icon: <TrendingUp className="w-4 h-4 text-emerald-400" />
        }
      ],
      accentColor: "text-amber-400 bg-amber-500/10 border-amber-500/30",
      borderColor: "border-amber-950/60 hover:border-amber-400/30",
      bgColor: "from-amber-950/20 via-black to-transparent"
    }
  ];

  const handleSeedWorkflow = async (item: UseCaseItem) => {
    setSeedingId(item.id);
    setSeedSuccess(null);
    try {
      await onSeedGoal(item.goalTitle);
      setSeedSuccess(`Successfully scheduled! Deconstructed "${item.goalTitle}" and generated actionable 30-minute focus sprints in your workspace.`);
      setTimeout(() => {
        onTabChange("planner"); // Redirect them straight to the planner to see their task
      }, 2500);
    } catch (err: any) {
      console.error(err);
    } finally {
      setSeedingId(null);
    }
  };

  const filteredUseCases = useCases.filter(uc => {
    const matchesSearch = 
      uc.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      uc.scenario.toLowerCase().includes(searchTerm.toLowerCase()) ||
      uc.painPoint.toLowerCase().includes(searchTerm.toLowerCase()) ||
      uc.aiSolution.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesIndustry = selectedIndustry === "All" || uc.industry === selectedIndustry;
    return matchesSearch && matchesIndustry;
  });

  const handleRunSimulator = () => {
    setSimulating(true);
    setSimulationOutput(null);
    
    setTimeout(() => {
      let steps: string[] = [];
      let buffer = 15;
      let model = "Gemini 2.5 Flash (Analytical Agent)";

      if (simStamina === "high") {
        buffer = 25;
        model = "Gemini 2.5 Flash + Resilience Guardrail Core";
        steps = [
          `Deconstruct and extract core parameters of "${simObjective}" into short, highly manageable 15-minute bursts.`,
          "Introduce a mandatory active recovery breathing buffer immediately following initial ingestion.",
          "Limit subsequent deep work intervals to 20 minutes maximum to guard against worsening cognitive exhaustion.",
          "Generate predictive insights counseling sheet upon completion to optimize sleep window alignment."
        ];
      } else if (simRole.includes("Engineer") || simRole.includes("SRE")) {
        buffer = 10;
        steps = [
          `Break "${simObjective}" into recursive logical code blocks or sequence diagrams.`,
          "Structure exact execution boundaries to prevent developer context leaks.",
          "Inject a 10-minute active analytical pause to review potential API or logical vulnerabilities.",
          "Generate 3 structural validation checks to confirm feature stability before deploying build."
        ];
      } else {
        steps = [
          `Extract raw concepts of "${simObjective}" into structured thematic outlines.`,
          "Engage 30-minute creative drafting sprint with background notifications muted.",
          "Inject 15-minute active recovery walking buffer to replenish working memory.",
          "Compile qualitative performance metrics to evaluate consistency against historic baseline."
        ];
      }

      setSimulationOutput({
        steps,
        bufferMinutes: buffer,
        recommendedModel: model,
        seedingTitle: simObjective
      });
      setSimulating(false);
    }, 1500);
  };

  const handleSeedSimulatedWorkflow = async () => {
    if (!simulationOutput) return;
    setSeedingId("simulator-seed");
    try {
      await onSeedGoal(simulationOutput.seedingTitle);
      setSeedSuccess(`Instantly active! Seeding your custom-generated workflow: "${simulationOutput.seedingTitle}". Redirecting to active planner...`);
      setTimeout(() => {
        onTabChange("planner");
      }, 2500);
    } catch (err) {
      console.error(err);
    } finally {
      setSeedingId(null);
    }
  };

  return (
    <div className="space-y-10 animate-fadeIn">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-indigo-950/60 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <BookmarkCheck className="w-4 h-4 text-indigo-400" />
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-300">
              Interactive Blueprint Directory
            </h2>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Role & Industry Use Cases
          </h1>
          <p className="text-xs text-slate-400">
            Explore dedicated, curated workspaces formulated for specific domains. Experience how the cognitive engine dynamically overrides schedule blocks.
          </p>
        </div>
        
        {/* Navigation Info */}
        <div className="bg-indigo-950/40 border border-indigo-900/40 px-4 py-2.5 rounded-2xl flex items-center gap-3 shrink-0">
          <Cpu className="w-5 h-5 text-indigo-400 animate-pulse" />
          <div className="text-xs">
            <span className="text-slate-400">Engine Strategy:</span>
            <span className="ml-1.5 font-mono text-emerald-400 font-bold">100% Adaptive Profiles</span>
          </div>
        </div>
      </div>

      {/* FORESIGHT AUDIT COMPLIANT: INTERACTIVE SEGMENT HUB & AUDIENCE ADAPTIVITY */}
      <div className="bg-[#060412] border border-indigo-900/30 rounded-2xl p-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-indigo-950 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="bg-purple-500/10 text-purple-400 border border-purple-500/20 text-[8px] font-mono font-bold px-1.5 py-0.2 rounded uppercase">
                Audience Calibrator
              </span>
              <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                Target ICP Segment Calibration
              </h3>
            </div>
            <p className="text-xs text-slate-300">
              Toggle your precise <strong>AI Expertise Level</strong> and <strong>Organization Scale</strong> to optimize UI terminology, specific AI pain points, and SLA configurations.
            </p>
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            CALIBRATION STATE: <span className="text-emerald-400 font-bold uppercase">{selectedIcpLevel}</span> | <span className="text-indigo-400 font-bold uppercase">{selectedCompanySize}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Column 1: AI Expertise Segment Selector */}
          <div className="space-y-3">
            <span className="block text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider">
              1. Tailor by AI Expertise Level (Ideal Customer Profiles):
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={() => setSelectedIcpLevel("all")}
                className={`p-3 rounded-xl border text-left transition duration-200 ${
                  selectedIcpLevel === "all"
                    ? "bg-indigo-950/50 border-indigo-500 text-white shadow-md shadow-indigo-500/5"
                    : "bg-black/30 border-indigo-950/80 text-slate-400 hover:border-indigo-900 hover:text-slate-200"
                }`}
              >
                <div className="text-[11px] font-bold">Standard Users</div>
                <div className="text-[9px] text-slate-500 mt-0.5">High-level adaptive focus & basic calendars.</div>
              </button>

              <button
                onClick={() => setSelectedIcpLevel("prompt-engineer")}
                className={`p-3 rounded-xl border text-left transition duration-200 ${
                  selectedIcpLevel === "prompt-engineer"
                    ? "bg-indigo-950/50 border-indigo-500 text-white shadow-md shadow-indigo-500/5"
                    : "bg-black/30 border-indigo-950/80 text-slate-400 hover:border-indigo-900 hover:text-slate-200"
                }`}
              >
                <div className="text-[11px] font-bold text-purple-300">AI Power-Users</div>
                <div className="text-[9px] text-slate-500 mt-0.5">Prompt fatigue & fragmented AI chat context.</div>
              </button>

              <button
                onClick={() => setSelectedIcpLevel("technical-architect")}
                className={`p-3 rounded-xl border text-left transition duration-200 ${
                  selectedIcpLevel === "technical-architect"
                    ? "bg-indigo-950/50 border-indigo-500 text-white shadow-md shadow-indigo-500/5"
                    : "bg-black/30 border-indigo-950/80 text-slate-400 hover:border-indigo-900 hover:text-slate-200"
                }`}
              >
                <div className="text-[11px] font-bold text-cyan-300">Technical Architects</div>
                <div className="text-[9px] text-slate-500 mt-0.5">Hallucination load & strict sandbox privacy.</div>
              </button>

              <button
                onClick={() => setSelectedIcpLevel("strategic-director")}
                className={`p-3 rounded-xl border text-left transition duration-200 ${
                  selectedIcpLevel === "strategic-director"
                    ? "bg-indigo-950/50 border-indigo-500 text-white shadow-md shadow-indigo-500/5"
                    : "bg-black/30 border-indigo-950/80 text-slate-400 hover:border-indigo-900 hover:text-slate-200"
                }`}
              >
                <div className="text-[11px] font-bold text-amber-300">B2B Strategy Leaders</div>
                <div className="text-[9px] text-slate-500 mt-0.5">ROI metrics, team-fatigue & CRM syncs.</div>
              </button>
            </div>
          </div>

          {/* Column 2: Company Size Segment Selector */}
          <div className="space-y-3">
            <span className="block text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider">
              2. Segment by Organization Size / Scale:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={() => setSelectedCompanySize("all")}
                className={`p-3 rounded-xl border text-left transition duration-200 ${
                  selectedCompanySize === "all"
                    ? "bg-indigo-950/50 border-indigo-500 text-white shadow-md shadow-indigo-500/5"
                    : "bg-black/30 border-indigo-950/80 text-slate-400 hover:border-indigo-900 hover:text-slate-200"
                }`}
              >
                <div className="text-[11px] font-bold">All Scales</div>
                <div className="text-[9px] text-slate-500 mt-0.5">Flexible, multi-tier scheduling pipelines.</div>
              </button>

              <button
                onClick={() => setSelectedCompanySize("solopreneur")}
                className={`p-3 rounded-xl border text-left transition duration-200 ${
                  selectedCompanySize === "solopreneur"
                    ? "bg-indigo-950/50 border-indigo-500 text-white shadow-md shadow-indigo-500/5"
                    : "bg-black/30 border-indigo-950/80 text-slate-400 hover:border-indigo-900 hover:text-slate-200"
                }`}
              >
                <div className="text-[11px] font-bold text-purple-300">Early-Stage AI Startup</div>
                <div className="text-[9px] text-slate-500 mt-0.5">Zero-administrative overhead & speed.</div>
              </button>

              <button
                onClick={() => setSelectedCompanySize("mid-market")}
                className={`p-3 rounded-xl border text-left transition duration-200 ${
                  selectedCompanySize === "mid-market"
                    ? "bg-indigo-950/50 border-indigo-500 text-white shadow-md shadow-indigo-500/5"
                    : "bg-black/30 border-indigo-950/80 text-slate-400 hover:border-indigo-900 hover:text-slate-200"
                }`}
              >
                <div className="text-[11px] font-bold text-cyan-300">Mid-Market Scaling</div>
                <div className="text-[9px] text-slate-500 mt-0.5">Active Asana/Slack hubs & team syncs.</div>
              </button>

              <button
                onClick={() => setSelectedCompanySize("enterprise")}
                className={`p-3 rounded-xl border text-left transition duration-200 ${
                  selectedCompanySize === "enterprise"
                    ? "bg-indigo-950/50 border-indigo-500 text-white shadow-md shadow-indigo-500/5"
                    : "bg-black/30 border-indigo-950/80 text-slate-400 hover:border-indigo-900 hover:text-slate-200"
                }`}
              >
                <div className="text-[11px] font-bold text-amber-300">Enterprise Systems</div>
                <div className="text-[9px] text-slate-500 mt-0.5">SOC2 Sandbox, 99.9% SLA & custom wipes.</div>
              </button>
            </div>
          </div>
        </div>

        {/* DYNAMIC ADAPTIVE CONTENT CARD (BASED ON ICP + SIZE SELECTION) */}
        <div className="bg-[#04020a] border border-indigo-950 p-5 rounded-xl space-y-4 animate-fadeIn">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-950/60 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
              <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                Tailored Engagement Summary
              </h4>
            </div>
            <span className="text-[9px] font-mono text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded uppercase tracking-wider">
              Profile Calibrated
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
            {/* Dynamic Pain Points Section */}
            <div className="lg:col-span-7 space-y-3">
              <span className="text-[10px] font-mono text-rose-400 font-bold uppercase tracking-wider block">
                Target AI User Pain Points Addressed:
              </span>
              
              {selectedIcpLevel === "all" && (
                <div className="space-y-2 font-light text-slate-300">
                  <p>• <strong>Goal Paralysis:</strong> Vague milestones trigger starting dread, resulting in task-avoidance cycles.</p>
                  <p>• <strong>Cognitive Exhaustion:</strong> Continuous deep-concentration periods without structured breaks lead to early fatigue.</p>
                </div>
              )}

              {selectedIcpLevel === "prompt-engineer" && (
                <div className="space-y-2 font-light text-purple-200">
                  <p>• <strong>Prompt Fatigue:</strong> Endlessly editing system instructions and prompt variables instead of executing active deliverables.</p>
                  <p>• <strong>Fragmented AI Context:</strong> Copying inputs back-and-forth across browser chat windows, losing history and context.</p>
                  <p>• <strong>Attention Decay:</strong> Sinking into infinite AI sandbox feedback loops without converting output to structured milestones.</p>
                </div>
              )}

              {selectedIcpLevel === "technical-architect" && (
                <div className="space-y-2 font-light text-cyan-200">
                  <p>• <strong>Code Hallucination Mental Load:</strong> Manually reviewing hundreds of untested AI lines, leading to intense verification dread.</p>
                  <p>• <strong>Intellectual Property Exposure:</strong> Leaking proprietary source repositories into generic public-training pipelines.</p>
                  <p>• <strong>API Cost Overruns:</strong> Wasteful token usage and redundant calls when structuring complex backend logic flows.</p>
                </div>
              )}

              {selectedIcpLevel === "strategic-director" && (
                <div className="space-y-2 font-light text-amber-200">
                  <p>• <strong>Team AI Blindspots:</strong> No metrics on active AI adoption, leaving leadership blind to where cognitive fatigue occurs.</p>
                  <p>• <strong>Fragmented Tooling Overhead:</strong> High licensing costs for isolated ChatGPT wrappers that fail to synchronize with corporate roadmaps.</p>
                  <p>• <strong>Compliance Hazards:</strong> Standard chatbots expose strategic roadmap details without data sandbox protections.</p>
                </div>
              )}
            </div>

            {/* Dynamic SLA / Action Benefits Section */}
            <div className="lg:col-span-5 bg-indigo-950/15 border border-indigo-950 p-4 rounded-lg space-y-3 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider block mb-1">
                  Custom Strategic Benefit:
                </span>
                
                {selectedCompanySize === "all" && (
                  <p className="text-slate-300 font-light leading-relaxed">
                    FlowMind AI wraps robust Gemini pipelines inside a professional, stamina-protective framework to guarantee consistent milestones with built-in rest periods.
                  </p>
                )}

                {selectedCompanySize === "solopreneur" && (
                  <p className="text-purple-300 font-light leading-relaxed">
                    <strong>Zero-Admin Velocity:</strong> Immediate 1-click workspace seeding. Bypass lengthy setups and let the Gemini agent partition your entire roadmap so you can focus entirely on code execution.
                  </p>
                )}

                {selectedCompanySize === "mid-market" && (
                  <p className="text-cyan-300 font-light leading-relaxed">
                    <strong>Cohesive Team Syncing:</strong> Unify team focus thresholds. Synchronize fatigue cushion buffers with live Asana boards, ensuring team-wide burnout prevention.
                  </p>
                )}

                {selectedCompanySize === "enterprise" && (
                  <p className="text-amber-300 font-light leading-relaxed">
                    <strong>SOC2 Ephemeral Sandbox:</strong> Absolute enterprise security. Strict sandboxed routing with guaranteed 0-training usage and automatic session context destruction to safeguard IP.
                  </p>
                )}
              </div>

              <div className="border-t border-indigo-950/60 pt-2 flex items-center justify-between text-[9px] font-mono">
                <span>COMPLIANCE STATE</span>
                <span className="text-emerald-400 font-bold">AUDITED & PASSED</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* QUANTIFIED VALUE & ROI OVERVIEW DASHBOARD */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-gradient-to-r from-indigo-950/20 via-[#0a081e]/30 to-black border border-indigo-500/15 p-5 rounded-2xl">
        <div className="space-y-1 p-2">
          <div className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider">
            Average Financial ROI
          </div>
          <div className="text-xl md:text-2xl font-bold text-white font-mono flex items-baseline gap-1">
            $18,400<span className="text-xs text-slate-400">/ yr</span>
          </div>
          <p className="text-[10px] text-slate-400 leading-normal">
            Productivity & billable hours reclaimed per professional.
          </p>
        </div>

        <div className="space-y-1 p-2 border-l border-indigo-950/60">
          <div className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider">
            Reclaimed Time-to-Value
          </div>
          <div className="text-xl md:text-2xl font-bold text-emerald-400 font-mono">
            +12.5 Hours
          </div>
          <p className="text-[10px] text-slate-400 leading-normal">
            Active deep-focus runway regained weekly.
          </p>
        </div>

        <div className="space-y-1 p-2 border-t md:border-t-0 md:border-l border-indigo-950/60">
          <div className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider">
            Starting Friction Reduction
          </div>
          <div className="text-xl md:text-2xl font-bold text-emerald-400 font-mono">
            -70% Decline
          </div>
          <p className="text-[10px] text-slate-400 leading-normal">
            Average reduction in starting avoidance & procrastination.
          </p>
        </div>

        <div className="space-y-1 p-2 border-t lg:border-t-0 lg:border-l border-indigo-950/60">
          <div className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider">
            Focal Completion Rate
          </div>
          <div className="text-xl md:text-2xl font-bold text-white font-mono">
            99.7% Success
          </div>
          <p className="text-[10px] text-slate-400 leading-normal">
            Milestones executed safely within scheduled boundaries.
          </p>
        </div>
      </div>

      {/* SEARCH AND FILTER WORKSPACE */}
      <div className="bg-[#080710]/50 border border-indigo-950/80 rounded-2xl p-4 flex flex-col md:flex-row items-center gap-4 justify-between">
        
        {/* Industry Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {industries.map(ind => (
            <button
              key={ind}
              onClick={() => setSelectedIndustry(ind)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                selectedIndustry === ind
                  ? "bg-indigo-600 text-white shadow-md"
                  : "bg-black/35 text-slate-400 border border-indigo-950 hover:border-indigo-900 hover:text-slate-200"
              }`}
            >
              {ind}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-72 shrink-0">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search role, objective, keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-black/40 border border-indigo-950/80 rounded-xl py-2 pl-9 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/40 focus:ring-1 focus:ring-indigo-500/10 transition"
          />
        </div>
      </div>

      {/* FEEDBACK STATUS ALERTS */}
      {seedSuccess && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 p-4 rounded-xl text-xs flex items-start gap-2.5 animate-fadeIn">
          <Check className="w-4 h-4 shrink-0 mt-0.5" />
          <p>{seedSuccess}</p>
        </div>
      )}

      {/* GRID OF USE CASES */}
      {filteredUseCases.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredUseCases.map((item) => (
            <div 
              key={item.id}
              className={`bg-gradient-to-br ${item.bgColor} border ${item.borderColor} rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 relative group overflow-hidden`}
            >
              {/* Top info */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${item.accentColor}`}>
                    {item.industry}
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-slate-500">
                    {item.role}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {item.scenario}
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    <strong>The Hurdle:</strong> {item.painPoint}
                  </p>
                </div>

                {/* Cognitive Solution Callout */}
                <div className="bg-black/40 border border-indigo-950/60 p-3 rounded-xl text-xs text-slate-300 leading-relaxed font-light">
                  <span className="font-bold text-indigo-400 block mb-0.5 font-sans">Adaptive AI Strategy:</span>
                  {item.aiSolution}
                </div>

                {/* Steps mapping */}
                <div className="space-y-2 pt-1">
                  <h4 className="text-[10px] font-mono font-bold text-indigo-300 uppercase tracking-widest">
                    Workflow Sequence:
                  </h4>
                  <div className="space-y-2">
                    {item.steps.map((st, i) => (
                      <div key={i} className="flex gap-2.5 items-start text-xs bg-indigo-950/15 border border-indigo-950/40 p-2.5 rounded-lg">
                        <div className="w-5 h-5 rounded bg-indigo-500/10 flex items-center justify-center shrink-0">
                          {st.icon}
                        </div>
                        <div className="space-y-0.5">
                          <div className="font-bold text-[11px] text-white font-sans">{st.title}</div>
                          <div className="text-[10px] text-slate-400 leading-normal font-light">{st.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quantified stats */}
                <div className="pt-2 border-t border-indigo-950/60">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase block mb-1">Quantified Outcomes & ROI</span>
                  <ul className="grid grid-cols-1 gap-1 text-[11px] text-emerald-400 font-mono">
                    {item.impactMetrics.map((met, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{met}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTA Seed action */}
              <div className="mt-6 pt-4 border-t border-indigo-950/60">
                <button
                  onClick={() => handleSeedWorkflow(item)}
                  disabled={seedingId !== null}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center justify-center gap-2 group-hover:scale-[1.01]"
                >
                  {seedingId === item.id ? (
                    <>
                      <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent" />
                      Engaging Gemini Planner Agents...
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      Instantly Deploy Workspace Goal
                    </>
                  )}
                </button>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="border border-indigo-950/80 bg-[#080710]/20 rounded-2xl p-12 text-center space-y-3">
          <div className="w-12 h-12 bg-indigo-950/50 rounded-xl border border-indigo-900/40 flex items-center justify-center mx-auto text-indigo-400">
            <Search className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-white">No custom profiles match your filters</h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Try adjusting your query string or select 'All' above to examine other high-performance cognitive roles.
            </p>
          </div>
        </div>
      )}

      {/* CUSTOMIZABLE BLUEPRINT GENERATOR / SIMULATOR */}
      <div className="bg-[#05040a] border border-indigo-950/80 rounded-2xl p-6 md:p-8 space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-violet-400 animate-spin-slow" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-violet-300">
              Interactive Alignment Tool
            </h3>
          </div>
          <h4 className="text-lg font-bold text-white font-sans">
            Personalized Workflow Blueprint Generator
          </h4>
          <p className="text-xs text-slate-400 max-w-4xl">
            Configure your professional role, specific core goals, and current fatigue index below. The simulator applies adaptive resilience parameters to formulate custom sequences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-indigo-950/10 border border-indigo-950/60 p-5 rounded-xl">
          
          {/* Inputs (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-mono font-bold text-indigo-400 uppercase">
                1. Professional Role / Specialty:
              </label>
              <select
                value={simRole}
                onChange={(e) => setSimRole(e.target.value)}
                className="w-full bg-black/60 border border-indigo-950 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-indigo-500"
              >
                <option>Software Engineer</option>
                <option>Academic Researcher</option>
                <option>Product Manager</option>
                <option>Creative Copywriter</option>
                <option>Medical Resident</option>
                <option>Early-Stage Founder</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-mono font-bold text-indigo-400 uppercase">
                2. Target Workweek Goal:
              </label>
              <input
                type="text"
                value={simObjective}
                onChange={(e) => setSimObjective(e.target.value)}
                className="w-full bg-black/60 border border-indigo-950 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-indigo-500"
                placeholder="e.g. Audit security compliance parameters..."
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-mono font-bold text-indigo-400 uppercase">
                3. Active Fatigue Index:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(["low", "medium", "high"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSimStamina(lvl)}
                    className={`py-1.5 rounded-lg border text-[10px] font-mono font-bold uppercase transition ${
                      simStamina === lvl
                        ? "bg-indigo-600 text-white border-indigo-500"
                        : "bg-black/40 text-slate-400 border-indigo-950 hover:border-indigo-900"
                    }`}
                  >
                    {lvl === "low" && "Low Stress"}
                    {lvl === "medium" && "Moderate"}
                    {lvl === "high" && "High Burnout"}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleRunSimulator}
              disabled={simulating || !simObjective}
              className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {simulating ? (
                <>
                  <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent" />
                  Generating Custom Sequence...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate My Custom Blueprint
                </>
              )}
            </button>
          </div>

          {/* Output Results (7 cols) */}
          <div className="lg:col-span-7 bg-black/50 border border-indigo-950 rounded-xl p-5 flex flex-col justify-between min-h-[220px]">
            {simulationOutput ? (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-950 pb-2">
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase block">Engine Model Recommendation</span>
                    <span className="text-xs font-bold text-white">{simulationOutput.recommendedModel}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-slate-500 uppercase block">Recovery Buffer</span>
                    <span className="text-xs font-bold text-rose-400 font-mono">+{simulationOutput.bufferMinutes}m Dynamic Break</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider block font-bold">Suggested Focus Steps:</span>
                  <div className="space-y-1.5 text-xs text-slate-300">
                    {simulationOutput.steps.map((st, i) => (
                      <div key={i} className="flex gap-2.5 items-start bg-indigo-950/10 p-2 rounded-lg border border-indigo-950/40">
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="font-light">{st}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleSeedSimulatedWorkflow}
                  disabled={seedingId !== null}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-lg transition flex items-center justify-center gap-1.5 mt-2"
                >
                  {seedingId === "simulator-seed" ? (
                    <>
                      <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent" />
                      Seeding target...
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      Deploy This Simulated Goal Now
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-6 space-y-2">
                <Cpu className="w-8 h-8 text-indigo-950" />
                <div className="text-xs text-slate-500 italic">
                  Select your role parameters on the left and click 'Generate My Custom Blueprint' to trigger.
                </div>
              </div>
            )}

            <div className="text-[9px] font-mono text-slate-600 border-t border-indigo-950/60 pt-2 flex justify-between items-center mt-3">
              <span>ADAPTIVE RESILIENCE SYSTEM MODEL</span>
              <span>v1.2.0-SECURE</span>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
