import { useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Settings, CheckCircle, Clock, Link, LogOut } from "lucide-react";
import { User } from "@/lib/types";
import { logoutUser } from "@/lib/config-store";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/" },
  { label: "Config Editor", icon: Settings, path: "/config-editor" },
  { label: "Approvals", icon: CheckCircle, path: "/approvals" },
  { label: "Audit History", icon: Clock, path: "/audit-history" },
  { label: "Integrations", icon: Link, path: "/integrations" },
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
        {navItems.map((item) => {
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
