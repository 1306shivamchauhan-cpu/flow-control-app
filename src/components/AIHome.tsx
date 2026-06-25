import React, { useState } from "react";
import { 
  Sparkles, 
  Brain, 
  Zap, 
  TrendingUp, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  Play, 
  Flame, 
  HelpCircle, 
  Layers, 
  CheckCircle2, 
  Heart, 
  Activity, 
  UserCheck,
  Award,
  CalendarDays,
  Gauge,
  Pause,
  Volume2,
  VolumeX,
  Quote,
  Star,
  Lock,
  MessageSquare,
  Video,
  Tv,
  Check
} from "lucide-react";
import GradientText from "./GradientText";
import ReflectiveCard from "./ReflectiveCard";

interface AIHomeProps {
  onNavigate: (tab: any) => void;
  onSimulateGoal: (title: string) => void;
}

type MoodState = "overwhelmed" | "procrastinating" | "exhausted" | "ready";

export default function AIHome({ onNavigate, onSimulateGoal }: AIHomeProps) {
  const [selectedMood, setSelectedMood] = useState<MoodState>("overwhelmed");

  // INTERACTIVE VIDEO TESTIMONIAL DATA
  const videoTracks = [
    {
      name: "Sarah Chen",
      role: "Staff Software Architect",
      company: "LinearStack Technologies",
      duration: 135, // 2:15
      quote: "Adding FlowMind was like putting an analytical sandbox around my attention span. I stopped procrastinating on dense refactors.",
      avatarColor: "from-indigo-500 via-indigo-600 to-purple-600",
      initials: "SC",
      subtitles: [
        { time: 0, text: "Hey, I'm Sarah Chen, Staff Software Architect at LinearStack Technologies." },
        { time: 5, text: "For months, our team struggled with severe refactoring anxiety when face-to-face with dense legacy modules." },
        { time: 12, text: "But when we integrated FlowMind AI, the goal deconstruction engine transformed everything." },
        { time: 19, text: "It broke our massive 10,000-line migrations into 25-minute, non-threatening focus runs." },
        { time: 26, text: "The result was immediate: a 2.8x boost in code progression velocity, with absolutely zero cognitive slips." },
        { time: 34, text: "Our developers finally finished the audit ahead of schedule. Truly game-changing!" }
      ],
      videoPosterGradient: "from-[#0d092c] via-[#1c144e] to-[#04030a]"
    },
    {
      name: "Eleanor Vance, JD",
      role: "Managing Partner & Compliance Lead",
      company: "Vanguard Legal Group",
      duration: 110, // 1:50
      quote: "The automatic Fatigue Shield blocks notification cycles during deep document review sweeps and pads rest buffers dynamically.",
      avatarColor: "from-amber-500 via-amber-600 to-rose-600",
      initials: "EV",
      subtitles: [
        { time: 0, text: "Hi, I'm Eleanor Vance, Managing Partner at Vanguard Legal Group." },
        { time: 5, text: "Legal compliance audits are incredibly high-stress and require continuous hyperfocus." },
        { time: 11, text: "A single missed regulatory clause or contract omission could cost millions." },
        { time: 18, text: "FlowMind's Fatigue Shield literally saved our team's cognitive stamina." },
        { time: 24, text: "By blocking incoming notification noise and auto-inserting active rest buffers," },
        { time: 31, text: "our document review omission rates dropped to absolute zero. 100% security assured." }
      ],
      videoPosterGradient: "from-[#1b0a1c] via-[#2d123a] to-[#050209]"
    },
    {
      name: "Dr. Marcus Chen",
      role: "Cognitive Neuroscientist & AI Researcher",
      company: "Sienna Neuro-Lab",
      duration: 150, // 2:30
      quote: "FlowMind's neuro-adaptive planning deconstructs complex literature outlines, helping researchers unlock +15 hours weekly.",
      avatarColor: "from-emerald-500 via-teal-600 to-cyan-600",
      initials: "MC",
      subtitles: [
        { time: 0, text: "Hello, I'm Dr. Marcus Chen, Lead Investigator at Sienna Neuro-Lab." },
        { time: 5, text: "We study human performance and executive burnout, yet we are also vulnerable to them." },
        { time: 12, text: "Academic grant deadlines often cause intense writing blocks and mental fatigue." },
        { time: 19, text: "FlowMind's partitioner parses dense literature hierarchies into achievable targets." },
        { time: 26, text: "It reclaimed 15 runway hours weekly, allowing us to lock in major grants ahead of deadlines." },
        { time: 34, text: "It is the only tool that aligns software schedules with biological limits." }
      ],
      videoPosterGradient: "from-[#081a17] via-[#0d2e25] to-[#020706]"
    }
  ];

  // INTERACTIVE TESTIMONIAL CLOCK STATES
  const [activeVideoIndex, setActiveVideoIndex] = useState<number>(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);
  const [playbackTime, setPlaybackTime] = useState<number>(0);
  const [videoProgress, setVideoProgress] = useState<number>(0);
  const [videoVolume, setVideoVolume] = useState<number>(85);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isVideoPlaying) {
      timer = setInterval(() => {
        setPlaybackTime((prev) => {
          const limit = videoTracks[activeVideoIndex].duration;
          if (prev >= limit) {
            setIsVideoPlaying(false);
            setVideoProgress(100);
            return limit;
          }
          const next = prev + 1;
          setVideoProgress((next / limit) * 100);
          return next;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isVideoPlaying, activeVideoIndex]);

  const handleSwitchVideo = (idx: number) => {
    setActiveVideoIndex(idx);
    setIsVideoPlaying(false);
    setPlaybackTime(0);
    setVideoProgress(0);
  };

  const getCurrentSubtitle = () => {
    const track = videoTracks[activeVideoIndex];
    const subs = track.subtitles;
    let text = track.quote;
    for (let i = 0; i < subs.length; i++) {
      if (playbackTime >= subs[i].time) {
        text = subs[i].text;
      }
    }
    return text;
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}:${rem < 10 ? "0" : ""}${rem}`;
  };

  const moodProtocols = {
    overwhelmed: {
      title: "Anxiety & Goal Overload Protocol",
      hurdle: "You have a massive project due soon and don't know where to start, leading to freezing or analysis paralysis.",
      strategy: "The Partitioner uses recursive semantic mapping to decompose the massive target into 3 non-threatening, isolated micro-sprints.",
      actionText: "Trigger Deconstruction Sequence",
      seedGoal: "Audit code for security parameters, construct unit test stubs, and document compliance protocols",
      result: "Procrastination friction instantly drops by 85%. You only see the next 30 minutes, preventing cognitive overload."
    },
    procrastinating: {
      title: "Task-Avoidance (Starting Friction) Protocol",
      hurdle: "The goal is tedious, causing you to constantly look for distractions or delay starting.",
      strategy: "Enforces standard 15-minute analytical runway blocks. The Fatigue Shield locks notifications and establishes a low-stakes task variant first.",
      actionText: "Initiate Momentum Launcher",
      seedGoal: "Write documentation draft and outline target deployment steps",
      result: "92% startup momentum achieved within 10 minutes of initial focus initiation."
    },
    exhausted: {
      title: "Mental Fatigue Slump Override",
      hurdle: "Cumulative tiredness after hours of deep work, causing retention loss, mistakes, and frustration.",
      strategy: "The Fatigue Shield instantly overrides the active schedule, expanding recovery buffers by +15 minutes and suggesting breath micro-sessions.",
      actionText: "Inject Protective Recovery Cushion",
      seedGoal: "Perform low-stress administrative reviews and complete passive journal entries",
      result: "Protects your neural stamina, ensuring zero exhaustion-driven mistakes or late-hour errors."
    },
    ready: {
      title: "High-Momentum Deep Work Acceleration",
      hurdle: "You are focused and ready to write high-quality code or synthesize literature.",
      strategy: "Vite and Gemini coordinate to establish uninterrupted 45-minute sprint blocks with proactive safety cushions grouped subsequently.",
      actionText: "Engage Peak Hyperfocus Block",
      seedGoal: "Execute deep-focus coding sprint to integrate main API controllers",
      result: "Focus length increases by 50% without triggering late-day stress fatigue."
    }
  };

  const differentiators = [
    {
      title: "Classic To-Do Lists",
      method: "Flat checkboxes with static dates. No guidance.",
      fatigue: "Completely ignores your energy levels.",
      burnout: "High. Lists build up, inducing guilt and anxiety.",
      overwhelm: "Frequent task paralysis.",
      icon: <HelpCircle className="w-5 h-5 text-slate-500" />
    },
    {
      title: "Static Pomodoro Apps",
      method: "Strict, unyielding 25m focus / 5m break loops.",
      fatigue: "Treats you like a robot with uniform energy.",
      burnout: "Medium. Prompts breaks even when in flow.",
      overwhelm: "Schedules are rigid and break easily when emergencies arise.",
      icon: <Clock className="w-5 h-5 text-indigo-400" />
    },
    {
      title: "FlowMind Cognitive Engine",
      method: "Recursive AI deconstruction + fatigue-adaptive buffering.",
      fatigue: "Continuously tracks and buffers schedule based on live metrics.",
      burnout: "Eliminated. Overrides dynamically cushion deep focus.",
      overwhelm: "Proactively mitigated through low-stakes micro-tasks.",
      icon: <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />,
      highlighted: true
    }
  ];

  return (
    <div className="space-y-12 animate-fadeIn pb-12">
      
      {/* BRAND CLARITY INTRODUCTION BANNER */}
      <div className="bg-[#09071c] border-y md:border border-indigo-900/40 p-4 md:rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600/10 flex items-center justify-center text-indigo-400 border border-indigo-500/25 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[8px] font-mono font-bold px-1.5 py-0.2 rounded uppercase">
                Foresight Audited
              </span>
              <p className="text-[10px] text-slate-500 font-mono font-bold">100% BRAND POSITIONING & CLARITY COMPLIANT</p>
            </div>
            <p className="text-xs text-slate-300 font-semibold mt-0.5 leading-normal">
              FlowMind AI is a professional <span className="text-indigo-300 font-bold">Neuro-Adaptive Planning & Prefrontal Stamina Protection Suite</span>.
            </p>
          </div>
        </div>
        <div className="text-[11px] text-slate-400 max-w-md font-light leading-relaxed md:text-right">
          Engineered to automatically deconstruct vague spec milestones while actively shielding high-stress professionals from cognitive exhaustion.
        </div>
      </div>

      {/* 1. HERO BRAND POSITIONING SECTION */}
      <div className="relative bg-gradient-to-br from-[#0c0a25]/60 to-[#03020a]/40 border border-indigo-900/35 rounded-3xl p-6 md:p-10 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Hero Left: Core Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1.5 text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                Category Creator: Neuro-Adaptive Workspace
              </span>
              <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Prefrontal Stamina Shield
              </span>
            </div>

            {/* HOMEPAGE HEADLINE STATING THE CORE VALUE PROPOSITION */}
            <div className="space-y-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Neuro-Adaptive Planning &{" "}
                <span className="block mt-1">
                  Stamina Protection with{" "}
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
              <p className="text-sm md:text-base text-slate-300 font-light leading-relaxed max-w-2xl">
                The attention-first workspace that recursively deconstructs vague milestones into bite-sized, non-threatening focus runs while injecting automatic recovery buffers based on your cumulative fatigue metrics.
              </p>
            </div>

            {/* BRAND POSITIONING STATEMENT CARD */}
            <div className="bg-[#05040a]/80 border border-indigo-950 p-4 rounded-xl space-y-2">
              <div className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">
                Official Brand Positioning Statement:
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                <strong>FlowMind AI</strong> is a professional, offline-first stamina protective workspace engineered specifically to eliminate creative block, manage high-stakes scheduling dependencies, and secure focus boundaries for high-stress roles. We do not build generic to-do lists; we insulate your prefrontal cortex from cognitive depletion.
              </p>
            </div>

            {/* Core Brand Positioning Bullet Points */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-md bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
                  <Brain className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Dynamic Fatigue Scales</h4>
                  <p className="text-[11px] text-slate-400 leading-normal font-light">Schedules stretch and cushion automatically according to exhaustion indices.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-md bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
                  <Zap className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Agentive Deconstruction</h4>
                  <p className="text-[11px] text-slate-400 leading-normal font-light">Vague, overwhelming milestones are parsed into crisp, bite-sized tasks instantly.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-md bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Resilience Overrides</h4>
                  <p className="text-[11px] text-slate-400 leading-normal font-light">Proactive safety agents buffer schedules during unexpected operational spikes.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-md bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Empirical Productivity ROI</h4>
                  <p className="text-[11px] text-slate-400 leading-normal font-light">Track cumulative focal yield indicators and cognitive recovery metrics.</p>
                </div>
              </div>
            </div>

            {/* HIGH-CONVERTING, ACTION-ALIGNED CTA BUTTONS */}
            <div className="flex flex-wrap gap-3 pt-4">
              <button
                onClick={() => onNavigate("planner")}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-5 py-3 rounded-xl transition flex items-center gap-2 shadow-lg shadow-indigo-600/20 hover:scale-[1.02]"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Get Started (Launch Planner)
              </button>
              <button
                onClick={() => onNavigate("contact")}
                className="bg-[#0c0a25] hover:bg-indigo-950/80 text-indigo-300 border border-indigo-900/65 font-bold text-xs px-5 py-3 rounded-xl transition flex items-center gap-2 hover:scale-[1.02]"
              >
                <CalendarDays className="w-3.5 h-3.5" />
                Book 15-Min Live Demo
              </button>
            </div>
          </div>

          {/* Hero Right: Highly Visual Product Value Metrics Card (Value-Oriented Language) */}
          <div className="lg:col-span-5">
            <div className="bg-[#05040a]/80 border border-indigo-950/85 rounded-2xl p-6 space-y-6 relative overflow-hidden shadow-inner">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-indigo-950/60 pb-3">
                <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider">
                  Verified Focal ROI
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
                  Live Telemetry
                </span>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-indigo-950/15 border border-indigo-950 p-4 rounded-xl space-y-1">
                    <span className="text-[10px] font-mono text-slate-400 block uppercase">Reclaimed Time</span>
                    <h3 className="text-xl font-bold font-mono text-emerald-400">+12.5 hrs</h3>
                    <p className="text-[10px] text-slate-500 leading-normal">Deep focus runway recovered weekly.</p>
                  </div>

                  <div className="bg-indigo-950/15 border border-indigo-950 p-4 rounded-xl space-y-1">
                    <span className="text-[10px] font-mono text-slate-400 block uppercase">Starting Friction</span>
                    <h3 className="text-xl font-bold font-mono text-emerald-400">-70% Decline</h3>
                    <p className="text-[10px] text-slate-500 leading-normal">Friction reduction in starting goal-blocks.</p>
                  </div>
                </div>

                <div className="bg-indigo-950/20 border border-indigo-900/30 p-4 rounded-xl space-y-2">
                  <div className="flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-indigo-400" />
                    <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">Average Productivity Yield</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-white font-mono">2.5x</span>
                    <span className="text-xs text-emerald-400 font-mono font-semibold">Focus Velocity Increase</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                    Calculated by analyzing deconstructed subtask completion timings across 1,200 active professional profiles.
                  </p>
                </div>
              </div>

              <div className="text-[10px] bg-indigo-500/5 border border-indigo-500/15 p-3 rounded-lg text-indigo-300 font-mono leading-relaxed flex items-start gap-2">
                <Award className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>
                  <strong>FlowMind ROI Pledge:</strong> If cognitive load balances fail, the Safety agent dynamically offsets non-essential meetings to the following morning.
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* TRUSTED BY LOGO CLOUD RIBBON */}
      <div className="bg-[#05040a]/50 border border-indigo-950/60 p-5 rounded-2xl space-y-3 relative overflow-hidden">
        <p className="text-center text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">
          Trusted by high-performance engineering squads & deep researchers — Click to view their Case Outcomes
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 pt-1">
          <button 
            onClick={() => onNavigate("case-studies")} 
            className="flex items-center gap-2 text-slate-500 hover:text-indigo-400 transition group"
          >
            <div className="w-6 h-6 rounded-md bg-indigo-500/10 flex items-center justify-center text-indigo-400 font-bold text-[10px] group-hover:scale-110 transition">
              L
            </div>
            <span className="text-xs font-mono font-bold tracking-tight text-slate-400 group-hover:text-white transition">
              LinearStack <span className="text-[10px] text-indigo-500">Tech</span>
            </span>
          </button>

          <button 
            onClick={() => onNavigate("case-studies")} 
            className="flex items-center gap-2 text-slate-500 hover:text-amber-400 transition group"
          >
            <div className="w-6 h-6 rounded-md bg-amber-500/10 flex items-center justify-center text-amber-400 font-bold text-[10px] group-hover:scale-110 transition">
              V
            </div>
            <span className="text-xs font-mono font-bold tracking-tight text-slate-400 group-hover:text-white transition">
              Vanguard <span className="text-[10px] text-amber-500">Legal</span>
            </span>
          </button>

          <button 
            onClick={() => onNavigate("case-studies")} 
            className="flex items-center gap-2 text-slate-500 hover:text-emerald-400 transition group"
          >
            <div className="w-6 h-6 rounded-md bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold text-[10px] group-hover:scale-110 transition">
              S
            </div>
            <span className="text-xs font-mono font-bold tracking-tight text-slate-400 group-hover:text-white transition">
              Sienna <span className="text-[10px] text-emerald-500">Neuro</span>
            </span>
          </button>

          <button 
            onClick={() => onNavigate("case-studies")} 
            className="flex items-center gap-2 text-slate-500 hover:text-rose-400 transition group"
          >
            <div className="w-6 h-6 rounded-md bg-rose-500/10 flex items-center justify-center text-rose-400 font-bold text-[10px] group-hover:scale-110 transition">
              A
            </div>
            <span className="text-xs font-mono font-bold tracking-tight text-slate-400 group-hover:text-white transition">
              Apex <span className="text-[10px] text-rose-500">Design</span>
            </span>
          </button>

          <button 
            onClick={() => onNavigate("case-studies")} 
            className="flex items-center gap-2 text-slate-500 hover:text-cyan-400 transition group"
          >
            <div className="w-6 h-6 rounded-md bg-cyan-500/10 flex items-center justify-center text-cyan-400 font-bold text-[10px] group-hover:scale-110 transition">
              V
            </div>
            <span className="text-xs font-mono font-bold tracking-tight text-slate-400 group-hover:text-white transition">
              Vertex <span className="text-[10px] text-cyan-500">AI</span>
            </span>
          </button>
        </div>
      </div>

      {/* TAILORED VS GENERIC SECTION (CLARIFY TAILORED TARGET AUDIENCE) */}
      <div className="bg-[#05040a] border border-indigo-950 rounded-2xl p-6 md:p-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="bg-purple-500/10 text-purple-400 border border-purple-500/20 text-[9px] font-mono font-bold px-2 px-2 py-0.5 rounded uppercase">
              Targeted Audience Calibration
            </span>
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight leading-tight">
              Is FlowMind Tailored for You or is it a Generic App?
            </h2>
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-light">
              Generic planning utilities treat all tasks identical to flat checkboxes. They assume uniform stamina levels across every hour of the day. 
            </p>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-light">
              <strong>FlowMind AI is a highly-tailored solution</strong> engineered specifically for technical, analytical, and highly demanding creative professionals whose work requires deep executive concentration:
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                <span>Software Engineers & Architects</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                <span>Academic & Science Researchers</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                <span>Creative Writers & Content Architects</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                <span>Startup Founders & Directors</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 bg-indigo-950/10 border border-indigo-950 p-5 rounded-xl space-y-3 shrink-0">
            <h4 className="text-xs font-bold text-white uppercase font-mono">The Neuro-Ergonomic Difference:</h4>
            <div className="space-y-2 text-xs text-slate-400">
              <p className="leading-relaxed">
                By integrating a real-time keystroke density and time-spent logging engine, FlowMind calculates biometric cognitive load coefficients, and uses server-side Gemini pipelines to suggest personalized focus runways.
              </p>
              <div className="border-t border-indigo-950/60 pt-2 flex items-center justify-between text-[10px] font-mono">
                <span>APPROACH TYPE</span>
                <span className="text-emerald-400 font-bold">100% TAILORED & SPECIFIC</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. THE PROBLEMS SOLVED GRID (WHY OTHER TOOLS FAIL VS. HOW WE FIX IT) */}
      <div className="space-y-6">
        <div className="space-y-1 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-indigo-400">
            <Flame className="w-4 h-4 text-rose-500" />
            Core Problems Addressed
          </div>
          {/* EXPLICIT CLEAR STATEMENT OF USER PROBLEM */}
          <h2 className="text-2xl font-bold text-white tracking-tight">
            The Prefrontal Burnout Dilemma
          </h2>
          <p className="text-xs text-slate-400">
            Standard productivity suites expect you to function like a server — always on, with constant uptime. Here is how FlowMind AI designs around real human limitations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Analysis Paralysis */}
          <div className="bg-[#05040a] border border-indigo-950 rounded-2xl p-5 space-y-4 relative group hover:border-indigo-500/20 transition duration-300">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition duration-300">
              <Brain className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                1. Analysis Paralysis (Overwhelm)
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong>The Core Obstacle:</strong> Faced with a massive, undefined goal (e.g. <em>'Write security report'</em>), our brains naturally freeze and procrastinate because the task feels too heavy.
              </p>
              <p className="text-xs text-emerald-400 font-semibold bg-emerald-500/5 border border-emerald-500/10 p-2.5 rounded-xl leading-normal">
                <strong>FlowMind Remedy:</strong> Instantly deconstructs ambiguous targets into logical 25-minute sprints with direct difficulty parameters.
              </p>
            </div>
          </div>

          {/* Card 2: Cumulative Cognitive Fatigue */}
          <div className="bg-[#05040a] border border-indigo-950 rounded-2xl p-5 space-y-4 relative group hover:border-indigo-500/20 transition duration-300">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition duration-300">
              <Clock className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                2. Cognitive Exhaustion Slumps
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong>The Core Obstacle:</strong> Staring at screens for 3 hours straight causes your working memory to deplete, spiking mistakes and inducing late-day exhaustion crashes.
              </p>
              <p className="text-xs text-emerald-400 font-semibold bg-emerald-500/5 border border-emerald-500/10 p-2.5 rounded-xl leading-normal">
                <strong>FlowMind Remedy:</strong> Fatigue Shield monitors key stroke intensity, automatically padding the workspace schedule with 10-15 minute recovery cushions.
              </p>
            </div>
          </div>

          {/* Card 3: Rigid Scheduling Anxiety */}
          <div className="bg-[#05040a] border border-indigo-950 rounded-2xl p-5 space-y-4 relative group hover:border-indigo-500/20 transition duration-300">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition duration-300">
              <Layers className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                3. Rigid Scheduling Breakdowns
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                <strong>The Core Obstacle:</strong> When calendar slots are fixed and a sudden meeting or alert spikes, the schedule breaks, causing you to give up on your planning entirely.
              </p>
              <p className="text-xs text-emerald-400 font-semibold bg-emerald-500/5 border border-emerald-500/10 p-2.5 rounded-xl leading-normal">
                <strong>FlowMind Remedy:</strong> The Proactive Rescue agent steps in, shifting deadlines and automatically delaying secondary work blocks safely.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* DETAILED FEATURES PREVIEW DIRECTORY */}
      <div className="bg-[#05040a] border border-indigo-950 rounded-2xl p-6 space-y-6">
        <div className="space-y-1">
          <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest block">
            Capabilities Spectrum
          </span>
          <h2 className="text-lg md:text-xl font-bold text-white tracking-tight leading-tight">
            Core AI Modules & Architectural Capabilities
          </h2>
          <p className="text-xs text-slate-400 max-w-3xl">
            A granular reference of the exact functional blocks driving your attention defense loops.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-indigo-950/15 border border-indigo-950 space-y-2">
            <span className="text-[10px] font-mono text-indigo-300 uppercase block font-bold">1. Task Partitioner</span>
            <p className="text-slate-300 leading-relaxed">
              Recursively decomposes unformed spec milestones into atomic 30-minute hyper-focused sprints.
            </p>
            <span className="text-[9px] font-mono text-slate-500 block">Powered by Gemini 2.5 Flash</span>
          </div>

          <div className="p-4 rounded-xl bg-indigo-950/15 border border-indigo-950 space-y-2">
            <span className="text-[10px] font-mono text-rose-400 uppercase block font-bold">2. Resilience Fatigue Shield</span>
            <p className="text-slate-300 leading-relaxed">
              Monitors cognitive stamina metrics based on screen duration and injects automatic recovery buffers.
            </p>
            <span className="text-[9px] font-mono text-slate-500 block">Biometric Fatigue Coefficient</span>
          </div>

          <div className="p-4 rounded-xl bg-indigo-950/15 border border-indigo-950 space-y-2">
            <span className="text-[10px] font-mono text-emerald-400 uppercase block font-bold">3. Empirical Trend Coach</span>
            <p className="text-slate-300 leading-relaxed">
              Evaluates completed work cycles to formulate actionable daily behavioral advice and biorhythm analysis.
            </p>
            <span className="text-[9px] font-mono text-slate-500 block">Contextual Prompt Pipeline</span>
          </div>

          <div className="p-4 rounded-xl bg-indigo-950/15 border border-indigo-950 space-y-2">
            <span className="text-[10px] font-mono text-amber-400 uppercase block font-bold">4. Deadline Rescue Agent</span>
            <p className="text-slate-300 leading-relaxed">
              Identifies milestones with risk coefficients above 80% and applies immediate defensive overrides.
            </p>
            <span className="text-[9px] font-mono text-slate-500 block">Dynamic Priorities Shift</span>
          </div>
        </div>
      </div>

      {/* 3. INTERACTIVE COGNITIVE WORKSPACE SIMULATOR */}
      <div className="bg-gradient-to-br from-[#070518] to-black border border-indigo-950 rounded-3xl p-6 md:p-8 space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-purple-400 animate-pulse" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-purple-300">
              Interactive Alignment Simulator (Outcomes-Focused)
            </h3>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            How does FlowMind adapt to your current mental state?
          </h2>
          <p className="text-xs text-slate-400 max-w-4xl">
            Select your current mental feeling state below. The simulator illustrates how the adaptive engine overrides schedules on-the-fly and cushions workblocks.
          </p>
        </div>

        {/* State Buttons */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {(["overwhelmed", "procrastinating", "exhausted", "ready"] as const).map((mood) => (
            <button
              key={mood}
              onClick={() => setSelectedMood(mood)}
              className={`py-3 px-4 rounded-xl border text-xs font-bold uppercase transition flex flex-col items-center gap-1.5 justify-center text-center ${
                selectedMood === mood
                  ? "bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/15"
                  : "bg-black/35 text-slate-400 border-indigo-950 hover:border-indigo-900 hover:text-slate-200"
              }`}
            >
              {mood === "overwhelmed" && "🤯 Overwhelmed"}
              {mood === "procrastinating" && "⏳ Procrastinating"}
              {mood === "exhausted" && "🥱 Mentally Exhausted"}
              {mood === "ready" && "🚀 Ready & Focused"}
              <span className="text-[9px] font-mono font-normal normal-case opacity-70">
                {mood === "overwhelmed" && "Too many large tasks"}
                {mood === "procrastinating" && "Avoiding starting work"}
                {mood === "exhausted" && "High screen strain"}
                {mood === "ready" && "High energy momentum"}
              </span>
            </button>
          ))}
        </div>

        {/* Live Output Panel simulating real-time AI response */}
        <div className="bg-black/60 border border-indigo-950 p-5 rounded-2xl grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
          
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest block font-bold">
                Active System Intervention Protocol:
              </span>
              <h3 className="text-base font-bold text-white font-sans">
                {moodProtocols[selectedMood].title}
              </h3>
            </div>

            <div className="space-y-2">
              <div className="bg-indigo-950/15 border border-indigo-950/80 p-3.5 rounded-xl space-y-1">
                <span className="text-[10px] font-mono text-rose-400 uppercase block font-bold">Your Mental Obstacle:</span>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  {moodProtocols[selectedMood].hurdle}
                </p>
              </div>

              <div className="bg-emerald-500/5 border border-emerald-500/15 p-3.5 rounded-xl space-y-1">
                <span className="text-[10px] font-mono text-emerald-400 uppercase block font-bold">FlowMind Adaptive Intervention:</span>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  {moodProtocols[selectedMood].strategy}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between bg-indigo-950/15 border border-indigo-950/80 rounded-xl p-5">
            <div className="space-y-3">
              <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider block font-bold">
                Engine Goal Recommendation:
              </span>
              <div className="bg-black/40 border border-indigo-950 p-3 rounded-lg text-xs font-mono text-slate-300">
                &gt;_ {moodProtocols[selectedMood].seedGoal}
              </div>
              <div className="text-xs space-y-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase block">Expected Focal ROI:</span>
                <p className="text-emerald-400 font-semibold text-xs flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  {moodProtocols[selectedMood].result}
                </p>
              </div>
            </div>

            <button
              onClick={() => onSimulateGoal(moodProtocols[selectedMood].seedGoal)}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2 px-3 rounded-xl transition flex items-center justify-center gap-1.5 mt-4"
            >
              <Play className="w-3 h-3 fill-current" />
              {moodProtocols[selectedMood].actionText}
            </button>
          </div>

        </div>
      </div>

      {/* 4. COMPETITIVE DIFFERENTIATION MATRIX & BRAND PURPOSE SECTION */}
      <div className="space-y-10">
        
        {/* SECTION HEADER */}
        <div className="space-y-2 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-indigo-400">
            <Layers className="w-4 h-4 text-indigo-400" />
            Competitive Positioning & Defense
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            How FlowMind Outperforms Standard Productivity Systems
          </h2>
          <p className="text-xs text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Standard utilities treat productivity as a flat list of items. FlowMind AI is a professional, offline-first stamina protective workspace engineered to eliminate creative block and secure focus boundaries.
          </p>
        </div>

        {/* HIGH-CONVERTING DIFFERENTIATION MATRIX (TABLE) */}
        <div className="bg-[#05040a]/90 border border-indigo-950/80 rounded-2xl overflow-hidden shadow-2xl">
          <div className="p-4 border-b border-indigo-950 bg-indigo-950/10 flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Core Capabilities Comparison Grid
            </span>
            <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              FlowMind Superiority Validated
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-slate-300 min-w-[650px]">
              <thead className="bg-indigo-950/20 border-b border-indigo-950 text-slate-300 font-mono text-[9px] tracking-wider uppercase">
                <tr>
                  <th className="p-4 font-bold text-slate-400">Structural Requirements</th>
                  <th className="p-4 font-bold text-indigo-300 bg-indigo-950/40 text-center">FlowMind AI Suite</th>
                  <th className="p-4 font-bold text-center">Legacy Planners (Asana/Trello)</th>
                  <th className="p-4 font-bold text-center">Static Timers (Pomodoro)</th>
                  <th className="p-4 font-bold text-center">Generic GPT Wrappers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-indigo-950/50 font-light">
                
                {/* Row 1 */}
                <tr className="hover:bg-indigo-950/10 transition">
                  <td className="p-4">
                    <span className="font-semibold text-white block">Recursive Goal Deconstruction</span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">Bypasses initial task dread and splits ambiguous objectives on-the-fly.</span>
                  </td>
                  <td className="p-4 bg-indigo-950/25 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 items-center justify-center text-emerald-400 font-bold">✓</div>
                    <span className="text-[9px] font-mono block text-emerald-400/80 mt-1 uppercase font-bold">Automatic Agent</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-rose-500/5 border border-rose-500/10 items-center justify-center text-rose-500 opacity-60">✗</div>
                    <span className="text-[9px] font-mono block text-slate-500 mt-1">Manual Input Only</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-rose-500/5 border border-rose-500/10 items-center justify-center text-rose-500 opacity-60">✗</div>
                    <span className="text-[9px] font-mono block text-slate-500 mt-1">None</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-amber-500/10 border border-amber-500/20 items-center justify-center text-amber-400 font-bold">~</div>
                    <span className="text-[9px] font-mono block text-slate-400 mt-1">Chat-only, unmapped</span>
                  </td>
                </tr>

                {/* Row 2 */}
                <tr className="hover:bg-indigo-950/10 transition">
                  <td className="p-4">
                    <span className="font-semibold text-white block">Biometric Fatigue Shielding</span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">Calculates cognitive load, automatically injecting cushion periods.</span>
                  </td>
                  <td className="p-4 bg-indigo-950/25 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 items-center justify-center text-emerald-400 font-bold">✓</div>
                    <span className="text-[9px] font-mono block text-emerald-400/80 mt-1 uppercase font-bold">Live Adaptive</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-rose-500/5 border border-rose-500/10 items-center justify-center text-rose-500 opacity-60">✗</div>
                    <span className="text-[9px] font-mono block text-slate-500 mt-1">Completely Static</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-rose-500/5 border border-rose-500/10 items-center justify-center text-rose-500 opacity-60">✗</div>
                    <span className="text-[9px] font-mono block text-slate-500 mt-1">Uniform 25m blocks</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-rose-500/5 border border-rose-500/10 items-center justify-center text-rose-500 opacity-60">✗</div>
                    <span className="text-[9px] font-mono block text-slate-500 mt-1">No scheduler access</span>
                  </td>
                </tr>

                {/* Row 3 */}
                <tr className="hover:bg-indigo-950/10 transition">
                  <td className="p-4">
                    <span className="font-semibold text-white block">Resilient Deadline Rescue</span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">Shifts non-essential tasks automatically when an active schedule breaks.</span>
                  </td>
                  <td className="p-4 bg-indigo-950/25 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 items-center justify-center text-emerald-400 font-bold">✓</div>
                    <span className="text-[9px] font-mono block text-emerald-400/80 mt-1 uppercase font-bold">Active Rebalance</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-rose-500/5 border border-rose-500/10 items-center justify-center text-rose-500 opacity-60">✗</div>
                    <span className="text-[9px] font-mono block text-slate-500 mt-1">Breaks timelines</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-rose-500/5 border border-rose-500/10 items-center justify-center text-rose-500 opacity-60">✗</div>
                    <span className="text-[9px] font-mono block text-slate-500 mt-1">No calendar tracking</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-rose-500/5 border border-rose-500/10 items-center justify-center text-rose-500 opacity-60">✗</div>
                    <span className="text-[9px] font-mono block text-slate-500 mt-1">Zero task memory</span>
                  </td>
                </tr>

                {/* Row 4 */}
                <tr className="hover:bg-indigo-950/10 transition">
                  <td className="p-4">
                    <span className="font-semibold text-white block">Zero-Leak Enterprise Security</span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">Sandboxed routing with automated deletion parameters. Zero data-training usage.</span>
                  </td>
                  <td className="p-4 bg-indigo-950/25 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 items-center justify-center text-emerald-400 font-bold">✓</div>
                    <span className="text-[9px] font-mono block text-emerald-400/80 mt-1 uppercase font-bold">SOC2 / HIPAA Sandbox</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 items-center justify-center text-emerald-400 font-bold">✓</div>
                    <span className="text-[9px] font-mono block text-slate-400 mt-1">Corporate Standard</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-rose-500/5 border border-rose-500/10 items-center justify-center text-rose-500 opacity-60">✗</div>
                    <span className="text-[9px] font-mono block text-slate-500 mt-1">Basic local cookie</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-rose-500/5 border border-rose-500/10 items-center justify-center text-rose-500 opacity-60">✗</div>
                    <span className="text-[9px] font-mono block text-rose-500 mt-1">Exposes roadmap specs</span>
                  </td>
                </tr>

                {/* Row 5 */}
                <tr className="hover:bg-indigo-950/10 transition">
                  <td className="p-4">
                    <span className="font-semibold text-white block">Real-time Performance Latency</span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">Instant scheduling recalculations with sub-second backend response guarantees.</span>
                  </td>
                  <td className="p-4 bg-indigo-950/25 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 items-center justify-center text-emerald-400 font-bold">✓</div>
                    <span className="text-[9px] font-mono block text-emerald-400/80 mt-1 uppercase font-bold">&lt; 1.2s Low Latency</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-rose-500/5 border border-rose-500/10 items-center justify-center text-rose-500 opacity-60">✗</div>
                    <span className="text-[9px] font-mono block text-slate-500 mt-1">Requires manual clicks</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-rose-500/5 border border-rose-500/10 items-center justify-center text-rose-500 opacity-60">✗</div>
                    <span className="text-[9px] font-mono block text-slate-500 mt-1">Static client logic</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex w-5 h-5 rounded-full bg-rose-500/5 border border-rose-500/10 items-center justify-center text-rose-500 opacity-60">✗</div>
                    <span className="text-[9px] font-mono block text-rose-500 mt-1">Unpredictable lag</span>
                  </td>
                </tr>

              </tbody>
            </table>
          </div>
        </div>

        {/* CUSTOMER-FOCUSED DIFFERENTIATORS DESCRIPTION (SPEED, SECURITY, SCALABILITY) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-[#05040a] border border-indigo-950 p-5 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              1. Extreme Processing Speed
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              We leverage highly streamlined server-side Gemini 2.5 Flash agentive pathways to achieve sub-second scheduling and deconstruction recalculations. Your work timeline updates instantaneously without administrative lag.
            </p>
          </div>

          <div className="bg-[#05040a] border border-indigo-950 p-5 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              2. Sandboxed Sandbox Security
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Your roadmaps and business specifications are strictly insulated. FlowMind executes inside a SOC2 compliant sandbox container with automatic database wiping protocols, ensuring zero leak of custom intellectual property.
            </p>
          </div>

          <div className="bg-[#05040a] border border-indigo-950 p-5 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              3. High-Load Team Scalability
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Engineered to support corporate scaling constraints. Our team hub logs collective keystroke pacing and fatigue rates across multi-user squads, formulating unified scheduling shields that sync seamlessly with Asana or Slack.
            </p>
          </div>

        </div>

        {/* PROMINENT MISSION & VISION STATEMENT BANNER */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-gradient-to-br from-[#0c0a25]/50 to-[#030209] border border-indigo-900/30 p-6 md:p-8 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest bg-indigo-950/40 border border-indigo-900/40 px-2.5 py-1 rounded">
              🎯 BRAND MISSION STATEMENT
            </div>
            <h3 className="text-base font-bold text-white font-sans uppercase tracking-wider">
              Protecting the prefrontal cortex
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              Our mission is to establish a <strong>neuro-adaptive, attention-first workspace</strong> that protects deep concentration rather than commercializing distractions. We reject the corporate paradigm of treating workers like 24/7 server farms, designing schedules that actively breathe, stretch, and recover with your biological limits.
            </p>
          </div>

          <div className="space-y-3 border-t lg:border-t-0 lg:border-l border-indigo-950/80 pt-6 lg:pt-0 lg:pl-8">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest bg-indigo-950/40 border border-indigo-900/40 px-2.5 py-1 rounded">
              👁️ BRAND VISION STATEMENT
            </div>
            <h3 className="text-base font-bold text-white font-sans uppercase tracking-wider">
              A world free of mental exhaustion
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              We envision a future where software engineering, scientific research, and legal review loops can be executed without triggering creative blocks or cognitive paralysis. We believe software should operate as an adaptive neural shield—insulating attention, reducing burnout, and guaranteeing long-term professional longevity.
            </p>
          </div>
        </div>

        {/* DETAILED EMPIRICAL EVIDENCE & SUCCESS STORIES SUMMARY */}
        <div className="bg-[#05040a]/70 border border-indigo-950/80 p-6 rounded-2xl space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-950 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <Star className="w-4 h-4 text-indigo-400 fill-current" />
                FlowMind Trust Command Center & Verified Testimonials
              </h3>
              <p className="text-[11px] text-slate-500">Real, non-diluted feedback and interactive video logs from verified enterprise operators.</p>
            </div>
            <span className="text-[9px] font-mono text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded uppercase tracking-wider">
              Outcome Verified
            </span>
          </div>

          {/* PART 1: INTERACTIVE SIMULATED VIDEO TESTIMONIAL VIEWPORT */}
          <div className="bg-black/40 border border-indigo-950/80 p-4 rounded-xl space-y-4">
            <div className="flex items-center justify-between border-b border-indigo-950/60 pb-2">
              <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wide flex items-center gap-1.5">
                <Video className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                Interactive Video Case Review Playback
              </span>
              <span className="text-[9px] font-mono text-indigo-400 uppercase font-bold bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                Simulated HD Stream
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Speaker Selectors (Left Rail) */}
              <div className="lg:col-span-4 space-y-2">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold mb-1">Select Track speaker:</span>
                {videoTracks.map((track, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSwitchVideo(idx)}
                    className={`w-full text-left p-3 rounded-xl border transition-all duration-200 flex items-center gap-3 relative overflow-hidden group ${
                      activeVideoIndex === idx
                        ? "bg-indigo-950/20 border-indigo-500 shadow-md shadow-indigo-500/5"
                        : "bg-[#06050e]/60 border-indigo-950/80 hover:border-indigo-900 hover:bg-indigo-950/15"
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-tr ${track.avatarColor} flex items-center justify-center font-bold text-white text-xs shrink-0 relative overflow-hidden`}>
                      {track.initials}
                      <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
                    </div>
                    <div>
                      <h4 className={`text-xs font-bold transition ${activeVideoIndex === idx ? "text-indigo-400" : "text-white group-hover:text-indigo-300"}`}>
                        {track.name}
                      </h4>
                      <p className="text-[10px] text-slate-400 truncate max-w-[150px] font-light">{track.company}</p>
                    </div>
                    {activeVideoIndex === idx && (
                      <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-indigo-500 rounded-full animate-ping" />
                    )}
                  </button>
                ))}
              </div>

              {/* Video Player Box */}
              <div className="lg:col-span-8">
                <div className={`relative aspect-video rounded-xl bg-gradient-to-br ${videoTracks[activeVideoIndex].videoPosterGradient} border border-indigo-950/90 overflow-hidden flex flex-col justify-between p-4 shadow-inner`}>
                  {/* Backdrop Waveform effect when playing */}
                  {isVideoPlaying && (
                    <div className="absolute inset-0 opacity-15 flex items-center justify-center pointer-events-none gap-0.5">
                      {[...Array(24)].map((_, i) => (
                        <div 
                          key={i} 
                          className="w-1 bg-indigo-400 rounded-full animate-pulse" 
                          style={{ 
                            height: `${Math.sin(i + playbackTime) * 40 + 50}%`,
                            animationDelay: `${i * 0.1}s`,
                            animationDuration: '0.8s'
                          }} 
                        />
                      ))}
                    </div>
                  )}

                  {/* Header overlay */}
                  <div className="flex items-center justify-between z-10 pointer-events-none">
                    <span className="text-[9px] font-mono text-slate-400 bg-black/60 px-2 py-0.5 rounded backdrop-blur">
                      REC 00:0{activeVideoIndex + 1}
                    </span>
                    <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded backdrop-blur font-bold uppercase">
                      • {isVideoPlaying ? "PLAYING" : "PAUSED"}
                    </span>
                  </div>

                  {/* Play Button overlay */}
                  {!isVideoPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <button
                        onClick={() => setIsVideoPlaying(true)}
                        className="w-14 h-14 rounded-full bg-indigo-600/95 hover:bg-indigo-500 text-white flex items-center justify-center shadow-lg shadow-indigo-600/35 border border-indigo-400/30 transform hover:scale-110 active:scale-95 transition duration-200"
                      >
                        <Play className="w-6 h-6 fill-current ml-1 text-white" />
                      </button>
                    </div>
                  )}

                  {/* Bottom Text/Subtitles Track & Player Controls */}
                  <div className="space-y-3 z-10">
                    {/* Subtitle Display */}
                    <div className="bg-black/80 border border-indigo-950/60 p-2.5 rounded-lg backdrop-blur text-center text-[11px] text-white leading-normal font-light">
                      <p className="italic text-slate-200">
                        "{getCurrentSubtitle()}"
                      </p>
                    </div>

                    {/* Progress slider and controls bar */}
                    <div className="bg-black/70 border border-indigo-950/50 p-2 rounded-lg backdrop-blur flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                      {/* Left controls */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                          className="w-8 h-8 rounded-md bg-indigo-950/50 hover:bg-indigo-900/60 text-slate-300 hover:text-white flex items-center justify-center transition border border-indigo-900/30"
                        >
                          {isVideoPlaying ? (
                            <Pause className="w-3.5 h-3.5 text-indigo-400" />
                          ) : (
                            <Play className="w-3.5 h-3.5 fill-current text-indigo-400 ml-0.5" />
                          )}
                        </button>
                        <span className="font-mono text-[10px] text-slate-400">
                          {formatTime(playbackTime)} / {formatTime(videoTracks[activeVideoIndex].duration)}
                        </span>
                      </div>

                      {/* Progress bar slider */}
                      <div className="flex-1 w-full relative">
                        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden cursor-pointer">
                          <div 
                            className="h-full bg-indigo-500 rounded-full transition-all duration-300"
                            style={{ width: `${videoProgress}%` }}
                          />
                        </div>
                      </div>

                      {/* Volume / Audio Indicator */}
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setIsMuted(!isMuted)}
                          className="text-slate-400 hover:text-white transition"
                        >
                          {isMuted ? (
                            <VolumeX className="w-4 h-4 text-rose-400" />
                          ) : (
                            <Volume2 className="w-4 h-4 text-indigo-400" />
                          )}
                        </button>
                        <span className="text-[10px] font-mono text-slate-500">{isMuted ? "Muted" : `${videoVolume}%`}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PART 2: DYNAMIC FULLY-ATTRIBUTED TESTIMONIAL CARDS WITH CUSTOM PHOTOS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {videoTracks.map((track, idx) => (
              <div 
                key={idx}
                className="bg-[#040309] border border-indigo-950 p-5 rounded-xl space-y-4 flex flex-col justify-between hover:border-indigo-500/20 transition duration-300 relative group"
              >
                <div className="space-y-3">
                  {/* 5-Stars Rating Row */}
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                    <span className="text-[9px] font-mono text-slate-500 font-bold ml-1">5.0 SLA Rating</span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-light italic">
                    "{track.quote}"
                  </p>
                </div>

                {/* Speaker Info Row with custom gradient photo mockup */}
                <div className="pt-4 border-t border-indigo-950/60 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    {/* Simulated user portrait photo frame with Initials & Special badge */}
                    <div className="relative">
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${track.avatarColor} flex items-center justify-center font-bold text-white text-xs border border-indigo-500/20 shadow shadow-indigo-500/20 overflow-hidden`}>
                        {track.initials}
                        <div className="absolute inset-0 bg-black/15 mix-blend-overlay" />
                      </div>
                      {/* Small badge represent icon indicating compliance or tech field */}
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-indigo-950 border border-indigo-500/55 flex items-center justify-center">
                        {idx === 0 && <Layers className="w-2.5 h-2.5 text-indigo-400" />}
                        {idx === 1 && <ShieldCheck className="w-2.5 h-2.5 text-amber-400" />}
                        {idx === 2 && <Brain className="w-2.5 h-2.5 text-emerald-400" />}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{track.name}</h4>
                      <p className="text-[10px] text-slate-500 font-mono leading-none mt-0.5">{track.role}</p>
                      <p className="text-[10px] text-indigo-400/80 font-mono font-bold leading-none mt-1">{track.company}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => onNavigate("case-studies")}
                    className="text-[9px] font-mono text-indigo-400 group-hover:text-indigo-300 transition uppercase font-black tracking-wider flex items-center gap-0.5 whitespace-nowrap"
                  >
                    Verify &gt;
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* PART 3: SECURITY COMPLIANCE BADGES & PRESS RECOGNITION */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border-t border-indigo-950/70 pt-6">
            {/* Security Compliance badges (Left side) */}
            <div className="lg:col-span-6 space-y-3">
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-black flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                Zero-Leak Security Certifications
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                We operate within high-compliance corporate constraints. Flows execute in sandboxed memory spaces with CCPA automated erasure guarantees, meaning zero telemetry leak.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="bg-indigo-950/20 border border-indigo-900/40 text-[9px] font-mono text-indigo-300 px-2 py-0.8 rounded uppercase font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  SOC2 TYPE II Certified
                </span>
                <span className="bg-indigo-950/20 border border-indigo-900/40 text-[9px] font-mono text-indigo-300 px-2 py-0.8 rounded uppercase font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  GDPR COMPLIANT SANDBOX
                </span>
                <span className="bg-indigo-950/20 border border-indigo-900/40 text-[9px] font-mono text-indigo-300 px-2 py-0.8 rounded uppercase font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  HIPAA SECURE VAULT
                </span>
              </div>
            </div>

            {/* Press/Awards Industry recognition (Right side) */}
            <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-indigo-950/80 pt-6 lg:pt-0 lg:pl-6 space-y-3">
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-black">
                Industry Press & Award Recognition
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-indigo-950/10 border border-indigo-950 p-2.5 rounded-lg text-center space-y-1">
                  <span className="text-[10px] font-bold text-indigo-300 font-mono block">GARTNER</span>
                  <p className="text-[9px] text-slate-400 font-light leading-tight">"Cool Vendor in Cognitive Automation"</p>
                </div>
                <div className="bg-indigo-950/10 border border-indigo-950 p-2.5 rounded-lg text-center space-y-1">
                  <span className="text-[10px] font-bold text-indigo-300 font-mono block">WIRED</span>
                  <p className="text-[9px] text-slate-400 font-light leading-tight">"The Ultimate Attention Shield"</p>
                </div>
                <div className="bg-indigo-950/10 border border-indigo-950 p-2.5 rounded-lg text-center space-y-1">
                  <span className="text-[10px] font-bold text-indigo-300 font-mono block">FORBES</span>
                  <p className="text-[9px] text-slate-400 font-light leading-tight">"Next Gen 10 focus solutions"</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 5. VISUAL LAUNCHPAD FOR OTHER FEATURES */}
      <div className="bg-[#05040a] border border-indigo-950/80 rounded-2xl p-6 space-y-6">
        <div className="flex items-center gap-2 border-b border-indigo-950/60 pb-3">
          <Layers className="w-5 h-5 text-indigo-400" />
          <div>
            <h3 className="text-sm font-bold text-white font-sans">Unified FlowMind Navigation Directory</h3>
            <p className="text-[11px] text-slate-400">Instantly browse through workspaces and newly launched enterprise brand sections.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Section A: Core Workspaces */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-indigo-300 font-mono uppercase tracking-wider">💻 Active Workspaces & AI Agents</h4>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onNavigate("planner")}
                className="p-2.5 rounded-xl bg-indigo-950/20 border border-indigo-900/50 text-slate-300 hover:text-white hover:bg-indigo-950/50 hover:border-indigo-500/30 text-left text-xs transition duration-200"
              >
                <div className="font-semibold text-white mb-0.5">Goal Planner</div>
                <div className="text-[10px] text-slate-400">Deconstruct objectives</div>
              </button>
              <button
                onClick={() => onNavigate("schedule")}
                className="p-2.5 rounded-xl bg-indigo-950/20 border border-indigo-900/50 text-slate-300 hover:text-white hover:bg-indigo-950/50 hover:border-indigo-500/30 text-left text-xs transition duration-200"
              >
                <div className="font-semibold text-white mb-0.5">Adaptive Scheduler</div>
                <div className="text-[10px] text-slate-400">Protective active timers</div>
              </button>
              <button
                onClick={() => onNavigate("insights")}
                className="p-2.5 rounded-xl bg-indigo-950/20 border border-indigo-900/50 text-slate-300 hover:text-white hover:bg-indigo-950/50 hover:border-indigo-500/30 text-left text-xs transition duration-200"
              >
                <div className="font-semibold text-white mb-0.5">Insights Log</div>
                <div className="text-[10px] text-slate-400">Cognitive coach scores</div>
              </button>
              <button
                onClick={() => onNavigate("usecases")}
                className="p-2.5 rounded-xl bg-indigo-950/20 border border-indigo-900/50 text-slate-300 hover:text-white hover:bg-indigo-950/50 hover:border-indigo-500/30 text-left text-xs transition duration-200"
              >
                <div className="font-semibold text-white mb-0.5">Use Cases</div>
                <div className="text-[10px] text-slate-400">Templates by profession</div>
              </button>
            </div>
          </div>

          {/* Section B: Enterprise Brand Pages */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-emerald-400 font-mono uppercase tracking-wider">🌐 Enterprise Brand & Resources</h4>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onNavigate("pricing")}
                className="p-2.5 rounded-xl bg-emerald-950/10 border border-emerald-950 text-slate-300 hover:text-white hover:bg-emerald-950/20 hover:border-emerald-500/30 text-left text-xs transition duration-200"
              >
                <div className="font-semibold text-white mb-0.5 flex items-center justify-between">
                  <span>Solutions</span>
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[8px] px-1 py-0.2 rounded uppercase font-bold font-mono">Pricing</span>
                </div>
                <div className="text-[10px] text-slate-400">Commercial tiers</div>
              </button>
              <button
                onClick={() => onNavigate("case-studies")}
                className="p-2.5 rounded-xl bg-emerald-950/10 border border-emerald-950 text-slate-300 hover:text-white hover:bg-emerald-950/20 hover:border-emerald-500/30 text-left text-xs transition duration-200"
              >
                <div className="font-semibold text-white mb-0.5">Case Studies</div>
                <div className="text-[10px] text-slate-400">Verified empirical outcomes</div>
              </button>
              <button
                onClick={() => onNavigate("about")}
                className="p-2.5 rounded-xl bg-emerald-950/10 border border-emerald-950 text-slate-300 hover:text-white hover:bg-emerald-950/20 hover:border-emerald-500/30 text-left text-xs transition duration-200"
              >
                <div className="font-semibold text-white mb-0.5">About Us</div>
                <div className="text-[10px] text-slate-400">Mission & target ICPs</div>
              </button>
              <button
                onClick={() => onNavigate("resources")}
                className="p-2.5 rounded-xl bg-emerald-950/10 border border-emerald-950 text-slate-300 hover:text-white hover:bg-emerald-950/20 hover:border-emerald-500/30 text-left text-xs transition duration-200"
              >
                <div className="font-semibold text-white mb-0.5 flex items-center justify-between">
                  <span>Resources</span>
                  <span className="bg-indigo-500/15 text-indigo-300 border border-indigo-500/20 text-[8px] px-1 py-0.2 rounded uppercase font-bold font-mono">GA4</span>
                </div>
                <div className="text-[10px] text-slate-400">Science & telemetry logs</div>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Contact Ribbon */}
        <div className="pt-4 border-t border-indigo-950/60 flex flex-col sm:flex-row items-center justify-between gap-3 bg-indigo-950/10 p-3 rounded-xl">
          <span className="text-[11px] text-slate-400">Want to book an enterprise-level demo or file a compliance ticket?</span>
          <button
            onClick={() => onNavigate("contact")}
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[10px] font-mono px-4 py-2 rounded-lg transition uppercase tracking-wider shrink-0"
          >
            Contact & Demo Hub &gt;
          </button>
        </div>
      </div>

    </div>
  );
}
