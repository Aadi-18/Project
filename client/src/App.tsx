import { useState, useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { JoinPage } from "@/pages/JoinPage";
import { ChatPage } from "@/pages/ChatPage";

function Router() {
  // Simple auth state persistence
  const [username, setUsername] = useState<string | null>(() => {
    return localStorage.getItem("chat_username");
  });

  const handleJoin = (name: string) => {
    localStorage.setItem("chat_username", name);
    setUsername(name);
  };

  const handleLogout = () => {
    localStorage.removeItem("chat_username");
    setUsername(null);
  };

  return (
    <Switch>
      <Route path="/">
        {username ? (
          <ChatPage username={username} onLogout={handleLogout} />
        ) : (
          <JoinPage onJoin={handleJoin} />
        )}
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
