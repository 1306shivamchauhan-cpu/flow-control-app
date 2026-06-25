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
  startTime: string;
  endTime: string | null;
  durationSeconds: number;
  status: "completed" | "abandoned";
}

export interface AIInsight {
  id: string;
  date: string;
  productivityScore: number;
  burnoutScore: number;
  riskLevel: "low" | "medium" | "high";
  recommendations: string[];
  coachingMessage: string;
}
