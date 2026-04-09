import { useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Settings, CheckCircle, Clock, Link, LogOut } from "lucide-react";
import { User } from "@/lib/types";
import { logoutUser } from "@/lib/config-store";

import { UserRole } from "@/lib/types";

const allNavItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/", roles: ["editor", "approver"] as UserRole[] },
  { label: "Config Editor", icon: Settings, path: "/config-editor", roles: ["editor"] as UserRole[] },
  { label: "Approvals", icon: CheckCircle, path: "/approvals", roles: ["approver"] as UserRole[] },
  { label: "Audit History", icon: Clock, path: "/audit-history", roles: ["editor", "approver"] as UserRole[] },
  { label: "Integrations", icon: Link, path: "/integrations", roles: ["editor", "approver"] as UserRole[] },
];

interface AppSidebarProps {
  user: User;
  onLogout: () => void;
}

export default function AppSidebar({ user, onLogout }: AppSidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    onLogout();
  };

  return (
    <aside className="flex flex-col w-60 min-h-screen bg-sidebar text-sidebar-foreground">
      <div className="px-5 py-6">
        <h1 className="text-lg font-bold text-sidebar-active-foreground italic">iOrigination</h1>
        <p className="text-xs font-mono uppercase tracking-widest text-stat-blue mt-0.5">
          Global Config Portal
        </p>
      </div>

      <nav className="flex-1 px-3">
        <p className="text-[10px] font-mono uppercase tracking-widest text-sidebar-foreground/50 px-3 mb-2">
          Navigation
        </p>
        {allNavItems.filter((item) => item.roles.includes(user.role)).map((item) => {
          const active = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-sm font-medium transition-colors mb-0.5 ${
                active
                  ? "bg-sidebar-active text-sidebar-active-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-hover"
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="px-5 py-4 border-t border-sidebar-border">
        <p className="text-[10px] font-mono uppercase tracking-widest text-sidebar-foreground/50 mb-1">
          Current User
        </p>
        <p className="text-sm text-sidebar-active-foreground truncate">{user.email}</p>
        <p className="text-xs font-mono uppercase text-stat-blue">{user.role} role</p>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 mt-3 text-xs text-sidebar-foreground hover:text-sidebar-active-foreground transition-colors"
        >
          <LogOut size={14} />
          Sign out
        </button>
      </div>
    </aside>
  );
}
