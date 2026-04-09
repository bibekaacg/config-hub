import { useState } from "react";
import { Provider } from "react-redux";
import { store } from "@/store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getUser, loginUser } from "@/lib/config-store";
import { User, UserRole } from "@/lib/types";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ConfigEditor from "./pages/ConfigEditor";
import Approvals from "./pages/Approvals";
import AuditHistory from "./pages/AuditHistory";
import Integrations from "./pages/Integrations";
import NotFound from "./pages/NotFound";
import AppSidebar from "./components/AppSidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const queryClient = new QueryClient();

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/config-editor": "Config Editor",
  "/approvals": "Approvals",
  "/audit-history": "Audit History",
  "/integrations": "Integrations",
};

function AuthenticatedApp({ user, onLogout }: { user: User; onLogout: () => void }) {
  const location = useLocation();
  const title = pageTitles[location.pathname] || "Dashboard";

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
          <Routes>
            <Route path="/" element={<Dashboard />} />
            {user.role === "editor" && (
              <Route path="/config-editor" element={<ConfigEditor />} />
            )}
            {user.role === "approver" && (
              <Route path="/approvals" element={<Approvals />} />
            )}
            <Route path="/audit-history" element={<AuditHistory />} />
            <Route path="/integrations" element={<Integrations />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

const App = () => {
  const [user, setUser] = useState<User | null>(getUser);

  const handleLogin = (email: string, role: UserRole) => {
    const u = loginUser(email, role);
    setUser(u);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            {user ? (
              <AuthenticatedApp user={user} onLogout={handleLogout} />
            ) : (
              <Login onLogin={handleLogin} />
            )}
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </Provider>
  );
};

export default App;
