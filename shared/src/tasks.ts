import { z } from 'zod';

export const taskSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  done: z.boolean(),
});
export type Task = z.infer<typeof taskSchema>;

export const createTaskSchema = z.object({ title: z.string().trim().min(1).max(120) });
export type CreateTask = z.infer<typeof createTaskSchema>;

export const updateTaskSchema = z.object({ done: z.boolean() });
export type UpdateTask = z.infer<typeof updateTaskSchema>;
