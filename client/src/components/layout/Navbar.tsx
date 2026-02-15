import { MessageSquare, LogOut, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface NavbarProps {
  username?: string;
  onlineCount: number;
  onLogout?: () => void;
}

export function Navbar({ username, onlineCount, onLogout }: NavbarProps) {
  return (
    <header className="h-16 border-b bg-card/50 backdrop-blur-md sticky top-0 z-50 px-4 md:px-6 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-2">
        <div className="bg-primary/10 p-2 rounded-xl">
          <MessageSquare className="w-6 h-6 text-primary" />
        </div>
        <h1 className="font-display font-bold text-xl hidden sm:block">
          StreamChat
        </h1>
      </div>

      {username && (
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-secondary rounded-full">
            <Users className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">{onlineCount} online</span>
          </div>

          <div className="h-4 w-px bg-border mx-2" />

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-foreground hidden sm:block">
              {username}
            </span>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={onLogout}
                  className="rounded-full hover:bg-destructive/10 hover:text-destructive transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Disconnect</TooltipContent>
            </Tooltip>
          </div>
        </div>
      )}
    </header>
  );
}
