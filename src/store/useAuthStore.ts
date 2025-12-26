import { create } from "zustand";

export type Role = "admin" | "member";

interface User {
  id: string;
  name: string;
  role: Role;
}

interface AuthState {
  user: User | null;
  loginAsAdmin: () => void;
  loginAsMember: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,

  loginAsAdmin: () =>
    set({
      user: { id: "1", name: "Admin User", role: "admin" },
    }),

  loginAsMember: () =>
    set({
      user: { id: "2", name: "Member User", role: "member" },
    }),

  logout: () => set({ user: null }),
}));
