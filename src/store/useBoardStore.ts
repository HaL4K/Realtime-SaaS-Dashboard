"use client";
import { Board, Task } from "@/entities/types";
import { create } from "zustand";

interface BoardState {
  board: Board | null;
  tasks: Record<string, Task>;
  setBoard: (board: Board) => void;
  setTask: (tasks: Record<string, Task>) => void;
  moveTask: (taskid: string, toColumnId: string, index?: number) => void;
}

export const useBoardStore = create<BoardState>((set, get) => ({
  board: null,
  tasks: {},
  setBoard: (board) => set({ board }),
  setTask: (tasks) => set({ tasks }),
  moveTask: (taskid, toColumnId, index = 0) => {
    const { board, tasks } = get();
    if (!board) return;
    const task = tasks[taskid];
    const fromColumnId = task.columnId;
    const columns = board.columns.map((col) => {
      if (col.id === fromColumnId) {
        return {
          ...col,
          taskIds: col.taskIds.filter((id) => id !== taskid),
        };
      }
      if (col.id === toColumnId) {
        const newTaskIds = [...col.taskIds];
        newTaskIds.splice(index, 0, taskid);
        return { ...col, taskIds: newTaskIds };
      }
      return col;
    });
    set({
      board: { ...board, columns },
      tasks: {
        ...tasks,
        [taskid]: { ...task, columnId: toColumnId },
      },
    });
  },
}));
