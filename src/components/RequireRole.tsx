"use client";
import { useAuthStore, Role } from "@/store/useAuthStore";

export default function RequireRole({
  role,
  children,
}: {
  role: Role;
  children: React.ReactNode;
}) {
  const user = useAuthStore((s) => s.user);

  if (!user) {
    return null;
  }

  if (user.role !== role) {
    return (
      <div className='text-sm text-muted-foreground'>
        Access denied ({role} only)
      </div>
    );
  }

  return <>{children}</>;
}
