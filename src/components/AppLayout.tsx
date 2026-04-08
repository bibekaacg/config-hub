import { Outlet } from "react-router-dom";
import AppSidebar from "./AppSidebar";
import { User } from "@/lib/types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface AppLayoutProps {
  user: User;
  onLogout: () => void;
  title: string;
}

export default function AppLayout({ user, onLogout, title }: AppLayoutProps) {
  return (
    <div className="flex min-h-screen">
      <AppSidebar user={user} onLogout={onLogout} />
      <div className="flex-1 flex flex-col">
        <header className="flex items-center justify-between px-8 py-4 bg-card border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">{title}</h2>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium text-primary">{user.email}</p>
              <p className="text-xs uppercase font-mono text-muted-foreground">{user.role}</p>
            </div>
            <Avatar className="h-9 w-9 bg-stat-blue">
              <AvatarFallback className="bg-stat-blue text-primary-foreground text-sm font-semibold">
                {user.email[0].toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </div>
        </header>
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
