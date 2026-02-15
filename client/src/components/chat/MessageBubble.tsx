import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn, formatTime, generateColor } from "@/lib/utils";
import type { Message } from "@shared/schema";

interface MessageBubbleProps {
  message: Message;
  isMe: boolean;
  showAvatar?: boolean;
}

export function MessageBubble({ message, isMe, showAvatar = true }: MessageBubbleProps) {
  const initials = message.username.slice(0, 2).toUpperCase();
  const avatarColor = generateColor(message.username);

  return (
    <div
      className={cn(
        "flex w-full gap-3 mb-4 animate-slide-in",
        isMe ? "flex-row-reverse" : "flex-row"
      )}
    >
      <Avatar className={cn(
        "w-8 h-8 md:w-10 md:h-10 border-2 border-background shadow-sm transition-transform hover:scale-105 cursor-default",
        !showAvatar && "opacity-0",
        isMe ? "order-1" : "order-none"
      )}>
        <AvatarFallback className={cn("text-white text-xs md:text-sm font-semibold", avatarColor)}>
          {initials}
        </AvatarFallback>
      </Avatar>

      <div className={cn(
        "flex flex-col max-w-[75%] md:max-w-[60%]",
        isMe ? "items-end" : "items-start"
      )}>
        {!isMe && (
          <span className="text-xs text-muted-foreground ml-1 mb-1 font-medium">
            {message.username}
          </span>
        )}
        
        <div
          className={cn(
            "px-4 py-2.5 md:py-3 md:px-5 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed break-words relative group",
            isMe
              ? "bg-primary text-primary-foreground rounded-tr-sm"
              : "bg-card border border-border/50 text-foreground rounded-tl-sm hover:border-border/80 hover:shadow-md transition-all"
          )}
        >
          {message.content}
          
          {/* Timestamp inside bubble for better visual cohesion */}
          <div className={cn(
            "text-[10px] mt-1 opacity-70 w-full text-right font-medium",
            isMe ? "text-primary-foreground/80" : "text-muted-foreground"
          )}>
            {formatTime(message.timestamp as string)}
          </div>
        </div>
      </div>
    </div>
  );
}
