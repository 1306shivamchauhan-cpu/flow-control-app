import fs from "fs";
import path from "path";

export interface SubTask {
  id: string;
  title: string;
  durationMinutes: number;
  isCompleted: boolean;
}

export interface Task {
  id: string;
  title: string;
  dueDate: string;
  estimatedMinutes: number;
  priorityScore: number;
  riskScore: number;
  isCompleted: boolean;
  subtasks: SubTask[];
  category: "work" | "personal" | "learning" | "health";
  createdAt: string;
  timeBlocksGenerated: boolean;
}

export interface ScheduleBlock {
  id: string;
  taskId: string | null;
  title: string;
  date: string;
  startTime: string; // HH:MM
  durationMinutes: number;
  isCompleted: boolean;
  isRecovery: boolean;
}

export interface FocusSession {
  id: string;
  taskId: string | null;
  startTime: string; // ISO String
  endTime: string | null; // ISO String
  durationSeconds: number;
  status: "completed" | "abandoned";
}

export interface AIInsight {
  id: string;
  date: string; // YYYY-MM-DD
  productivityScore: number;
  burnoutScore: number;
  riskLevel: "low" | "medium" | "high";
  recommendations: string[];
  coachingMessage: string;
}

export interface DatabaseState {
  tasks: Task[];
  scheduleBlocks: ScheduleBlock[];
  focusSessions: FocusSession[];
  aiInsights: AIInsight[];
}

const DB_FILE_PATH = path.join(process.cwd(), "data.json");

const defaultState: DatabaseState = {
  tasks: [
    {
      id: "task-1",
      title: "Complete research for final paper",
      dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      estimatedMinutes: 120,
      priorityScore: 85,
      riskScore: 25,
      isCompleted: false,
      category: "learning",
      createdAt: new Date().toISOString(),
      timeBlocksGenerated: false,
      subtasks: [
        { id: "sub-1-1", title: "Read core articles", durationMinutes: 60, isCompleted: false },
        { id: "sub-1-2", title: "Compile quotes", durationMinutes: 30, isCompleted: false },
        { id: "sub-1-3", title: "Annotate draft outline", durationMinutes: 30, isCompleted: false }
      ]
    },
    {
      id: "task-2",
      title: "Deliver design brief",
      dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      estimatedMinutes: 60,
      priorityScore: 92,
      riskScore: 82, // Trigger risk warning
      isCompleted: false,
      category: "work",
      createdAt: new Date().toISOString(),
      timeBlocksGenerated: false,
      subtasks: [
        { id: "sub-2-1", title: "Sketch responsive grids", durationMinutes: 30, isCompleted: false },
        { id: "sub-2-2", title: "Write copy & notes", durationMinutes: 35, isCompleted: false }
      ]
    }
  ],
  scheduleBlocks: [
    {
      id: "block-1",
      taskId: "task-2",
      title: "Respond: Sketch responsive grids (AI Plan)",
      date: new Date().toISOString().split("T")[0],
      startTime: "09:00",
      durationMinutes: 30,
      isCompleted: false,
      isRecovery: false
    },
    {
      id: "block-2",
      taskId: "task-2",
      title: "Respond: Write copy & notes (AI Plan)",
      date: new Date().toISOString().split("T")[0],
      startTime: "10:30",
      durationMinutes: 35,
      isCompleted: false,
      isRecovery: false
    }
  ],
  focusSessions: [],
  aiInsights: [
    {
      id: "insight-1",
      date: new Date().toISOString().split("T")[0],
      productivityScore: 78,
      burnoutScore: 45,
      riskLevel: "medium",
      recommendations: [
        "Your 'Deliver design brief' task is due tomorrow and has high risk (82%). We generated an early morning recovery block.",
        "Consider matching intensive focus blocks to morning hours when your performance spikes.",
        "Take a 5-minute break for every 25 minutes of continuous focus."
      ],
      coachingMessage: "Welcome to FlowMind. You have 2 tasks pending today. Your daily schedule blocks have been calculated by the Prioritizer. Focus session trackers are ready!"
    }
  ]
};

export class Database {
  private static loadState(): DatabaseState {
    try {
      if (fs.existsSync(DB_FILE_PATH)) {
        const fileContent = fs.readFileSync(DB_FILE_PATH, "utf-8");
        return JSON.parse(fileContent);
      }
    } catch (e) {
      console.error("Database reading failed, fallback to defaultState", e);
    }
    // Save defaults
    this.saveState(defaultState);
    return defaultState;
  }

  private static saveState(state: DatabaseState) {
    try {
      fs.writeFileSync(DB_FILE_PATH, JSON.stringify(state, null, 2), "utf-8");
    } catch (e) {
      console.error("Database writing failed", e);
    }
  }

  static getTasks(): Task[] {
    return this.loadState().tasks;
  }

  static getScheduleBlocks(): ScheduleBlock[] {
    return this.loadState().scheduleBlocks;
  }

  static getFocusSessions(): FocusSession[] {
    return this.loadState().focusSessions;
  }

  static getAIInsights(): AIInsight[] {
    return this.loadState().aiInsights;
  }

  static addTask(task: Omit<Task, "id" | "createdAt" | "isCompleted" | "timeBlocksGenerated"> & { id?: string }): Task {
    const state = this.loadState();
    const newTask: Task = {
      ...task,
      id: task.id || `task-${Date.now()}`,
      createdAt: new Date().toISOString(),
      isCompleted: false,
      timeBlocksGenerated: false
    };
    state.tasks.push(newTask);
    this.saveState(state);
    return newTask;
  }

  static updateTask(id: string, updates: Partial<Task>): Task {
    const state = this.loadState();
    const index = state.tasks.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new Error(`Task with id ${id} not found`);
    }
    state.tasks[index] = { ...state.tasks[index], ...updates };
    this.saveState(state);
    return state.tasks[index];
  }

  static deleteTask(id: string) {
    const state = this.loadState();
    state.tasks = state.tasks.filter((t) => t.id !== id);
    state.scheduleBlocks = state.scheduleBlocks.filter((b) => b.taskId !== id);
    state.focusSessions = state.focusSessions.filter((s) => s.taskId !== id);
    this.saveState(state);
  }

  static addScheduleBlock(block: Omit<ScheduleBlock, "id" | "isCompleted"> & { id?: string }): ScheduleBlock {
    const state = this.loadState();
    const newBlock: ScheduleBlock = {
      ...block,
      id: block.id || `block-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      isCompleted: false
    };
    state.scheduleBlocks.push(newBlock);
    this.saveState(state);
    return newBlock;
  }

  static updateScheduleBlock(id: string, updates: Partial<ScheduleBlock>): ScheduleBlock {
    const state = this.loadState();
    const index = state.scheduleBlocks.findIndex((b) => b.id === id);
    if (index === -1) {
      throw new Error(`Block with id ${id} not found`);
    }
    state.scheduleBlocks[index] = { ...state.scheduleBlocks[index], ...updates };
    this.saveState(state);
    return state.scheduleBlocks[index];
  }

  static clearScheduleBlocksForTask(taskId: string) {
    const state = this.loadState();
    state.scheduleBlocks = state.scheduleBlocks.filter((b) => b.taskId !== taskId);
    this.saveState(state);
  }

  static clearAllScheduleBlocks() {
    const state = this.loadState();
    state.scheduleBlocks = [];
    this.saveState(state);
  }

  static addFocusSession(session: Omit<FocusSession, "id">): FocusSession {
    const state = this.loadState();
    const newSession: FocusSession = {
      ...session,
      id: `session-${Date.now()}`
    };
    state.focusSessions.push(newSession);
    this.saveState(state);
    return newSession;
  }

  static updateFocusSession(id: string, updates: Partial<FocusSession>): FocusSession {
    const state = this.loadState();
    const index = state.focusSessions.findIndex((s) => s.id === id);
    if (index === -1) {
      throw new Error(`Session with id ${id} not found`);
    }
    state.focusSessions[index] = { ...state.focusSessions[index], ...updates };
    this.saveState(state);
    return state.focusSessions[index];
  }

  static addAIInsight(insight: Omit<AIInsight, "id" | "date">): AIInsight {
    const state = this.loadState();
    const newInsight: AIInsight = {
      ...insight,
      id: `insight-${Date.now()}`,
      date: new Date().toISOString().split("T")[0]
    };
    state.aiInsights.unshift(newInsight); // Add to the beginning
    this.saveState(state);
    return newInsight;
  }
}
