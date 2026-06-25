import React, { useState, useEffect } from "react";
import {
  Brain,
  Calendar,
  Clock,
  Check,
  Plus,
  Trash2,
  AlertTriangle,
  Play,
  Square,
  Sparkles,
  TrendingUp,
  Zap,
  Activity,
  User,
  LogOut,
  X,
  FileText,
  ArrowRight
} from "lucide-react";
import { type Task, type ScheduleBlock, type AIInsight, type FocusSession } from "./types";
import GradientText from "./components/GradientText";
import ReflectiveCard from "./components/ReflectiveCard";
import StaggeredMenu from "./components/StaggeredMenu";
import Aurora from "./components/Aurora";
import BrandHero from "./components/BrandHero";
import AIFeaturesBreakdown from "./components/AIFeaturesBreakdown";
import AIUseCases from "./components/AIUseCases";
import AIHome from "./components/AIHome";
import AISolutions from "./components/AISolutions";
import AICaseStudies from "./components/AICaseStudies";
import AIAbout from "./components/AIAbout";
import AIResources from "./components/AIResources";
import AIContact from "./components/AIContact";
import AIForesightAudit from "./components/AIForesightAudit";

export default function App() {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<"home" | "planner" | "schedule" | "insights" | "features" | "usecases" | "solutions" | "services" | "pricing" | "case-studies" | "about" | "resources" | "contact" | "audit">("home");

  // App states
  const [tasks, setTasks] = useState<Task[]>([]);
  const [schedule, setSchedule] = useState<ScheduleBlock[]>([]);
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  
  // Timer states
  const [activeTimerSession, setActiveTimerSession] = useState<FocusSession | null>(null);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState<number>(0);
  const timerIntervalRef = React.useRef<any | null>(null);
  const [totalSecondsElapsed, setTotalSecondsElapsed] = useState<number>(0);

  // Form states
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDueDate, setNewTaskDueDate] = useState(
    new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
  );
  const [newTaskMinutes, setNewTaskMinutes] = useState(120);
  const [newTaskCategory, setNewTaskCategory] = useState<"work" | "personal" | "learning" | "health">("work");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorText, setErrorText] = useState("");

  // Loading indicator for AI creation
  const [aiPlanningStatus, setAiPlanningStatus] = useState<string | null>(null);

  // Exit-Intent Pop-up states
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [exitEmail, setExitEmail] = useState("");
  const [exitSuccess, setExitSuccess] = useState(false);
  const [exitLoading, setExitLoading] = useState(false);
  const [exitProgress, setExitProgress] = useState(0);

  // Trigger once per session mouseleave
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 15) {
        const dismissed = sessionStorage.getItem("exit_intent_dismissed");
        if (!dismissed) {
          setShowExitIntent(true);
        }
      }
    };
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const handleExitIntentDownload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!exitEmail) return;

    setExitLoading(true);
    setExitProgress(5);
    
    // Simulate interactive generation and download process
    const interval = setInterval(() => {
      setExitProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setExitLoading(false);
          setExitSuccess(true);
          // Set in session storage so it doesn't trigger again
          sessionStorage.setItem("exit_intent_dismissed", "true");
          return 100;
        }
        return prev + 15;
      });
    }, 150);
  };

  // Fetch initial data
  useEffect(() => {
    fetchTasks();
    fetchSchedule();
    fetchInsights();
  }, []);

  // Dynamic SEO Page Title & Meta Description Management
  useEffect(() => {
    const titles: Record<string, string> = {
      home: "FlowMind AI | Neuro-Adaptive Planning & Stamina Protection Suite",
      solutions: "FlowMind Solutions | Transparent ROI-Backed Pricing Plans",
      services: "FlowMind Services | Neuro-Adaptive Focus & Deliverable Offerings",
      pricing: "FlowMind Pricing | Transparent ROI-Backed Focal Protection Plans",
      "case-studies": "FlowMind Case Studies | Quantified Empirical Outcomes & Proof",
      about: "About FlowMind | Our Mission, Vision & Target Archetype ICPs",
      resources: "FlowMind Resources | Cognitive Focus Neuroscience & Live GA4 Telemetry",
      contact: "Contact FlowMind | Schedule a Live Focal Assessment Workshop",
      planner: "Goal Planner Agent | Recursive Deconstruction Workspace",
      schedule: "Adaptive Focus Scheduler | Real-time Resilient Overrides",
      insights: "Cognitive Insights Log | Live Cumulative Fatigue Reports",
      features: "Detailed AI Features | Cumulative Fatigue Shields & Overrides",
      usecases: "AI Role Use Cases | Software Engineers, Lawyers, Scholars",
      audit: "Foresight Web Compliance Audit | 100% B2B SEO & Brand Optimization"
    };

    const descriptions: Record<string, string> = {
      home: "FlowMind AI is a neuro-adaptive, attention-first work environment that automates goal deconstruction and protects creative stamina from burnout.",
      solutions: "Choose the pricing tier that matches your cognitive output. FlowMind provides transparent annual savings, SOC2 safety buffers, and outcome pledges.",
      services: "Access deconstruction services, active fatigue shield, and other neuro-adaptive offerings to elevate engineering squad outputs.",
      pricing: "Select from Starter, Pro, or Enterprise pricing tiers, backed by transparent ROI and B2B focal protection pledges.",
      "case-studies": "Read documented operator case studies. Learn how platform architects, legal counsel, and cognitive scholars boost velocity and prevent burnout.",
      about: "Discover the neuroscience team behind FlowMind. Read our core mission and target ideal customer profiles across technical and creative domains.",
      resources: "Access peer-reviewed articles regarding prefrontal threat freezing, cumulative screen strains, and view live GA4 Tag Manager event logs.",
      contact: "Submit support tickets or request a live 15-minute focal deconstruction workshop with our neuro-ergonomics ergonomics engineers.",
      planner: "Parse unformed milestone specs and recursively generate action-oriented focus blocks through Gemini-powered models.",
      schedule: "Monitor live schedule blocks, log actual focus sessions, and trigger dynamic rescue replanners when deadlines slip.",
      insights: "Review historical metrics compiled daily by cognitive coach and recovery agents to isolate cognitive bottlenecks.",
      features: "Compare FlowMind features against traditional Pomodoro static tools. Dive into predictive fatigue shield architectures.",
      usecases: "Find tailor-made deconstruction templates matching your role as an engineer, marketer, project director, or writer.",
      audit: "Monitor external Foresight Compliance audits, resolve performance, metadata, schema markup, and B2B positioning bottlenecks in real-time."
    };

    // Map tabs to URL slugs for canonical / OG URLs
    const slugs: Record<string, string> = {
      home: "",
      solutions: "solutions",
      services: "services",
      pricing: "pricing",
      "case-studies": "case-studies",
      about: "about",
      resources: "resources",
      contact: "contact",
      planner: "planner",
      schedule: "schedule",
      insights: "insights",
      features: "features",
      usecases: "usecases",
      audit: "audit"
    };

    const BASE_URL = "https://flowmind.ai";
    const slug = slugs[activeTab] ?? activeTab;
    const pageUrl = slug ? `${BASE_URL}/${slug}` : `${BASE_URL}/`;

    const activeTitle = titles[activeTab] || "FlowMind AI";
    const activeDesc = descriptions[activeTab] || "FlowMind AI | Attention Protection";

    // ── 1. Page title ──────────────────────────────────────────────
    document.title = activeTitle;

    // ── 2. Meta description ────────────────────────────────────────
    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        const parts = selector.match(/\[([^=]+)="([^"]+)"\]/);
        if (parts) el.setAttribute(parts[1], parts[2]);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', "content", activeDesc);

    // ── 3. Open Graph tags ─────────────────────────────────────────
    setMeta('meta[property="og:title"]',       "content", activeTitle);
    setMeta('meta[property="og:description"]', "content", activeDesc);
    setMeta('meta[property="og:url"]',         "content", pageUrl);

    // ── 4. Twitter Card tags ───────────────────────────────────────
    setMeta('meta[name="twitter:title"]',       "content", activeTitle);
    setMeta('meta[name="twitter:description"]', "content", activeDesc);

    // ── 5. Canonical link ──────────────────────────────────────────
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link") as HTMLLinkElement;
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", pageUrl);

    // ── 6. Breadcrumb JSON-LD (injected/replaced per navigation) ──
    const breadcrumbId = "flowmind-breadcrumb-schema";
    let breadcrumbEl = document.getElementById(breadcrumbId);
    if (!breadcrumbEl) {
      breadcrumbEl = document.createElement("script");
      breadcrumbEl.id = breadcrumbId;
      breadcrumbEl.type = "application/ld+json";
      document.head.appendChild(breadcrumbEl);
    }
    const breadcrumbItems = [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` }
    ];
    if (slug) {
      breadcrumbItems.push({
        "@type": "ListItem",
        position: 2,
        name: activeTitle.split("|")[0].trim(),
        item: pageUrl
      });
    }
    breadcrumbEl.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems
    });
  }, [activeTab]);

  // Clean up running focus timer intervals on unmount
  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await fetch("/api/tasks");
      const data = await response.json();
      if (Array.isArray(data)) {
        setTasks(data);
        if (data.length > 0 && !selectedTaskId) {
          setSelectedTaskId(data[0].id);
        }
      } else {
        console.error("Failed fetching tasks: expected array, got", data);
      }
    } catch (e) {
      console.error("Failed fetching tasks", e);
    }
  };

  const fetchSchedule = async () => {
    try {
      const response = await fetch("/api/schedule");
      const data = await response.json();
      if (Array.isArray(data)) {
        setSchedule(data);
      } else {
        console.error("Failed fetching schedule: expected array, got", data);
      }
    } catch (e) {
      console.error("Failed fetching schedule", e);
    }
  };

  const fetchInsights = async () => {
    try {
      const response = await fetch("/api/coach/history");
      const data = await response.json();
      if (Array.isArray(data)) {
        setInsights(data);
      } else {
        console.error("Failed fetching insights: expected array, got", data);
      }
    } catch (e) {
      console.error("Failed fetching insights", e);
    }
  };

  // Create Goal
  const handleSubmitTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    setIsSubmitting(true);
    setAiPlanningStatus("Activating Gemini Planner & Prioritizer Agents...");
    setErrorText("");

    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTaskTitle,
          dueDate: newTaskDueDate,
          estimatedMinutes: newTaskMinutes,
          category: newTaskCategory,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to delegate task to FlowMind Orchestration Layer.");
      }

      const result = await response.json();
      setAiPlanningStatus(null);
      setNewTaskTitle("");
      
      // Refresh context
      await fetchTasks();
      await fetchSchedule();
      await fetchInsights();

      // Automatically focus on the newly planned task
      if (result.task?.id) {
        setSelectedTaskId(result.task.id);
      }
    } catch (e: any) {
      setErrorText(e.message || "An error occurred during AI planning.");
      setAiPlanningStatus(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Simulate seeding a templated goal from BrandHero
  const handleSimulateGoal = async (title: string) => {
    setIsSubmitting(true);
    setAiPlanningStatus("Activating Gemini Planner & Prioritizer Agents...");
    setErrorText("");

    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          estimatedMinutes: 120,
          category: "work",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to delegate task to FlowMind Orchestration Layer.");
      }

      const result = await response.json();
      setAiPlanningStatus(null);
      
      // Refresh context
      await fetchTasks();
      await fetchSchedule();
      await fetchInsights();

      // Automatically focus on the newly planned task
      if (result.task?.id) {
        setSelectedTaskId(result.task.id);
      }
    } catch (e: any) {
      setErrorText(e.message || "An error occurred during AI planning.");
      setAiPlanningStatus(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Simulate triggering rescue mode
  const handleTriggerRescueSimulation = async () => {
    if (schedule.length > 0) {
      const targetBlock = schedule.find(b => !b.isCompleted) || schedule[0];
      if (targetBlock) {
        await handleMissedBlock(targetBlock.id);
        return;
      }
    }

    setAiPlanningStatus("Creating temporary milestone for Rescue Simulation...");
    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "System Load Stress Test",
          dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          estimatedMinutes: 60,
          category: "work",
        }),
      });

      if (response.ok) {
        const result = await response.json();
        const dataTasks = await fetch("/api/tasks").then(res => res.json());
        setTasks(dataTasks);
        const dataSchedule = await fetch("/api/schedule").then(res => res.json());
        setSchedule(dataSchedule);
        
        const block = dataSchedule.find((b: any) => b.taskId === result.task?.id);
        if (block) {
          await handleMissedBlock(block.id);
        } else {
          await fetchInsights();
        }
      }
    } catch (e) {
      console.error("Rescue simulation setup failed", e);
    } finally {
      setAiPlanningStatus(null);
    }
  };

  // Complete Subtask
  const handleToggleSubtask = async (taskId: string, subtaskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;

    const updatedSubtasks = task.subtasks.map((sub) => {
      if (sub.id === subtaskId) {
        return { ...sub, isCompleted: !sub.isCompleted };
      }
      return sub;
    });

    const isAllCompleted = updatedSubtasks.every((sub) => sub.isCompleted);

    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subtasks: updatedSubtasks,
          isCompleted: isAllCompleted,
        }),
      });

      if (response.ok) {
        fetchTasks();
        fetchSchedule();
        fetchInsights();
      }
    } catch (e) {
      console.error("Failed toggle subtask", e);
    }
  };

  // Toggle complete Task
  const handleToggleTask = async (taskId: string, currentlyCompleted: boolean) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isCompleted: !currentlyCompleted,
        }),
      });

      if (response.ok) {
        fetchTasks();
        fetchSchedule();
        fetchInsights();
      }
    } catch (e) {
      console.error("Failed toggle task", e);
    }
  };

  // Delete Task
  const handleDeleteTask = async (taskId: string) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        if (selectedTaskId === taskId) {
          setSelectedTaskId(null);
        }
        fetchTasks();
        fetchSchedule();
        fetchInsights();
      }
    } catch (e) {
      console.error("Failed delete task", e);
    }
  };

  // Skip/Miss Schedule Block (Engagement of Recovery Agent)
  const handleMissedBlock = async (blockId: string) => {
    setAiPlanningStatus("Activating Recovery Agent. Recalculating Schedule...");
    try {
      const response = await fetch(`/api/schedule/${blockId}/missed`, {
        method: "POST",
      });

      if (response.ok) {
        await fetchTasks();
        await fetchSchedule();
        await fetchInsights();
      }
    } catch (e) {
      console.error("Failed rescue adaptive scheduler flow", e);
    } finally {
      setAiPlanningStatus(null);
    }
  };

  // Complete Schedule Block Directly
  const handleCompleteBlock = async (blockId: string, isCompleted: boolean) => {
    try {
      const response = await fetch(`/api/schedule/${blockId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isCompleted: !isCompleted }),
      });

      if (response.ok) {
        fetchSchedule();
        // If complete block and is bound to a task, update subtasks to completed
        const block = schedule.find(b => b.id === blockId);
        if (block?.taskId && !isCompleted) {
          const task = tasks.find(t => t.id === block.taskId);
          if (task) {
            const firstUncompleted = task.subtasks.find(s => !s.isCompleted);
            if (firstUncompleted) {
              handleToggleSubtask(task.id, firstUncompleted.id);
            }
          }
        }
      }
    } catch (e) {
      console.error("Failed updating block state", e);
    }
  };

  // Focus Timer controls
  const handleTriggerFocusSession = async (task: Task) => {
    if (activeTimerSession) {
      // Clear current running processes
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      setActiveTimerSession(null);
      setTimerSecondsLeft(0);
      setTotalSecondsElapsed(0);
    }

    try {
      const response = await fetch("/api/focus/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ taskId: task.id }),
      });

      if (response.ok) {
        const session = await response.json();
        setActiveTimerSession(session);
        // Start a 25-minute pomodoro focused block
        const secondsNeeded = 25 * 60;
        setTimerSecondsLeft(secondsNeeded);
        setTotalSecondsElapsed(0);

        const interval = setInterval(() => {
          setTimerSecondsLeft((prev) => {
            if (prev <= 1) {
              if (timerIntervalRef.current) {
                clearInterval(timerIntervalRef.current);
                timerIntervalRef.current = null;
              }
              handleCompleteTimer(session.id, secondsNeeded);
              return 0;
            }
            return prev - 1;
          });
          setTotalSecondsElapsed((prev) => prev + 1);
        }, 1000);

        timerIntervalRef.current = interval;
      }
    } catch (e) {
      console.error("Failed start deep session", e);
    }
  };

  const handleCompleteTimer = async (sessionId: string, durationOverridden?: number) => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    
    const finalSeconds = durationOverridden || totalSecondsElapsed;

    try {
      const response = await fetch(`/api/focus/${sessionId}/complete`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ durationSeconds: Math.max(10, finalSeconds) }),
      });

      if (response.ok) {
        setActiveTimerSession(null);
        setTimerSecondsLeft(0);
        setTotalSecondsElapsed(0);
        
        // Refresh
        await fetchTasks();
        await fetchSchedule();
        await fetchInsights();
      }
    } catch (e) {
      console.error("Failed completing focus run", e);
    }
  };

  const handleAbandonTimer = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    setActiveTimerSession(null);
    setTimerSecondsLeft(0);
    setTotalSecondsElapsed(0);
  };

  // Compute stats helper
  const latestInsight = insights[0] || {
    productivityScore: 75,
    burnoutScore: 40,
    riskLevel: "low",
    recommendations: [
      "Keep standard consistency routines active.",
      "Track focal sessions to let FlowMind rebuild scheduler timeframes."
    ],
    coachingMessage: "Welcome. Add a Goal below to trigger the Planner & Prioritizer Agents."
  };

  const selectedTask = tasks.find((t) => t.id === selectedTaskId) || tasks[0] || null;

  // Render timer formatted text
  const formatTimerStr = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const activeFocusHourCount = (schedule.filter(b => b.isCompleted).reduce((sum, b) => sum + b.durationMinutes, 0) / 60);

  return (
    <div className="bg-[#050409] w-full min-h-screen flex flex-col font-sans text-slate-100 antialiased overflow-x-hidden">
      
      {/* Interactive Staggered Slide Nav Menu */}
      <StaggeredMenu
        isFixed={true}
        position="right"
        items={[
          { label: 'Brand Home', ariaLabel: 'Go to brand homepage overview', onClick: () => setActiveTab("home") },
          { label: 'Services Offering', ariaLabel: 'Go to services offering', onClick: () => setActiveTab("services") },
          { label: 'Transparent Pricing', ariaLabel: 'Go to transparent pricing', onClick: () => setActiveTab("pricing") },
          { label: 'Case Studies', ariaLabel: 'Go to case studies', onClick: () => setActiveTab("case-studies") },
          { label: 'About Company', ariaLabel: 'Go to about company page', onClick: () => setActiveTab("about") },
          { label: 'Resources & Blog', ariaLabel: 'Go to resources and blog', onClick: () => setActiveTab("resources") },
          { label: 'Contact & Demo', ariaLabel: 'Go to contact and demo page', onClick: () => setActiveTab("contact") },
          { label: 'Planner', ariaLabel: 'Go to task planner', onClick: () => setActiveTab("planner") },
          { label: 'Schedule', ariaLabel: 'Go to adaptive scheduler', onClick: () => setActiveTab("schedule") },
          { label: 'Insights', ariaLabel: 'Go to coaching insights log', onClick: () => setActiveTab("insights") },
          { label: 'AI Features', ariaLabel: 'Go to detailed AI product features', onClick: () => setActiveTab("features") },
          { label: 'Use Cases', ariaLabel: 'Go to AI industry & role use cases', onClick: () => setActiveTab("usecases") }
        ]}
        socialItems={[
          { label: 'Admin Panel', link: '#' },
          { label: 'Documentation', link: '#' }
        ]}
        displaySocials={true}
        displayItemNumbering={true}
        menuButtonColor="#818cf8"
        openMenuButtonColor="#ffffff"
        accentColor="#818cf8"
        colors={['#1e1b4b', '#312e81', '#4338ca']}
      />

      {/* Header */}
      <header className="h-16 border-b border-indigo-950/60 bg-[#0a0914]/80 backdrop-blur-md flex items-center justify-between pl-6 pr-28 shrink-0 z-10 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/10">
            <Brain className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div className="flex items-center gap-1">
            <GradientText
              colors={["#818cf8", "#c084fc", "#818cf8", "#f472b6", "#818cf8"]}
              animationSpeed={4}
              showBorder={false}
              className="text-xl font-bold tracking-tight text-white"
            >
              FlowMind
            </GradientText>
            <span className="text-[10px] ml-2 px-1.5 py-0.5 bg-indigo-950/60 text-indigo-300 rounded font-mono border border-indigo-800/30">v1.2</span>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex items-center gap-8">
          <nav className="flex gap-1 bg-indigo-950/40 p-1 rounded-lg border border-indigo-900/30 overflow-x-auto max-w-[55vw] scrollbar-none">
            <button
              onClick={() => setActiveTab("home")}
              className={`px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-tight transition shrink-0 ${
                activeTab === "home"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/15"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setActiveTab("services")}
              className={`px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-tight transition shrink-0 ${
                activeTab === "services"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/15"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Services
            </button>
            <button
              onClick={() => setActiveTab("pricing")}
              className={`px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-tight transition shrink-0 ${
                activeTab === "pricing"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/15"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Pricing
            </button>
            <button
              onClick={() => setActiveTab("case-studies")}
              className={`px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-tight transition shrink-0 ${
                activeTab === "case-studies"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/15"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Case Studies
            </button>
            <button
              onClick={() => setActiveTab("about")}
              className={`px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-tight transition shrink-0 ${
                activeTab === "about"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/15"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              About
            </button>
            <button
              onClick={() => setActiveTab("resources")}
              className={`px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-tight transition shrink-0 ${
                activeTab === "resources"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/15"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Resources
            </button>
            <button
              onClick={() => setActiveTab("contact")}
              className={`px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-tight transition shrink-0 ${
                activeTab === "contact"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/15"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Contact
            </button>
            <button
              onClick={() => setActiveTab("audit")}
              className={`px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-tight transition shrink-0 flex items-center gap-1.5 ${
                activeTab === "audit"
                  ? "bg-[#6366f1] text-white shadow-md shadow-indigo-500/15"
                  : "text-rose-400 hover:text-rose-300 bg-rose-950/20 border border-rose-900/30"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
              Foresight Audit
            </button>
            <div className="w-px h-4 bg-indigo-900/50 self-center mx-1 shrink-0" />
            <button
              onClick={() => setActiveTab("planner")}
              className={`px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-tight transition shrink-0 ${
                activeTab === "planner"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/15"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Planner
            </button>
            <button
              onClick={() => setActiveTab("schedule")}
              className={`px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-tight transition shrink-0 ${
                activeTab === "schedule"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/15"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Schedule
            </button>
            <button
              onClick={() => setActiveTab("insights")}
              className={`px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-tight transition shrink-0 ${
                activeTab === "insights"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/15"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Insights
            </button>
            <button
              onClick={() => setActiveTab("features")}
              className={`px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-tight transition shrink-0 ${
                activeTab === "features"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/15"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Features
            </button>
            <button
              onClick={() => setActiveTab("usecases")}
              className={`px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-tight transition shrink-0 ${
                activeTab === "usecases"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/15"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Use Cases
            </button>
          </nav>

          <div className="h-6 w-px bg-indigo-950" />

          {/* Exit-Intent simulation button */}
          <button
            onClick={() => setShowExitIntent(true)}
            className="hidden xl:flex items-center gap-1.5 bg-indigo-950 hover:bg-indigo-900 text-indigo-300 hover:text-white text-[11px] font-bold px-3 py-1.5 rounded-lg border border-indigo-900/60 transition active:scale-95 text-center shrink-0"
            title="Test the Exit-Intent Lead Capture Pop-up manually"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Test Exit-Intent Pop-up
          </button>

          <div className="h-6 w-px bg-indigo-950 hidden xl:block" />

          {/* Header CTA button */}
          <button
            onClick={() => setActiveTab("contact")}
            className="hidden xl:flex items-center gap-1.5 bg-gradient-to-tr from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-[11px] font-black px-4 py-1.5 rounded-lg shadow-lg shadow-indigo-500/10 hover:scale-[1.02] transition active:scale-95 text-center shrink-0 uppercase tracking-wider border border-indigo-500/30"
          >
            Book Free Audit
          </button>

          <div className="h-6 w-px bg-indigo-950 hidden xl:block" />

          {/* Gemini AI Connection indicator */}
          <div className="flex items-center gap-2 bg-indigo-950/40 px-3 py-1.5 rounded-full border border-indigo-900/30 shadow-sm">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
              Gemini 2.5 Active
            </span>
          </div>
        </div>
      </header>

      {/* Warning Area for extreme risks */}
      {tasks.some((t) => !t.isCompleted && t.riskScore > 80) && (
        <div className="bg-rose-950/30 border-b border-rose-900/40 text-rose-200 px-6 py-2.5 flex items-center justify-between text-xs transition duration-300">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 animate-bounce" />
            <span>
              <strong>Deadline Rescue Engaged:</strong> Tasks with completion risk &gt; 80% detected. Recovery Agent recalculating free buffers.
            </span>
          </div>
          <button
            onClick={() => {
              const riskTask = tasks.find(t => t.riskScore > 80 && !t.isCompleted);
              if (riskTask) setSelectedTaskId(riskTask.id);
              setActiveTab("planner");
            }}
            className="underline hover:no-underline font-semibold text-rose-300 px-2 py-0.5"
          >
            Review Risky Task
          </button>
        </div>
      )}

      {/* Main Grid Layout */}
      <div className="flex-1 flex max-w-[1600px] mx-auto w-full overflow-hidden">
        
        {/* LEFT SIDEBAR: AI Coach Briefing & Core Metrics */}
        <aside className="w-80 border-r border-indigo-950/60 bg-[#07060f]/60 backdrop-blur-xl p-6 flex flex-col gap-6 shrink-0 hidden lg:flex">
          
          {/* Productivity Dashboard Score */}
          <div className="glass-panel glass-panel-hover p-4 rounded-xl">
            <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.15em] mb-2 block">
              Productivity Score
            </label>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-extrabold text-white tracking-tight">
                {latestInsight.productivityScore}
              </span>
              <span className="text-emerald-400 text-xs font-bold bg-emerald-950/60 px-1.5 py-0.5 rounded-md flex items-center gap-0.5 border border-emerald-800/30">
                <TrendingUp className="w-3 h-3" />
                Active
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Analyzed from completed milestones, target buffers, and focus runs.
            </p>
          </div>

          {/* Coach Briefing Module */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.15em]">
                Coach Briefing
              </label>
              <span className="text-[9px] bg-indigo-950/60 text-indigo-300 px-1.5 py-0.5 rounded font-mono font-bold border border-indigo-850/40">
                REAL-TIME
              </span>
            </div>
            <div className="glass-panel glass-panel-hover p-4 rounded-xl">
              <p className="text-xs text-indigo-200 font-medium leading-relaxed mb-3 italic">
                "{latestInsight.coachingMessage}"
              </p>
              <div className="flex justify-between items-center text-[10px]">
                <span className="font-bold text-indigo-400 tracking-wider">
                  AGENT: COACH
                </span>
                <span className="text-[11px] text-indigo-300 font-bold bg-indigo-950/50 px-2 py-0.5 rounded border border-indigo-800/30">
                  Insights Mode
                </span>
              </div>
            </div>
          </div>

          {/* Burnout Meter */}
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-400 mb-2">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.15em]">
                Burnout Risk Index
              </span>
              <span className={latestInsight.burnoutScore > 60 ? "text-amber-400" : "text-emerald-400"}>
                {latestInsight.burnoutScore}%
              </span>
            </div>
            <div className="w-full h-2 bg-indigo-950/60 rounded-full overflow-hidden border border-indigo-900/30">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  latestInsight.burnoutScore > 70 
                    ? "bg-rose-500 shadow-lg shadow-rose-500/50" 
                    : latestInsight.burnoutScore > 40 
                      ? "bg-amber-500 shadow-lg shadow-amber-500/50" 
                      : "bg-indigo-500 shadow-lg shadow-indigo-500/50"
                }`}
                style={{ width: `${latestInsight.burnoutScore}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">
              Reflects task urgency density and consecutive focus runs without intervals.
            </p>
          </div>

          {/* Adaptive Engine State Flag */}
          <div className="mt-auto">
            <div className="bg-[#100e1f] border border-indigo-900/40 text-white p-4 rounded-xl space-y-3 shadow-lg shadow-slate-900/15">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest">
                  Recovery Agent
                </span>
                <span className={`px-2 py-0.5 text-[9px] rounded font-bold ${
                  latestInsight.riskLevel === "high"
                    ? "bg-rose-600 text-white animate-pulse"
                    : "bg-emerald-600 text-white"
                }`}>
                  {latestInsight.riskLevel === "high" ? "RESCUE ENGAGED" : "MONITORING"}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-300">
                {latestInsight.riskLevel === "high"
                  ? "Adaptive rescheduling active! Recommended focus shifts have been populated to the workspace."
                  : "No critical deadline pressure. Healthy safety margins are currently configured."}
              </p>
            </div>
          </div>
        </aside>

        {/* CENTER INTERACTIVE WORKSPACE */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto flex flex-col gap-6 min-w-0">

          {/* Brand Introduction and Interactive Sandbox */}
          <BrandHero 
            onSimulateGoal={handleSimulateGoal}
            onTriggerRescue={handleTriggerRescueSimulation}
          />

          {/* Loader Overlay for AI Operations */}
          {aiPlanningStatus && (
            <div className="bg-indigo-950/40 border border-indigo-850/50 text-indigo-200 p-4 rounded-xl flex items-center justify-between animate-pulse shadow-sm">
              <div className="flex items-center gap-3">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-indigo-600 border-t-transparent" />
                <span className="text-sm font-semibold">{aiPlanningStatus}</span>
              </div>
              <span className="text-xs bg-indigo-600 text-white font-mono px-2 py-0.5 rounded">
                Gemini Orchestrator
              </span>
            </div>
          )}

          {/* Active Timer Run Banner */}
          {activeTimerSession && (
            <div className="bg-gradient-to-r from-red-500 to-rose-600 text-white p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center animate-ping text-white absolute" />
                <div className="w-10 h-10 bg-white/15 rounded-full flex items-center justify-center text-white z-10">
                  <Clock className="w-5 h-5 animate-spin" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Active Focus Run Engaged</h4>
                  <p className="text-xs text-white/85">
                    Remaining sub-tasks of selected task will progress automatically.
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="text-3xl font-mono font-bold tracking-wider bg-black/25 px-4 py-1 rounded-md">
                  {formatTimerStr(timerSecondsLeft)}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleCompleteTimer(activeTimerSession.id)}
                    className="bg-white text-rose-700 font-bold text-xs px-4 py-2 rounded-lg hover:bg-slate-50 shadow-sm transition active:scale-95"
                  >
                    Done & Check Off
                  </button>
                  <button
                    onClick={handleAbandonTimer}
                    className="bg-rose-700 text-white border border-rose-400/30 text-xs px-3 py-2 rounded-lg hover:bg-rose-800 transition"
                  >
                    Abandon
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 1. PLANNER TAB - BREAK GOALS INTO HIGH ACCURACY STEPS */}
          {activeTab === "planner" && (
            <div className="space-y-6">
              
              {/* Header section with trigger */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">AI Goal Integration</h2>
                  <p className="text-sm text-slate-400">
                    Use full-stack Planner and Prioritizer Agents to break large projects into daily focus blocks.
                  </p>
                </div>
              </div>

              {/* Neural Flow State Aurora Banner Card */}
              <div className="relative w-full h-40 rounded-3xl overflow-hidden bg-slate-950 flex items-center p-8 shadow-lg shadow-indigo-950/10">
                <div className="absolute inset-0 z-0 opacity-70">
                  <Aurora
                    colorStops={["#4f46e5", "#818cf8", "#b497cf"]}
                    blend={0.6}
                    amplitude={1.2}
                    speed={0.4}
                  />
                </div>
                {/* Frosted / ambient dark overlay */}
                <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] z-5" />
                
                <div className="relative z-10 flex flex-col justify-center text-white max-w-2xl">
                  <span className="text-[9px] bg-indigo-500/80 text-white font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-widest w-fit mb-2.5 shadow-sm border border-indigo-400/20 animate-pulse">
                    Neural Flow State Active
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-1">
                    Unlock Peak Mental Efficiency
                  </h3>
                  <p className="text-xs md:text-sm text-slate-200/90 leading-relaxed font-normal">
                    Our Planner Agent decomposes complex goals into optimal 30-minute interval blocks with proactive buffers to prevent cognitive fatigue.
                  </p>
                </div>
                
                <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-3 z-10 bg-white/10 border border-white/10 p-3 rounded-2xl backdrop-blur-md">
                  <div className="flex flex-col text-right text-white">
                    <span className="text-[9px] font-bold text-indigo-200 tracking-widest uppercase">STREAK TARGET</span>
                    <span className="text-lg font-bold">5 Focused Days</span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/30 flex items-center justify-center text-white shrink-0">
                    <Zap className="w-5 h-5 text-indigo-300 animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Grid 2 Columns: Add task vs list active tasks */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                
                {/* Form to submit a brand new Goal */}
                <div className="xl:col-span-4 bg-[#0a0914]/80 border border-indigo-950/40 p-5 rounded-2xl shadow-sm space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-indigo-950/55">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    <h3 className="font-bold text-white text-sm">Delegate Goal to Gemini</h3>
                  </div>

                  {errorText && (
                    <div className="bg-rose-950/40 text-rose-300 text-xs p-2.5 rounded-lg border border-rose-900/30">
                      {errorText}
                    </div>
                  )}

                  <form onSubmit={handleSubmitTask} className="space-y-4">
                    <div>
                      <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">
                        Task / Goal Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., Construct alpha launch slide decks"
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        className="w-full text-xs font-medium bg-[#100e1f] border border-indigo-950 text-white rounded-lg p-2.5 outline-none focus:bg-[#131126] focus:border-indigo-500/80 transition"
                        required
                        disabled={isSubmitting}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">
                          Deadline
                        </label>
                        <input
                          type="date"
                          value={newTaskDueDate}
                          onChange={(e) => setNewTaskDueDate(e.target.value)}
                          className="w-full text-xs font-mono bg-[#100e1f] border border-indigo-950 text-white rounded-lg p-2 outline-none focus:bg-[#131126] focus:border-indigo-500/80 transition"
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">
                          Estimated (Min)
                        </label>
                        <input
                          type="number"
                          min="10"
                          max="1440"
                          value={newTaskMinutes}
                          onChange={(e) => setNewTaskMinutes(parseInt(e.target.value, 10))}
                          className="w-full text-xs bg-[#100e1f] border border-indigo-950 text-white rounded-lg p-2 outline-none focus:bg-[#131126] focus:border-indigo-500/80 transition"
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-2">
                        Goal Domain Category
                      </label>
                      <div className="grid grid-cols-2 gap-1.5">
                        {(["work", "personal", "learning", "health"] as const).map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setNewTaskCategory(cat)}
                            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold capitalize transition border text-center ${
                              newTaskCategory === cat
                                ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-500/15"
                                : "bg-[#100e1f] border-indigo-950 hover:bg-[#131126] text-slate-400"
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting || !newTaskTitle.trim()}
                      className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-xl text-xs font-bold shadow-md shadow-indigo-600/15 transition active:scale-95 disabled:opacity-50"
                    >
                      {isSubmitting ? "Planning with AI..." : "Delegate & Generate Schedule →"}
                    </button>
                  </form>
                  <p className="text-[10px] text-slate-400 text-center leading-relaxed">
                    FlowMind decomposes tasks dynamically into micro milestones to match daily energy levels.
                  </p>
                </div>

                {/* List Tasks and Highlight Selected Task's AI Schedule Blocks */}
                <div className="xl:col-span-8 flex flex-col gap-6">
                  
                  {/* Task grid */}
                  <div className="bg-[#0a0914]/80 border border-indigo-950/40 rounded-2xl p-5 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-white text-sm">Active AI Tracked Tasks</h4>
                      <span className="text-[10px] bg-indigo-950/60 border border-indigo-850/40 text-indigo-300 px-2 py-0.5 rounded font-mono font-bold">
                        {tasks.length} active
                      </span>
                    </div>

                    {tasks.length === 0 ? (
                      <div className="bg-[#100e1f]/40 p-8 rounded-xl text-center border border-dashed border-indigo-950/80">
                        <Calendar className="w-8 h-8 text-indigo-500/50 mx-auto mb-2 animate-bounce" />
                        <p className="text-xs text-indigo-300 font-medium">No tasks logged in database yet.</p>
                        <p className="text-[11px] text-slate-500 mt-1">Submit your first goal in the left planner form.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {tasks.map((task) => {
                          const completedCount = task.subtasks.filter((s) => s.isCompleted).length;
                          const totalCount = task.subtasks.length || 1;
                          const progressPct = Math.round((completedCount / totalCount) * 100);

                          return (
                            <div
                              key={task.id}
                              onClick={() => setSelectedTaskId(task.id)}
                              className={`p-4 rounded-xl border cursor-pointer relative overflow-hidden transition-all duration-300 ${
                                selectedTaskId === task.id
                                  ? "border-indigo-500/80 bg-[#121024]/80 shadow-[0_0_20px_rgba(99,102,241,0.18)]"
                                  : "border-indigo-950/50 bg-[#0a0914]/80 hover:bg-[#100e1f]/80"
                              }`}
                            >
                              {/* Left Colored Ribbon */}
                              <div
                                className={`absolute left-0 top-0 bottom-0 w-1 ${
                                  task.category === "work"
                                    ? "bg-sky-500"
                                    : task.category === "learning"
                                      ? "bg-indigo-400"
                                      : task.category === "health"
                                        ? "bg-emerald-500"
                                        : "bg-amber-500"
                                }`}
                              />

                              <div className="flex justify-between items-start pl-1">
                                <span className={`text-[9px] font-bold uppercase tracking-wider ${
                                  task.category === "work"
                                    ? "text-sky-400"
                                    : task.category === "learning"
                                      ? "text-indigo-300"
                                      : task.category === "health"
                                        ? "text-emerald-400"
                                        : "text-amber-400"
                                }`}>
                                  {task.category}
                                </span>

                                <div className="flex items-center gap-2">
                                  {task.riskScore > 75 && !task.isCompleted && (
                                    <span className="bg-rose-950/60 text-rose-300 text-[10px] font-bold px-1.5 py-0.5 rounded border border-rose-900/40 animate-pulse font-mono">
                                      {task.riskScore}% RISK
                                    </span>
                                  )}
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDeleteTask(task.id);
                                    }}
                                    className="p-1 text-slate-500 hover:text-rose-400 rounded transition"
                                    title="Delete task"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>

                              <h3 className="text-sm font-bold text-white mt-1 line-clamp-1">
                                {task.title}
                              </h3>

                              <div className="flex items-center gap-2 mt-2 text-[11px] text-slate-400 font-mono">
                                <span>Due: {task.dueDate}</span>
                                <span>•</span>
                                <span>Est: {task.estimatedMinutes}m</span>
                              </div>

                              {/* Progress bar info */}
                              <div className="mt-3">
                                <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1">
                                  <span>Milestones: {completedCount}/{totalCount}</span>
                                  <span>{progressPct}%</span>
                                </div>
                                <div className="w-full bg-indigo-950/60 h-1.5 rounded-full overflow-hidden border border-indigo-900/10">
                                  <div
                                    className="bg-indigo-500 h-full rounded-full transition-all duration-300"
                                    style={{ width: `${progressPct}%` }}
                                  />
                                </div>
                              </div>

                              {/* Interactive controls inside card */}
                              <div className="flex justify-between items-center mt-3 pt-3 border-t border-indigo-950/65">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleToggleTask(task.id, task.isCompleted);
                                  }}
                                  className={`flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded border transition ${
                                    task.isCompleted
                                      ? "bg-emerald-950/50 text-emerald-400 border-emerald-900/40"
                                      : "bg-indigo-950 text-indigo-300 border-indigo-850 hover:bg-indigo-900/60"
                                  }`}
                                >
                                  {task.isCompleted ? (
                                    <>
                                      <Check className="w-3 h-3" />
                                      Done
                                    </>
                                  ) : (
                                    "Mark Done"
                                  )}
                                </button>
                                
                                {!task.isCompleted && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleTriggerFocusSession(task);
                                    }}
                                    className="bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-500/10 text-[10px] font-bold px-2.5 py-1 rounded transition flex items-center gap-1"
                                  >
                                    <Play className="w-3 h-3 text-white fill-white" />
                                    Focus
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Active Execution Plan Details of SELECTED TASK (Milestones grid requested in PDF) */}
                  {selectedTask && (
                    <div className="bg-[#0a0914]/80 border border-indigo-950/40 rounded-2xl p-5 shadow-sm space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-bold text-white text-sm">Active Execution Plan</h3>
                          <p className="text-xs text-slate-400">
                            Milestones generated by Planner Agent for: <strong>"{selectedTask.title}"</strong>
                          </p>
                        </div>
                        <div className="px-3 py-1 bg-indigo-950/60 border border-indigo-900/30 text-indigo-300 text-xs font-bold rounded-lg uppercase tracking-wide italic font-mono">
                          Goal Priority: {selectedTask.priorityScore}/100
                        </div>
                      </div>

                      {selectedTask.subtasks.length === 0 ? (
                        <p className="text-xs text-slate-500">No subtask steps generated for this goal. Check database health.</p>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                          {selectedTask.subtasks.map((sub, sIdx) => {
                            const stepTitle = sub.title;
                            return (
                              <div
                                key={sub.id}
                                className={`rounded-xl p-4 relative overflow-hidden transition duration-300 border ${
                                  sub.isCompleted
                                    ? "border-emerald-900/40 bg-emerald-950/20"
                                    : sIdx === 0
                                      ? "border-indigo-500 ring-4 ring-indigo-500/10 bg-indigo-950/20 shadow-md"
                                      : "border-indigo-950/50 bg-[#0c0a1a]/40"
                                }`}
                              >
                                {sub.isCompleted ? (
                                  <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
                                ) : (
                                  <div className={`absolute top-0 left-0 w-1 h-full ${sIdx === 0 ? "bg-indigo-500" : "bg-indigo-950/80"}`} />
                                )}

                                <div className="flex justify-between items-start mb-2">
                                  <span className={`text-[9px] font-bold ${
                                    sub.isCompleted
                                      ? "text-emerald-400"
                                      : sIdx === 0
                                        ? "text-indigo-400"
                                        : "text-slate-400"
                                  }`}>
                                    {sub.isCompleted ? "COMPLETED" : `STEP 0${sIdx + 1}`}
                                  </span>

                                  <input
                                    type="checkbox"
                                    checked={sub.isCompleted}
                                    onChange={() => handleToggleSubtask(selectedTask.id, sub.id)}
                                    className="rounded border-indigo-900 bg-indigo-950/80 text-indigo-600 focus:ring-indigo-500 h-3.5 w-3.5 cursor-pointer"
                                  />
                                </div>

                                <h4 className="text-xs font-bold text-white line-clamp-2 min-h-[32px] mb-1">
                                  {stepTitle}
                                </h4>
                                <p className="text-[10px] text-slate-400 font-mono">
                                  {sub.durationMinutes} min focus session
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                </div>
              </div>
            </div>
          )}

          {/* 2. ADAPTIVE SCHEDULE TAB - REAL TIME ADAPTATION & RESCUE */}
          {activeTab === "schedule" && (
            <div className="space-y-6">
              
              <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4 mb-2">
                <div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">Adaptive Schedule</h2>
                  <p className="text-sm text-slate-400">
                    Your dynamic agenda blocks. Mark blocks done, or mark "Missed" to engage <strong>Deadline Rescue Mode</strong>.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={async () => {
                      setAiPlanningStatus("Resetting demo to core tasks...");
                      try {
                        await fetch("/api/reset", { method: "POST" });
                        await fetchTasks();
                        await fetchSchedule();
                        await fetchInsights();
                      } catch (err) {
                        console.error("Failed to reset demo plan:", err);
                      } finally {
                        setAiPlanningStatus(null);
                      }
                    }}
                    className="border border-indigo-900/60 bg-indigo-950/40 hover:bg-indigo-900/40 text-indigo-300 text-xs font-bold px-3 py-1.5 rounded-lg active:scale-95 transition flex items-center gap-1"
                  >
                    Reset System Plan
                  </button>
                </div>
              </div>

              {/* Dynamic Interactive Work Block Canvas requested in PDF */}
              <div className="bg-[#0a0914]/80 border border-indigo-950/40 rounded-3xl overflow-hidden flex flex-col md:flex-row min-h-[500px] shadow-sm">
                
                {/* Time Rail list */}
                <div className="w-full md:w-24 border-r border-indigo-950/30 flex md:flex-col items-center justify-around md:justify-start gap-4 py-6 text-[10px] font-bold text-indigo-300/80 bg-indigo-950/15">
                  <div className="md:h-16 flex items-center font-mono">08:00 AM</div>
                  <div className="md:h-16 flex items-center font-mono">10:00 AM</div>
                  <div className="md:h-16 flex items-center font-mono">12:00 PM</div>
                  <div className="md:h-16 flex items-center font-mono">02:00 PM</div>
                  <div className="md:h-16 flex items-center font-mono">04:00 PM</div>
                  <div className="md:h-16 flex items-center font-mono">06:00 PM</div>
                </div>

                {/* Blocks Area */}
                <div className="flex-1 p-6 relative bg-indigo-950/5 space-y-4">
                  
                  {/* Internal Scheduler Active indicator badge */}
                  <div className="border-b border-dashed border-indigo-950/65 pb-3 mb-4 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest bg-indigo-950/60 border border-indigo-850/45 px-2 py-1 rounded">
                      Adaptive Scheduler Active
                    </span>
                    <span className="text-xs text-slate-400 font-bold font-mono">
                      Date context: {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
                    </span>
                  </div>

                  {schedule.length === 0 ? (
                    <div className="py-12 text-center text-slate-500">
                      <p className="text-xs">No active scheduler blocks computed for today.</p>
                      <p className="text-[11px] mt-1">AI engine automatically drafts blocks when you submit a goal on the Planner.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {schedule.map((block) => {
                        const relatedTask = tasks.find((t) => t.id === block.taskId);
                        const isRescueBlock = block.isRecovery;

                        return (
                          <div
                            key={block.id}
                            className={`p-4 rounded-xl border-l-4 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all duration-300 ${
                              block.isCompleted
                                ? "bg-indigo-950/20 border-indigo-950 text-slate-400 opacity-50"
                                : isRescueBlock
                                  ? "bg-rose-950/20 border-rose-500 shadow-md shadow-rose-900/10"
                                  : "bg-[#0e0c1f]/85 border-indigo-500 hover:bg-[#121029]/80"
                            }`}
                          >
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-[10px] font-mono font-bold text-indigo-300">
                                  {block.startTime} ({block.durationMinutes} min)
                                </span>
                                
                                {isRescueBlock && (
                                  <span className="text-[8px] bg-rose-950/60 text-rose-400 font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider animate-pulse border border-rose-900/40 font-mono">
                                    Adaptive Rescue Slot
                                  </span>
                                )}

                                {block.isCompleted ? (
                                  <span className="text-[9px] text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded font-bold border border-emerald-900/40">
                                    LOCKED & COMPLETED
                                  </span>
                                ) : (
                                  <span className="text-[9px] text-indigo-300 bg-indigo-950/60 px-1.5 py-0.5 rounded font-mono font-bold border border-indigo-900/25">
                                    AI OPTIMIZED
                                  </span>
                                )}
                              </div>

                              <p className={`text-xs font-bold leading-relaxed ${block.isCompleted ? "line-through text-slate-500 font-normal" : "text-white"}`}>
                                {block.title}
                              </p>

                              {relatedTask && (
                                <p className="text-[10px] text-slate-400 mt-0.5 font-medium">
                                  Linked Goal: "{relatedTask.title}"
                                </p>
                              )}
                            </div>

                            {/* Actions client controls */}
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleCompleteBlock(block.id, block.isCompleted)}
                                className={`text-[10px] font-bold px-3 py-1.5 rounded-lg transition active:scale-95 flex items-center gap-1 border ${
                                  block.isCompleted
                                    ? "bg-[#100e1f] border-indigo-950 text-indigo-300"
                                    : "bg-emerald-600 text-white hover:bg-emerald-500 shadow-md shadow-emerald-600/10 border-transparent"
                                }`}
                              >
                                <Check className="w-3.5 h-3.5" />
                                {block.isCompleted ? "Uncomplete" : "Mark Complete"}
                              </button>

                              {!block.isCompleted && !isRescueBlock && (
                                <button
                                  onClick={() => handleMissedBlock(block.id)}
                                  className="border border-rose-900/40 text-rose-300 bg-rose-950/40 hover:bg-rose-900/30 text-[10px] font-bold px-3 py-1.5 rounded-lg active:scale-95 transition"
                                  title="Skip block and engage AI rescue replanner"
                                >
                                  Skip / Missed Block
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Aesthetic visual marker for schedule */}
                  <div className="pt-6 border-t border-indigo-950/65 flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                      Continuous adaptation powered by Gemini Models
                    </span>
                    <span>{schedule.filter(b => b.isCompleted).length} of {schedule.length} sessions locked</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 0. BRAND HOME / OVERVIEW TAB */}
          {activeTab === "home" && (
            <AIHome 
              onNavigate={(tab) => setActiveTab(tab)} 
              onSimulateGoal={handleSimulateGoal} 
            />
          )}

          {/* 4. AI PRODUCT FEATURES TAB */}
          {activeTab === "features" && (
            <AIFeaturesBreakdown />
          )}

          {/* 5. USE CASES TAB */}
          {activeTab === "usecases" && (
            <AIUseCases onSeedGoal={handleSimulateGoal} onTabChange={(tab) => setActiveTab(tab)} />
          )}

          {/* 3. INSIGHTS TAB - DAILY WORK METRICS LOG */}
          {activeTab === "insights" && (
            <div className="space-y-6">
              
              <div className="flex justify-between items-center mb-2">
                <div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">AI Insights Log</h2>
                  <p className="text-sm text-slate-400">
                    Historical record generated daily by Coach and Recovery Agents based on consistency.
                  </p>
                </div>
                <button
                  onClick={async () => {
                    setAiPlanningStatus("Regenerating Coach Report...");
                    try {
                      await fetch("/api/coach/report");
                      await fetchInsights();
                    } catch (err) {
                      console.error("Failed to recalculate report:", err);
                    } finally {
                      setAiPlanningStatus(null);
                    }
                  }}
                  className="bg-indigo-600 text-white hover:bg-indigo-500 text-xs font-bold px-4 py-2 rounded-xl shadow-md shadow-indigo-600/15 active:scale-95 transition"
                >
                  Recalculate Brief Reporting
                </button>
              </div>

              {insights.length === 0 ? (
                <div className="bg-[#100e1f]/40 p-8 rounded-2xl text-center border border-indigo-950/50">
                  <p className="text-xs text-slate-400">No insight records recorded yet. Start logging focus minutes or complete milestones.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {insights.map((ins, idx) => (
                    <div 
                      key={ins.id || idx} 
                      className={`p-6 rounded-2xl transition duration-300 relative border ${
                        idx === 0 
                          ? "bg-[#110f26]/80 border-indigo-500 ring-4 ring-indigo-500/10 shadow-[0_0_20px_rgba(99,102,241,0.12)]" 
                          : "bg-[#0a0914]/80 border-indigo-950/40"
                      }`}
                    >
                      {idx === 0 && (
                        <span className="absolute top-4 right-4 bg-indigo-600 text-white text-[9px] font-bold px-2 py-0.5 rounded font-mono">
                          LATEST BRIEF
                        </span>
                      )}

                      <div className="flex items-center gap-2 mb-3">
                        <Calendar className="w-4 h-4 text-indigo-400" />
                        <span className="text-xs font-bold font-mono text-indigo-300">{ins.date}</span>
                      </div>

                      <div className="grid grid-cols-3 gap-3 mb-4">
                        <div className="bg-[#100e1f] p-2.5 rounded-lg text-center border border-indigo-950/20">
                          <p className="text-[9px] text-slate-500 tracking-wide font-extrabold uppercase mb-0.5">Focus</p>
                          <p className="text-lg font-bold text-white">{ins.productivityScore}/100</p>
                        </div>
                        <div className="bg-[#100e1f] p-2.5 rounded-lg text-center border border-indigo-950/20">
                          <p className="text-[9px] text-slate-500 tracking-wide font-extrabold uppercase mb-0.5">Burnout</p>
                          <p className="text-lg font-bold text-white">{ins.burnoutScore}/100</p>
                        </div>
                        <div className="bg-[#100e1f] p-2.5 rounded-lg text-center border border-indigo-950/20">
                          <p className="text-[9px] text-slate-500 tracking-wide font-extrabold uppercase mb-0.5">Risk</p>
                          <p className={`text-xs font-bold mt-1 uppercase ${
                            ins.riskLevel === "high" 
                              ? "text-rose-400" 
                              : ins.riskLevel === "medium" 
                                ? "text-amber-400" 
                                : "text-emerald-400"
                          }`}>{ins.riskLevel}</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <p className="text-[10px] font-extrabold text-indigo-400 uppercase tracking-widest mb-1.5">Coaching Advice</p>
                          <p className="text-xs text-slate-300 italic border-l-2 border-indigo-500/80 pl-2.5 py-0.5">
                            "{ins.coachingMessage}"
                          </p>
                        </div>

                        <div>
                          <p className="text-[10px] font-extrabold text-indigo-400 uppercase tracking-widest mb-1.5">Actionable Behavioral insights</p>
                          <ul className="space-y-1.5 text-xs text-slate-300 font-normal">
                            {ins.recommendations.map((rec, rIdx) => (
                              <li key={rIdx} className="flex items-start gap-1.5">
                                <span className="text-indigo-400 text-xs mt-0.5">•</span>
                                <span>{rec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

          {/* 6. SOLUTIONS, SERVICES & PRICING TABS */}
          {activeTab === "solutions" && (
            <AISolutions 
              onNavigate={(tab) => setActiveTab(tab)} 
              onBookDemo={() => setActiveTab("contact")} 
            />
          )}

          {activeTab === "services" && (
            <AISolutions 
              defaultSection="services"
              onNavigate={(tab) => setActiveTab(tab)} 
              onBookDemo={() => setActiveTab("contact")} 
            />
          )}

          {activeTab === "pricing" && (
            <AISolutions 
              defaultSection="pricing"
              onNavigate={(tab) => setActiveTab(tab)} 
              onBookDemo={() => setActiveTab("contact")} 
            />
          )}

          {/* 7. CASE STUDIES & TESTIMONIALS TAB */}
          {activeTab === "case-studies" && (
            <AICaseStudies onNavigate={(tab) => setActiveTab(tab)} />
          )}

          {/* 8. ABOUT COMPANY & ICP TAB */}
          {activeTab === "about" && (
            <AIAbout onNavigate={(tab) => setActiveTab(tab)} />
          )}

          {/* 9. BLOG & RESOURCES HUB WITH TELEMETRY SIMULATOR TAB */}
          {activeTab === "resources" && (
            <AIResources />
          )}

          {/* 10. BOOK DEMO & LEAD CAPTURE CONTACT TAB */}
          {activeTab === "contact" && (
            <AIContact />
          )}

          {/* 11. FORESIGHT COMPLIANCE & B2B SEO AUDITOR TAB */}
          {activeTab === "audit" && (
            <AIForesightAudit />
          )}

          {/* SHARED B2B FOOTER WITH KEY NAVIGATION LINKS & CTAs */}
          <footer className="border-t border-indigo-950/60 bg-[#07060f]/80 py-12 px-6 md:px-8 mt-12 shrink-0 rounded-2xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-5 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-md flex items-center justify-center">
                    <Brain className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-sm font-bold tracking-tight text-white">FlowMind AI</span>
                </div>
                <p className="text-xs text-slate-400 font-light max-w-sm leading-relaxed">
                  Neuro-Adaptive Planning & Prefrontal Stamina Protection Suite. Insulating creative and analytical professionals from cognitive exhaustion.
                </p>
                <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
                  <span>v1.2</span>
                  <span>•</span>
                  <span className="text-emerald-500/80 font-bold uppercase bg-emerald-500/10 px-1.5 py-0.2 rounded border border-emerald-500/20 text-[9px]">
                    Foresight Certified
                  </span>
                </div>
              </div>

              <div className="md:col-span-3 space-y-3">
                <h4 className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">Platform Modules</h4>
                <ul className="space-y-2 text-xs">
                  <li>
                    <button onClick={() => setActiveTab("planner")} className="text-slate-400 hover:text-white font-light transition">
                      Goal Planner Agent
                    </button>
                  </li>
                  <li>
                    <button onClick={() => setActiveTab("schedule")} className="text-slate-400 hover:text-white font-light transition">
                      Adaptive Focus Scheduler
                    </button>
                  </li>
                  <li>
                    <button onClick={() => setActiveTab("insights")} className="text-slate-400 hover:text-white font-light transition">
                      Cognitive Insights Log
                    </button>
                  </li>
                  <li>
                    <button onClick={() => setActiveTab("features")} className="text-slate-400 hover:text-white font-light transition">
                      Detailed AI Features
                    </button>
                  </li>
                  <li>
                    <button onClick={() => setActiveTab("usecases")} className="text-slate-400 hover:text-white font-light transition">
                      Role Use Cases
                    </button>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-4 space-y-3">
                <h4 className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">Core Directory Links</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <ul className="space-y-2">
                    <li>
                      <button onClick={() => setActiveTab("about")} className="text-slate-400 hover:text-white font-light transition">
                        About Company
                      </button>
                    </li>
                    <li>
                      <button onClick={() => setActiveTab("services")} className="text-slate-400 hover:text-white font-light transition">
                        Services Offering
                      </button>
                    </li>
                    <li>
                      <button onClick={() => setActiveTab("pricing")} className="text-slate-400 hover:text-white font-light transition">
                        Transparent Pricing
                      </button>
                    </li>
                  </ul>
                  <ul className="space-y-2">
                    <li>
                      <button onClick={() => setActiveTab("case-studies")} className="text-slate-400 hover:text-white font-light transition">
                        Case Studies
                      </button>
                    </li>
                    <li>
                      <button onClick={() => setActiveTab("resources")} className="text-slate-400 hover:text-white font-light transition">
                        Resources & Blog
                      </button>
                    </li>
                    <li>
                      <button onClick={() => setActiveTab("contact")} className="text-slate-400 hover:text-white font-light transition">
                        Contact & Support
                      </button>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-indigo-950/60">
                  <span className="text-[10px] font-mono text-indigo-300 block mb-1">STAMINA CAMPAIGN</span>
                  <button 
                    onClick={() => setActiveTab("contact")} 
                    className="text-xs font-bold text-white hover:text-indigo-300 flex items-center gap-1 group transition"
                  >
                    Book free 15-min cognitive audit <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-indigo-950/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] text-slate-500">
              <p>© 2026 FlowMind AI Corporation. All stamina boundaries protected.</p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-slate-300 transition">Privacy Sandbox Guidelines</a>
                <a href="#" className="hover:text-slate-300 transition">Terms & SLA Commitments</a>
              </div>
            </div>
          </footer>

        </main>

        {/* RIGHT SIDEBAR: REAL TIME METRICS & RECOVERY AGENT DECO */}
        <aside className="w-72 border-l border-indigo-950/40 bg-[#06040d]/40 backdrop-blur-xl p-6 flex flex-col gap-6 shrink-0 hidden xl:flex">
          
          {/* Active Goal Stats Monitor */}
          <div>
            <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-4 font-mono">
              Engine Metrics
            </label>
            
            <div className="space-y-4">
              <div className="bg-[#0a0914]/80 p-4 rounded-xl shadow-xs border border-indigo-950/40">
                <div className="flex justify-between items-center mb-1.5 font-mono">
                  <span className="text-[10px] font-bold text-[#b497cf] tracking-wide">
                    PRIORITY INDEX
                  </span>
                  <span className="text-xs font-bold text-indigo-300">
                    {selectedTask ? selectedTask.priorityScore : 60}/100
                  </span>
                </div>
                <div className="w-full h-1.5 bg-indigo-950/60 rounded-full overflow-hidden border border-indigo-900/10">
                  <div 
                    className="bg-indigo-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${selectedTask ? selectedTask.priorityScore : 60}%` }}
                  />
                </div>
              </div>

              <div className="bg-[#0a0914]/80 p-4 rounded-xl shadow-xs border border-indigo-950/40">
                <div className="flex justify-between items-center mb-1.5 font-mono">
                  <span className="text-[10px] font-bold text-[#b497cf] tracking-wide">
                    RISK FACTOR
                  </span>
                  <span className="text-xs font-bold text-rose-400">
                    {selectedTask ? selectedTask.riskScore : 20}/100
                  </span>
                </div>
                <div className="w-full h-1.5 bg-indigo-950/60 rounded-full overflow-hidden border border-indigo-900/10">
                  <div 
                    className="bg-rose-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${selectedTask ? selectedTask.riskScore : 20}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* FlowMind Companion Verification Badge */}
          <div>
            <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-3 font-mono">
              FlowMind Identity Badge
            </label>
            <ReflectiveCard
              blurStrength={6}
              glassDistortion={15}
              metalness={0.8}
              roughness={0.4}
              displacementStrength={20}
              noiseScale={1.2}
              specularConstant={1.8}
              grayscale={0}
              color="#ffffff"
              overlayColor="rgba(79, 70, 229, 0.25)"
              name="SENJU PARTNER"
              role="CHIEF MIND OFFICER"
              idNumber="FM-9402-2026"
              style={{ width: '100%', height: '260px' }}
            />
          </div>

          {/* Glowing Rescue mode standby box */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-950/80 to-[#100e1f]/85 border border-indigo-900/40 text-white shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 opacity-15">
              <Zap className="w-16 h-16 text-white" />
            </div>

            <div className="flex items-center gap-2 mb-3 z-10 relative">
              <div className="w-5 h-5 bg-indigo-500/20 rounded-md flex items-center justify-center border border-indigo-500/10">
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-ping" />
              </div>
              <span className="text-[10px] font-bold tracking-widest text-indigo-300 font-mono">RESCUE MODE STATUS</span>
            </div>

            <p className="text-xs leading-relaxed opacity-90 z-10 relative text-slate-300 font-mono font-medium">
              {latestInsight.riskLevel === "high"
                ? "Active Recovery triggered. System converted skipped slots into afternoon rescue blocks automatically."
                : "Standby tracking active. All tasks currently conform to scheduled windows within acceptable buffer limits."}
            </p>

            <div className="mt-4 pt-3 border-t border-indigo-950/60 z-10 relative font-mono">
              <p className="text-[8px] uppercase tracking-widest opacity-60 text-indigo-300 font-mono">REASONING LOG</p>
              <p className="text-[10px] mt-1 italic font-light text-indigo-200 font-mono">
                {latestInsight.riskLevel === "high" ? "Buffers compressed." : "Optimal pacing configured."}
              </p>
            </div>
          </div>

          {/* System stats rail footer */}
          <div className="mt-auto border-t border-indigo-950/55 pt-6">
            <label className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest block mb-3 text-center underline decoration-indigo-500/40 underline-offset-4 font-mono">
              FlowMind System Vitality
            </label>
            <div className="grid grid-cols-2 gap-3 bg-[#090812]/90 p-2.5 rounded-xl border border-indigo-950/45">
              <div className="text-center">
                <p className="text-base font-light text-indigo-300 font-mono">0.32s</p>
                <p className="text-[8px] text-slate-500 font-bold uppercase tracking-wider font-mono">LATENCY</p>
              </div>
              <div className="text-center border-l border-indigo-950/40">
                <p className="text-base font-bold text-emerald-400 font-mono">99.4%</p>
                <p className="text-[8px] text-slate-500 font-bold uppercase tracking-wider font-mono">ACCURACY</p>
              </div>
            </div>
          </div>

        </aside>

      </div>

      {/* GLOBAL EXIT-INTENT LEAD CONVERSION MODAL */}
      {showExitIntent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-gradient-to-br from-[#0c0a25] to-[#04030a] border border-indigo-900/85 rounded-3xl p-6 md:p-8 max-w-lg w-full relative overflow-hidden shadow-2xl space-y-6">
            
            {/* Ambient glows */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-600/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl pointer-events-none" />

            {/* Close button */}
            <button
              onClick={() => {
                setShowExitIntent(false);
                sessionStorage.setItem("exit_intent_dismissed", "true");
              }}
              className="absolute top-4 right-4 p-2 bg-indigo-950/40 hover:bg-indigo-900/40 rounded-full text-indigo-300 hover:text-white transition"
              title="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Badge */}
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              Prefrontal Stamina Protection Initiative
            </div>

            <div className="space-y-2">
              <h3 className="text-xl md:text-2xl font-black text-white tracking-tight leading-tight">
                Wait! Protect your attention span before you go...
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Download <strong className="text-indigo-300 font-medium">"The Prefrontal Stamina Playbook"</strong>—our free, 42-page handbook with concrete deconstruction strategies and custom fatigue-preventative templates.
              </p>
            </div>

            {exitSuccess ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-5 rounded-2xl text-center space-y-3 animate-fadeIn">
                <Check className="w-10 h-10 text-emerald-400 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Download Commencing!</h4>
                  <p className="text-xs text-slate-300 font-light">
                    We've dispatched the 42-page PDF file to <strong className="text-indigo-200">{exitEmail}</strong>. Happy focus training!
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowExitIntent(false);
                    setExitSuccess(false);
                    setExitEmail("");
                  }}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2 px-5 rounded-xl transition"
                >
                  Return to FlowMind
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <form onSubmit={handleExitIntentDownload} className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-wider block">Your Business Email</label>
                    <input
                      type="email"
                      required
                      value={exitEmail}
                      onChange={(e) => setExitEmail(e.target.value)}
                      placeholder="e.g. you@domain.com"
                      className="w-full bg-[#05040a] border border-indigo-950 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500 placeholder-slate-600 font-light font-mono"
                    />
                  </div>

                  {exitLoading ? (
                    <div className="space-y-2 pt-1 animate-fadeIn">
                      <div className="flex justify-between text-[10px] font-bold text-indigo-300 font-mono">
                        <span>Generating custom stamina footprint PDF...</span>
                        <span>{exitProgress}%</span>
                      </div>
                      <div className="w-full bg-indigo-950/60 h-2 rounded-full overflow-hidden border border-indigo-900/10">
                        <div 
                          className="bg-indigo-500 h-full rounded-full transition-all duration-150"
                          style={{ width: `${exitProgress}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-tr from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-xs py-3.5 rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 active:scale-95"
                    >
                      <FileText className="w-4 h-4" />
                      Get Free Playbook (Instant Download)
                    </button>
                  )}
                </form>

                <div className="relative flex py-1.5 items-center">
                  <div className="flex-grow border-t border-indigo-950"></div>
                  <span className="flex-shrink mx-4 text-[9px] font-mono text-slate-500 uppercase tracking-widest">or choose secondary path</span>
                  <div className="flex-grow border-t border-indigo-950"></div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      setShowExitIntent(false);
                      setActiveTab("contact");
                    }}
                    className="bg-[#0c0a25] hover:bg-indigo-950/80 border border-indigo-900/65 text-indigo-300 font-bold text-xs py-3 rounded-xl transition flex items-center justify-center gap-1.5 hover:scale-[1.02]"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Book Live Demo
                  </button>
                  
                  <button
                    onClick={() => {
                      setShowExitIntent(false);
                      sessionStorage.setItem("exit_intent_dismissed", "true");
                    }}
                    className="bg-transparent hover:bg-indigo-950/20 border border-transparent hover:border-indigo-950 text-slate-400 font-bold text-xs py-3 rounded-xl transition hover:scale-[1.02]"
                  >
                    No thanks, let me leave
                  </button>
                </div>
              </div>
            )}

            <div className="p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl text-[10px] text-slate-400 leading-normal font-light">
              <strong>Why this playbook?</strong> FlowMind's prefrontal playbook lists the top 5 mistakes teams make when designing sprint backlogs that lead to milestone exhaustion.
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
