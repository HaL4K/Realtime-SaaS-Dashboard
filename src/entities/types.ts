export type Role = "admin" | "member";
export interface User {
  id: string;
  name: string;
  role: Role;
}
export interface Task {
  id: string;
  title: string;
  columnId: string;
}

export interface Column {
  id: string;
  title: string;
  taskIds: string[];
}

export interface Board {
  id: string;
  title: string;
  columns: Column[];
}
