import { z } from "zod";

export const LIFE_AREAS = [
  "family",
  "social",
  "career",
  "intellectual",
  "physical",
  "spiritual",
  "financial",
] as const;

export const TaskSchema = z.object({
  title: z.string(),
  area: z.enum(LIFE_AREAS),
  priority: z.enum(["high", "medium", "low"]),
  timeOfDay: z.enum(["morning", "afternoon", "evening"]).nullable(),
  estimateMinutes: z.number().nullable(),
});

export const ParsedTasksSchema = z.object({
  tasks: z.array(TaskSchema),
});

export const ParseRequestSchema = z.object({
  text: z.string().trim().min(1).max(2000),
});

export type LifeArea = (typeof LIFE_AREAS)[number];
export type Task = z.infer<typeof TaskSchema>;
export type ParsedTasks = z.infer<typeof ParsedTasksSchema>;
