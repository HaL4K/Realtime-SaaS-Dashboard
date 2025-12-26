import { Task } from "@/entities/types";

export const mockTasks: Record<string, Task> = {
  "1": { id: "1", title: "Design layout", columnId: "todo" },
  "2": { id: "2", title: "Setup Zustand", columnId: "todo" },
  "3": { id: "3", title: "Kanban noard", columnId: "progress" },
};
