import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { generateColor } from "@/lib/utils";

interface OnlineUsersProps {
  users: string[];
}

export function OnlineUsers({ users }: OnlineUsersProps) {
  return (
    <div className="w-64 border-l bg-card/30 hidden lg:flex flex-col h-full">
      <div className="p-4 border-b bg-card/50">
        <h3 className="font-display font-semibold text-lg">Online Users</h3>
        <p className="text-xs text-muted-foreground">{users.length} active now</p>
      </div>
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-3">
          {users.map((user, i) => (
            <div key={`${user}-${i}`} className="flex items-center gap-3 group p-2 rounded-lg hover:bg-secondary/50 transition-colors">
              <div className="relative">
                <Avatar className="w-8 h-8 border border-border">
                  <AvatarFallback className={generateColor(user) + " text-white text-xs"}>
                    {user.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-background rounded-full animate-pulse" />
              </div>
              <span className="text-sm font-medium truncate">{user}</span>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
