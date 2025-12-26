import { useDraggable } from "@dnd-kit/core";
import { Task } from "@/entities/types";
export default function TaskCard({ task }: { task: Task }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={{
        transform: transform
          ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
          : undefined,
      }}
      className='
    rounded-lg border bg-background p-3 text-sm
    cursor-grab active:cursor-grabbing
    shadow-sm hover:shadow-md transition
  '
    >
      {task.title}
    </div>
  );
}
