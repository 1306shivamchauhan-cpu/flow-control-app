import { GoogleGenAI, Type } from "@google/genai";
import { Task, ScheduleBlock, AIInsight } from "./db.js";

// Lazy-loaded GenAI Client
let genAIInstance: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    // Return null to trigger smart fallback mode
    return null;
  }
  if (!genAIInstance) {
    genAIInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return genAIInstance;
}

// 1. Planner & Prioritizer Output Schema
const taskSplitSchema = {
  type: Type.OBJECT,
  properties: {
    priority_score: {
      type: Type.INTEGER,
      description: "Priority score from 0 (low) to 100 (critical)."
    },
    risk_score: {
      type: Type.INTEGER,
      description: "Risk score reflecting deadline stress and remaining volume from 0 to 100."
    },
    recommended_action: {
      type: Type.STRING,
      description: "Proactive statement of what needs to happen first (e.g. 'Research Topic by 5 PM')."
    },
    reasoning: {
      type: Type.STRING,
      description: "Short internal reasoning of how priority and risk were weighed."
    },
    schedule: {
      type: Type.ARRAY,
      description: "List of custom sub-tasks distributed across available days leading to the due date.",
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Milestone/Sub-task title. Make, e.g. Day 1: [Action]" },
          durationMinutes: { type: Type.INTEGER, description: "Estimated duration of focus in minutes" },
          dayOffset: { type: Type.INTEGER, description: "Day count from today (e.g. 0 for today, 1 for tomorrow, etc.)" }
        },
        required: ["title", "durationMinutes", "dayOffset"]
      }
    }
  },
  required: ["priority_score", "risk_score", "recommended_action", "reasoning", "schedule"]
};

// Mock data helpers for smart fallback
function getMockPlanningResult(title: string, dueDate: string, category: string) {
  const daysDiff = Math.max(1, Math.ceil((Date.parse(dueDate) - Date.now()) / (24 * 3600 * 1000)));
  const baseMinutes = category === "work" ? 180 : 120;
  
  const blocksCount = Math.min(daysDiff, 4);
  const schedule = [];
  const durationEach = Math.round(baseMinutes / blocksCount);

  for (let i = 0; i < blocksCount; i++) {
    const dayName = i === 0 ? "Today" : i === 1 ? "Tomorrow" : `Day ${i + 1}`;
    let taskName = "";
    if (i === 0) taskName = `Research & assemble initial sources for "${title}"`;
    else if (i === 1) taskName = `Layout draft structure & framework for "${title}"`;
    else if (i === blocksCount - 1) taskName = `Final polish, review & compile "${title}"`;
    else taskName = `Construct body details & process reviews for "${title}"`;

    schedule.push({
      title: `${dayName}: ${taskName}`,
      durationMinutes: durationEach,
      dayOffset: i
    });
  }

  // Calculate high risk of deadline failure if days is 1
  const calculatedRisk = daysDiff <= 1 ? 85 : Math.max(20, Math.min(95, Math.floor(80 - (daysDiff * 15))));
  const priority = category === "work" ? 90 : 70;

  return {
    priority_score: priority,
    risk_score: calculatedRisk,
    recommended_action: `Tackle research phase immediately to curb the risk of overruns.`,
    reasoning: `Goal "${title}" has a due date in ${daysDiff} day(s). Allocating structured, staggered incremental subblocks across remaining time to lower burnout.`,
    schedule
  };
}

// PLANNER & PRIORITIZER AGENT
export async function planAndPrioritizeTask(
  title: string,
  dueDate: string,
  estimatedMinutes: number,
  category: string
) {
  const ai = getGenAI();
  if (!ai) {
    console.log("No Gemini API key or preview mode. Triggering mock fallback.");
    return getMockPlanningResult(title, dueDate, category);
  }

  try {
    const prompt = `
      As FlowMind's Planner & Prioritizer Agent, evaluate this goal/task:
      Title: "${title}"
      Due Date: ${dueDate}
      Estimated Total Effort: ${estimatedMinutes} minutes
      Category: ${category}
      Current Date context: ${new Date().toISOString().split("T")[0]}

      Deconstruct this goal into key daily subtasks (Day 0 offset is today, Day 1 tomorrow, etc.) leading to the deadline.
      Assign a:
      - 'priority_score' (0-100, factor in urgency & value)
      - 'risk_score' (0-100, risk is high if due date is extremely close relative to estimated effort)
      - 'recommended_action' (the absolute next focused step)
      - 'reasoning' (why this partition is optimal)
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: taskSplitSchema,
        temperature: 0.2
      }
    });

    if (response.text) {
      return JSON.parse(response.text.trim());
    }
    throw new Error("Empty response text received from Gemini API");
  } catch (error) {
    console.error("Gemini planAndPrioritizeTask logic failed. Using fallback.", error);
    return getMockPlanningResult(title, dueDate, category);
  }
}

// COACH AGENT - GET DAILY REPORT & PRODUCTIVITY INSIGHTS
const coachOutputSchema = {
  type: Type.OBJECT,
  properties: {
    productivityScore: { type: Type.INTEGER, description: "Synthetic score from 1-100" },
    burnoutScore: { type: Type.INTEGER, description: "Calculated fatigue and stress level score 0-100" },
    riskLevel: { type: Type.STRING, description: "Must be 'low', 'medium', or 'high'" },
    recommendations: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "3-4 direct actionable behavioral insights."
    },
    coachingMessage: {
      type: Type.STRING,
      description: "Empathetic, professional daily kickoff greeting/insight."
    }
  },
  required: ["productivityScore", "burnoutScore", "riskLevel", "recommendations", "coachingMessage"]
};

export async function generateCoachingReport(
  tasks: Task[],
  focusSessionsCount: number,
  totalFocusHours: number,
  completedTasksCount: number
) {
  const ai = getGenAI();
  const todayStr = new Date().toISOString().split("T")[0];

  if (!ai) {
    // Mock coaching algorithm
    const pendingHighRisk = tasks.filter(t => !t.isCompleted && t.riskScore > 75).length;
    const completedRatio = tasks.length > 0 ? (completedTasksCount / tasks.length) : 1;
    
    const prodScore = Math.round(50 + (completedRatio * 30) + (focusSessionsCount * 5));
    const finalProd = Math.min(100, Math.max(10, prodScore));
    
    const burnoutBase = Math.round(30 + (pendingHighRisk * 20) + (totalFocusHours * 5) - (completedTasksCount * 5));
    const finalBurnout = Math.min(100, Math.max(0, burnoutBase));
    
    let risk: "low" | "medium" | "high" = "low";
    if (finalBurnout > 75 || pendingHighRisk > 1) risk = "high";
    else if (finalBurnout > 40 || pendingHighRisk > 0) risk = "medium";

    const baseRecs = [
      "Stagger intensive heavy sessions to earlier block increments to safeguard your evening bandwidth.",
      "Your Focus tracking indicates solid discipline. Maintain intervals of 25-minute Pomodoro periods.",
      pendingHighRisk > 0 
        ? "Alert: You have tasks carrying substantial completion risk. FlowMind has enabled rescue mode." 
        : "Awesome dashboard consistency. Keep building micro habits!"
    ];

    return {
      productivityScore: finalProd,
      burnoutScore: finalBurnout,
      riskLevel: risk,
      recommendations: baseRecs,
      coachingMessage: "You are doing wonderful. Stay centered, pace yourself through scheduled time blocks, and let FlowMind absorb planning friction."
    };
  }

  try {
    const prompt = `
      As FlowMind's Coach Agent, analyze this productivity context:
      Total active tasks: ${tasks.length}
      Completed tasks: ${completedTasksCount}
      Number of completed focus intensive runs: ${focusSessionsCount}
      Total focused work hours logged: ${totalFocusHours.toFixed(1)} hrs
      
      Tasks list:
      ${JSON.stringify(tasks.map(t => ({ title: t.title, priority: t.priorityScore, risk: t.riskScore, isCompleted: t.isCompleted, duedate: t.dueDate })))}

      Synthesize:
      1. A realistic daily Productivity Score (0-100)
      2. A Burnout Score (0-100, rises with high risk workload, long work durations, or tight deadlines)
      3. A combined Risk Level ('low', 'medium', 'high')
      4. Targeted behavioral recommendations.
      5. An encouraging, human-like, brief coaching message.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: coachOutputSchema,
        temperature: 0.3
      }
    });

    if (response.text) {
      return JSON.parse(response.text.trim());
    }
    throw new Error("No coaching brief text returned");
  } catch (error) {
    console.error("Coach agent briefing generation failed", error);
    return {
      productivityScore: 70,
      burnoutScore: 40,
      riskLevel: "medium" as const,
      recommendations: ["Ensure your heavy tasks are segmented.", "Focus session trackers provide habit data loops."],
      coachingMessage: "Let's keep driving consistency through balanced blocks."
    };
  }
}

// ADAPTIVE SCHEDULER & RECOVERY AGENT
const recoverySchema = {
  type: Type.OBJECT,
  properties: {
    explanation: { type: Type.STRING, description: "Empathic recovery statement (e.g., 'We noticed Block A was skipped, let's recalibrate')" },
    rescheduledBlocks: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          startTime: { type: Type.STRING, description: "HH:MM format" },
          durationMinutes: { type: Type.INTEGER }
        },
        required: ["title", "startTime", "durationMinutes"]
      }
    }
  },
  required: ["explanation", "rescheduledBlocks"]
};

export async function computeRescueSchedule(
  skippedBlockTitle: string,
  remainingTaskTitle: string,
  dueDate: string,
  estimatedMinutesRemaining: number
) {
  const ai = getGenAI();
  if (!ai) {
    // Dynamic fallback rescue block creation
    return {
      explanation: `Since we skipped "${skippedBlockTitle}", FlowMind triggered Rescue Mode. We calculated available intervals to slot work for "${remainingTaskTitle}" safely before the deadline.`,
      rescheduledBlocks: [
        {
          title: `Rescue Block: ${remainingTaskTitle} (Focus Run)`,
          startTime: "14:00",
          durationMinutes: Math.min(estimatedMinutesRemaining, 60)
        },
        {
          title: `Rescue Block: ${remainingTaskTitle} (Review & Submit)`,
          startTime: "16:30",
          durationMinutes: Math.max(20, Math.min(estimatedMinutesRemaining - 60, 30))
        }
      ]
    };
  }

  try {
    const prompt = `
      As FlowMind's Recovery Agent, active rescue mode is engaged.
      The block "${skippedBlockTitle}" was missed/skipped.
      We must safeguard "${remainingTaskTitle}" which was due on ${dueDate}.
      Estimated time needed to finish: ${estimatedMinutesRemaining} minutes.

      Calculate an optimized, immediate recovery shift of schedule blocks starting later today.
      Return a response explaining the recalibration and a list of urgent rescue timeblocks.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recoverySchema,
        temperature: 0.2
      }
    });

    if (response.text) {
      return JSON.parse(response.text.trim());
    }
    throw new Error("Recovery prompt yield was empty");
  } catch (error) {
    console.error("Recovery agent calculation failed", error);
    return {
      explanation: `Let's shift the missed block for "${remainingTaskTitle}" to an active afternoon slot.`,
      rescheduledBlocks: [
        { title: `Rescue: Finish remaining tasks`, startTime: "15:00", durationMinutes: estimatedMinutesRemaining }
      ]
    };
  }
}
