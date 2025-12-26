// src/shared/realtime/eventBus.ts

export type RealtimeEvent = {
  type: "TASK_MOVED";
  taskId: string;
  toColumnId: string;
  source?: "local" | "remote";
};

type Listener = (event: RealtimeEvent) => void;

class EventBus {
  private listeners = new Set<Listener>();

  emit(event: RealtimeEvent) {
    this.listeners.forEach((listener) => {
      listener(event);
    });
  }

  subscribe(listener: Listener) {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  }
}

export const eventBus = new EventBus();
