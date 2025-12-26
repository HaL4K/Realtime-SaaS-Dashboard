import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";
import { Column as ColumnType, Task } from "@/entities/types";
interface Props {
  column: ColumnType;
  tasks: Record<string, Task>;
}
export default function Column({ column, tasks }: Props) {
  const { setNodeRef } = useDroppable({
    id: column.id,
  });

  return (
    <div
      ref={setNodeRef}
      className='w-64 shrink-0 rounded-xl border bg-card p-3'
    >
      <h3 className='mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground'>
        {column.title}
      </h3>

      <div className='space-y-2'>
        {column.taskIds.map((taskId) => {
          const task = tasks[taskId];
          if (!task) return null;
          return <TaskCard key={task.id} task={task} />;
        })}
      </div>
    </div>
  );
}
