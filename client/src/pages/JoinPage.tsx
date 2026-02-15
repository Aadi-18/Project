import { useState } from "react";
import { MessageSquare, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

interface JoinPageProps {
  onJoin: (username: string) => void;
}

export function JoinPage({ onJoin }: JoinPageProps) {
  const [username, setUsername] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onJoin(username.trim());
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background p-4">
      <div className="absolute inset-0 bg-grid-slate-200/50 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-800/50 -z-10" />
      
      <Card className="w-full max-w-md border-border/50 shadow-2xl shadow-primary/5 animate-fade-in backdrop-blur-xl bg-card/80">
        <CardHeader className="space-y-3 text-center pb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-violet-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-primary/30 mb-2 transform hover:scale-110 transition-transform duration-300">
            <MessageSquare className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-3xl font-display font-bold">Welcome Back</CardTitle>
          <CardDescription className="text-base">
            Enter a username to join the global chat room
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-sm font-medium text-foreground/80">
                Display Name
              </Label>
              <Input
                id="username"
                placeholder="e.g. Alex"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="h-12 text-lg bg-background/50 border-border/60 focus:ring-primary/20 transition-all"
                autoFocus
              />
            </div>
            <Button 
              type="submit" 
              className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all hover:-translate-y-0.5"
              disabled={!username.trim()}
            >
              Join Chat
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
