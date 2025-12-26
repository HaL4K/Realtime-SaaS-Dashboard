"use client";
import { useAuthStore } from "@/store/useAuthStore";

export default function AuthPanel() {
  const { user, loginAsAdmin, loginAsMember, logout } = useAuthStore();

  if (!user) {
    return (
      <div className='flex gap-2'>
        <button onClick={loginAsAdmin} className='px-3 py-1 border rounded'>
          Login as admin
        </button>
        <button onClick={loginAsMember} className='px-3 py-1 border rounded'>
          Login as member
        </button>
      </div>
    );
  }

  return (
    <div className='flex items-center gap-3 text-sm'>
      <span>
        {user.name} ({user.role})
      </span>
      <button onClick={logout} className='underline'>
        Logout
      </button>
    </div>
  );
}
