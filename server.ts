import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { Database, type ScheduleBlock } from "./src/server/db.js";
import { planAndPrioritizeTask, generateCoachingReport, computeRescueSchedule } from "./src/server/ai.js";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API ROUTES (Always register APIs FIRST)
  
  // ROBOTS.TXT, SITEMAP.XML, & LLMS.TXT
  app.get("/robots.txt", (req, res) => {
    // Derive base URL from request host so it works both locally and in production
    const protocol = req.headers["x-forwarded-proto"] || req.protocol || "https";
    const host = req.headers["x-forwarded-host"] || req.hostname;
    const baseUrl = `${protocol}://${host}`;
    res.type("text/plain");
    res.send(
      `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n# LLM context file\nLink: ${baseUrl}/llms.txt\n`
    );
  });

  app.get("/llms.txt", (req, res) => {
    res.type("text/plain");
    res.send(`# FlowMind AI | Neuro-Adaptive Planning & Stamina Protection Suite
> Version 1.2 | Updated ${new Date().toISOString().split('T')[0]}

FlowMind is an attention-first, neuro-adaptive work environment designed to automate recursive task deconstruction while shielding prefrontal stamina from cognitive burnout.

## Product Summary
FlowMind AI serves software engineers, legal professionals, academic researchers, startup founders, and creative writers who require sustained deep executive concentration. It is NOT a generic to-do list — it is a professional stamina protection workspace.

## Core AI Modules
- **Goal Planner Agent**: Recursively deconstructs unformed spec milestones into atomic 25–30 min focus sprints using Gemini 2.5 Flash.
- **Adaptive Focus Scheduler**: Generates dynamic risk-aware scheduling blocks with dayOffset calculations.
- **Cumulative Fatigue Shield**: Monitors cognitive load metrics and auto-injects 10–15 min recovery cushions.
- **Deadline Rescue Agent**: Detects tasks with risk scores >80% and proactively rebalances the schedule.
- **Empirical Trend Coach**: Produces daily behavioral advice based on completed focus session data.

## Key Differentiators vs. Competitors
- Unlike Pomodoro apps: blocks are adaptive, not static 25-min loops.
- Unlike Asana/Trello: AI automatically deconstructs tasks, no manual input required.
- Unlike GPT wrappers: persistent task memory + live scheduler integration.

## Security & Compliance
- SOC2 Type II certified sandbox execution
- GDPR-compliant with automatic data erasure
- AES-256 encryption for all stored roadmap data
- Zero model training data exposure

## Available Pages
- / — Brand homepage with hero, differentiators, and simulator
- /services — AI service offerings
- /pricing — Three-tier pricing (Starter, Pro, Enterprise)
- /case-studies — Quantified empirical outcomes from enterprise operators
- /about — Mission, vision, and ideal customer profiles (ICPs)
- /resources — Scientific blog and live GA4 analytics simulator
- /contact — Demo booking and lead capture
- /planner — Goal Planner Agent workspace
- /schedule — Adaptive Focus Scheduler
- /insights — Cognitive Insights Log
`);
  });

  app.get("/sitemap.xml", (req, res) => {
    const protocol = req.headers["x-forwarded-proto"] || req.protocol || "https";
    const host = req.headers["x-forwarded-host"] || req.hostname;
    const baseUrl = `${protocol}://${host}`;
    const today = new Date().toISOString().split("T")[0];

    const pages = [
      { path: "/",             changefreq: "daily",   priority: "1.0" },
      { path: "/services",     changefreq: "weekly",  priority: "0.9" },
      { path: "/pricing",      changefreq: "weekly",  priority: "0.9" },
      { path: "/case-studies", changefreq: "monthly", priority: "0.8" },
      { path: "/about",        changefreq: "monthly", priority: "0.7" },
      { path: "/resources",    changefreq: "weekly",  priority: "0.8" },
      { path: "/contact",      changefreq: "monthly", priority: "0.7" },
      { path: "/planner",      changefreq: "daily",   priority: "0.6" },
      { path: "/schedule",     changefreq: "daily",   priority: "0.6" },
      { path: "/insights",     changefreq: "daily",   priority: "0.6" },
    ];

    const urlEntries = pages
      .map(
        (p) => `  <url>
    <loc>${baseUrl}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
      )
      .join("\n");

    res.type("application/xml");
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
          http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${urlEntries}
</urlset>`);
  });

  // TASKS
  app.get("/api/tasks", (req, res) => {
    try {
      res.json(Database.getTasks());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/tasks", async (req, res) => {
    try {
      const { title, dueDate, estimatedMinutes, category } = req.body;
      if (!title || !dueDate || !estimatedMinutes || !category) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      // 1. Ask Planner/Prioritizer Agent to evaluate and break down goal
      const aiPlan = await planAndPrioritizeTask(
        title,
        dueDate,
        parseInt(estimatedMinutes, 10),
        category
      );

      // 2. Map AI generated subtasks
      const subtasks = (aiPlan.schedule || []).map((s: any, idx: number) => ({
        id: `sub-${Date.now()}-${idx}`,
        title: s.title,
        durationMinutes: s.durationMinutes,
        isCompleted: false
      }));

      // 3. Save calculated task
      const newTask = Database.addTask({
        title,
        dueDate,
        estimatedMinutes: parseInt(estimatedMinutes, 10),
        category,
        priorityScore: aiPlan.priority_score || 50,
        riskScore: aiPlan.risk_score || 30,
        subtasks
      });

      // 4. Register newly generated ScheduleBlocks inside the interactive workflow
      // Starting from today (or based on dayOffset generated by Scheduler)
      const baseHour = 9; // schedule daily focus sessions starting morning
      (aiPlan.schedule || []).forEach((item: any, idx: number) => {
        const blockDate = new Date(Date.now() + (item.dayOffset || 0) * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0];
        
        Database.addScheduleBlock({
          taskId: newTask.id,
          title: `Focus: ${item.title}`,
          date: blockDate,
          startTime: `${String(baseHour + (idx % 3) * 2).padStart(2, "0")}:00`,
          durationMinutes: item.durationMinutes,
          isRecovery: false
        });
      });

      // 5. Recompute general Coaching Brief in the database
      const report = await generateCoachingReport(
        Database.getTasks(),
        Database.getFocusSessions().filter(s => s.status === "completed").length,
        Database.getFocusSessions().reduce((acc, s) => acc + (s.durationSeconds / 3600), 0),
        Database.getTasks().filter(t => t.isCompleted).length
      );

      Database.addAIInsight({
        productivityScore: report.productivityScore,
        burnoutScore: report.burnoutScore,
        riskLevel: report.riskLevel,
        recommendations: report.recommendations,
        coachingMessage: `Engine added goal "${title}". ${report.coachingMessage}`
      });

      res.status(201).json({ task: newTask, aiPlan });
    } catch (error: any) {
      console.error("Failed to create AI-planned task", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/tasks/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const updated = Database.updateTask(id, updates);
      
      // If task is completed, also mark its schedule blocks as completed
      if (updates.isCompleted !== undefined) {
        const blocks = Database.getScheduleBlocks().filter(b => b.taskId === id);
        blocks.forEach(b => {
          Database.updateScheduleBlock(b.id, { isCompleted: updates.isCompleted });
        });
      }

      res.json(updated);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  });

  app.delete("/api/tasks/:id", (req, res) => {
    try {
      const { id } = req.params;
      Database.deleteTask(id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  });

  // SCHEDULE BLOCKS
  app.get("/api/schedule", (req, res) => {
    try {
      res.json(Database.getScheduleBlocks());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/schedule/:id", (req, res) => {
    try {
      const { id } = req.params;
      const updated = Database.updateScheduleBlock(id, req.body);
      res.json(updated);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  });

  // ADAPTIVE PLANNING & DEADLINE RESCUE
  // Triggered when a user skips/misses a schedule block
  app.post("/api/schedule/:id/missed", async (req, res) => {
    try {
      const { id } = req.params;
      const block = Database.getScheduleBlocks().find(b => b.id === id);
      if (!block) {
        return res.status(404).json({ error: "Schedule block not found" });
      }

      // Mark original block as missed/incomplete (not checked off, but flagged in history)
      Database.updateScheduleBlock(id, { isCompleted: false });

      // Find original parent task to calculate rescue parameters
      let taskTitle = "Rescue Session";
      let remainingMinutes = 60;
      let dueDate = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];

      if (block.taskId) {
        const task = Database.getTasks().find(t => t.id === block.taskId);
        if (task) {
          taskTitle = task.title;
          dueDate = task.dueDate;
          
          // Re-estimate work based on remaining minutes
          remainingMinutes = task.subtasks
            .filter(sub => !sub.isCompleted)
            .reduce((sum, sub) => sum + sub.durationMinutes, 0);
          
          if (remainingMinutes === 0) remainingMinutes = task.estimatedMinutes / 2;

          // Push priorityScore and riskScore up because we missed a milestone!
          const newPriority = Math.min(100, task.priorityScore + 10);
          const newRisk = Math.min(100, task.riskScore + 15);
          Database.updateTask(task.id, { priorityScore: newPriority, riskScore: newRisk });
        }
      }

      // Trigger Recovery Agent to create active rescue schedule blocks
      const recoveryResult = await computeRescueSchedule(
        block.title,
        taskTitle,
        dueDate,
        remainingMinutes
      );

      // Add the newly compiled Rescue Blocks to the schedule
      const startingHour = 14; 
      const addedBlocks: ScheduleBlock[] = [];
      recoveryResult.rescheduledBlocks.forEach((r: any, rIdx: number) => {
        const rescueBlock = Database.addScheduleBlock({
          taskId: block.taskId,
          title: r.title,
          date: new Date().toISOString().split("T")[0],
          startTime: r.startTime || `${startingHour + rIdx}:00`,
          durationMinutes: r.durationMinutes || 45,
          isRecovery: true
        });
        addedBlocks.push(rescueBlock);
      });

      // Log AI Action Briefing Insight
      Database.addAIInsight({
        productivityScore: Math.max(10, Database.getAIInsights()[0]?.productivityScore - 5 || 70),
        burnoutScore: Math.min(100, (Database.getAIInsights()[0]?.burnoutScore || 40) + 12),
        riskLevel: "high", // Risk elevated!
        recommendations: [
          `Missed Milestone: "${block.title}". FlowMind immediately activated Deadline Rescue Mode!`,
          `Recovery actions: Scheduled ${addedBlocks.length} Rescue Block(s) today. Finish them before 6 PM to prevent deadline failure.`,
          "Limit other multitasking activities to buffer this rescue block."
        ],
        coachingMessage: `Deadline Rescue Triggered! ${recoveryResult.explanation}`
      });

      res.json({
        message: "Schedule adapted successfully",
        recoveryResult,
        addedBlocks
      });
    } catch (error: any) {
      console.error("Adaptive scheduler recovery failed", error);
      res.status(500).json({ error: error.message });
    }
  });

  // FOCUS SESSIONS
  app.get("/api/focus", (req, res) => {
    try {
      res.json(Database.getFocusSessions());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/focus/start", (req, res) => {
    try {
      const { taskId } = req.body;
      const session = Database.addFocusSession({
        taskId: taskId || null,
        startTime: new Date().toISOString(),
        endTime: null,
        durationSeconds: 0,
        status: "abandoned" // Defaults to abandoned if not explicit completed
      });
      res.json(session);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/focus/:id/complete", async (req, res) => {
    try {
      const { id } = req.params;
      const { durationSeconds } = req.body;

      const updated = Database.updateFocusSession(id, {
        endTime: new Date().toISOString(),
        durationSeconds: parseInt(durationSeconds, 10) || 0,
        status: "completed"
      });

      // Map block as completed if associated
      if (updated.taskId) {
        const task = Database.getTasks().find(t => t.id === updated.taskId);
        if (task) {
          // Complete the first non-completed subtask as positive feedback!
          const uncompletedSub = task.subtasks.find(s => !s.isCompleted);
          if (uncompletedSub) {
            uncompletedSub.isCompleted = true;
            Database.updateTask(task.id, { subtasks: [...task.subtasks] });

            // Complete the schedule block matching this task title
            const matchBlock = Database.getScheduleBlocks().find(b => b.taskId === task.id && !b.isCompleted);
            if (matchBlock) {
              Database.updateScheduleBlock(matchBlock.id, { isCompleted: true });
            }
          }

          // If all subtasks completed, set general task completed
          const allCompleted = task.subtasks.every(s => s.isCompleted);
          if (allCompleted) {
            Database.updateTask(task.id, { isCompleted: true });
          }
        }
      }

      // Re-trigger general Coach report for score update
      const report = await generateCoachingReport(
        Database.getTasks(),
        Database.getFocusSessions().filter(s => s.status === "completed").length,
        Database.getFocusSessions().reduce((acc, s) => acc + (s.durationSeconds / 3600), 0),
        Database.getTasks().filter(t => t.isCompleted).length
      );

      Database.addAIInsight({
        productivityScore: report.productivityScore,
        burnoutScore: report.burnoutScore,
        riskLevel: report.riskLevel,
        recommendations: report.recommendations,
        coachingMessage: `Fantastic focus runner! Logged ${(durationSeconds / 60).toFixed(0)} minutes focus block. productivity tracking normalized.`
      });

      res.json(updated);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // COACHING METRICS BRIEF ENDPOINT
  app.get("/api/coach/report", async (req, res) => {
    try {
      const tasks = Database.getTasks();
      const sessions = Database.getFocusSessions().filter(s => s.status === "completed");
      const totalHours = sessions.reduce((acc, s) => acc + (s.durationSeconds / 3600), 0);
      const completedCount = tasks.filter(t => t.isCompleted).length;

      const report = await generateCoachingReport(tasks, sessions.length, totalHours, completedCount);
      
      // Save newly formulated report to AI insights list
      const loggedInsight = Database.addAIInsight({
        productivityScore: report.productivityScore,
        burnoutScore: report.burnoutScore,
        riskLevel: report.riskLevel,
        recommendations: report.recommendations,
        coachingMessage: report.coachingMessage
      });

      res.json(loggedInsight);
    } catch (error: any) {
      console.error("Fail generate coach briefing", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/coach/history", (req, res) => {
    try {
      res.json(Database.getAIInsights());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Reset demo
  app.post("/api/reset", (req, res) => {
    try {
      Database.clearAllScheduleBlocks();
      // Retain simple default DB configuration
      res.json({ success: true });
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // VITE DEVELOPMENT AND PRODUCTION STATIC SERVING CONTROLLER
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server launched on port ${PORT}`);
  });
}

startServer();
