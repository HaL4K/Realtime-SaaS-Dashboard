"use client";

import { useEffect } from "react";
import { eventBus } from "./eventBus";
import { useBoardStore } from "@/store/useBoardStore";

export function useRealtime() {
  const moveTask = useBoardStore((s) => s.moveTask);

  useEffect(() => {
    const unsub = eventBus.subscribe((event) => {
      if (event.type === "TASK_MOVED" && event.source !== "local") {
        moveTask(event.taskId, event.toColumnId);
      }
    });

    return unsub;
  }, [moveTask]);
}
