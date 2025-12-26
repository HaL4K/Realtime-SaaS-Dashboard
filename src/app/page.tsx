"use client";
import { DndContext, DragEndEvent } from "@dnd-kit/core";
import { useEffect } from "react";
import { mockBoard } from "@/shared/mock/board";
import { mockTasks } from "@/shared/mock/tasks";
import { useBoardStore } from "@/store/useBoardStore";
import Column from "@/components/Column";
import { eventBus } from "@/shared/realtime/eventBus";
import { useRealtime } from "@/shared/realtime/useRealtime";

export default function Page() {
  useRealtime();

  const {
    board,
    tasks,
    setBoard,
    setTask: setTasks,
    moveTask,
  } = useBoardStore();

  useEffect(() => {
    setBoard(mockBoard);
    setTasks(mockTasks);
  }, [setBoard, setTasks]);

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id as string;
    const columnId = over.id as string;

    // optimistic
    moveTask(taskId, columnId);

    // mock server response
    setTimeout(() => {
      eventBus.emit({
        type: "TASK_MOVED",
        taskId,
        toColumnId: columnId,
        source: "local",
      });
    }, 500);
  }

  if (!board) return null;

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <h1 className='text-3xl font-semibold tracking-tight'>{board.title}</h1>

      <div className='mt-6 flex gap-4 overflow-x-auto'>
        {board.columns.map((col) => (
          <Column key={col.id} column={col} tasks={tasks} />
        ))}
      </div>
    </DndContext>
  );
}
