import { Board } from "@/entities/types";

export const mockBoard: Board = {
  id: "board-1",
  title: "Saas MVP",
  columns: [
    { id: "todo", title: "To Do", taskIds: ["1", "2"] },
    { id: "progress", title: "in Progress", taskIds: ["3"] },
    { id: "done", title: "Done", taskIds: [] },
  ],
};
