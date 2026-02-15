import { useEffect, useRef, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { ChatInput } from "@/components/chat/ChatInput";
import { MessageBubble } from "@/components/chat/MessageBubble";
import { OnlineUsers } from "@/components/chat/OnlineUsers";
import { useMessages } from "@/hooks/use-messages";
import { useSocket } from "@/hooks/use-socket";
import { Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChatPageProps {
  username: string;
  onLogout: () => void;
}

export function ChatPage({ username, onLogout }: ChatPageProps) {
  const { data: messages, isLoading, error, refetch } = useMessages();
  const { sendMessage, joinChat, onlineUsers, isConnected } = useSocket();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hasJoined, setHasJoined] = useState(false);

  // Join chat room on mount
  useEffect(() => {
    if (isConnected && !hasJoined) {
      joinChat(username);
      setHasJoined(true);
    }
  }, [isConnected, username, joinChat, hasJoined]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      <Navbar 
        username={username} 
        onlineCount={onlineUsers.length} 
        onLogout={onLogout} 
      />

      <div className="flex flex-1 overflow-hidden relative">
        <main className="flex-1 flex flex-col relative">
          {isLoading ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-4 text-muted-foreground">
              <Loader2 className="w-10 h-10 animate-spin text-primary" />
              <p className="animate-pulse">Loading messages...</p>
            </div>
          ) : error ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-destructive" />
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-lg">Failed to load messages</h3>
                <p className="text-muted-foreground max-w-xs mx-auto mt-1 mb-4">
                  We couldn't connect to the server. Please check your internet connection.
                </p>
                <Button onClick={() => refetch()} variant="outline">
                  Try Again
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div 
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar scroll-smooth"
              >
                <div className="max-w-4xl mx-auto flex flex-col justify-end min-h-full pb-4">
                  {messages?.length === 0 && (
                    <div className="text-center py-20 opacity-50">
                      <p className="text-lg font-display font-medium">No messages yet</p>
                      <p className="text-sm">Be the first to say hello!</p>
                    </div>
                  )}
                  
                  {messages?.map((msg, index) => {
                    // Show avatar if previous message was from a different user
                    const showAvatar = index === 0 || messages[index - 1].username !== msg.username;
                    return (
                      <MessageBubble
                        key={msg.id}
                        message={msg}
                        isMe={msg.username === username}
                        showAvatar={showAvatar}
                      />
                    );
                  })}
                </div>
              </div>

              <ChatInput onSend={(content) => sendMessage(content, username)} disabled={!isConnected} />
            </>
          )}
        </main>

        <OnlineUsers users={onlineUsers} />
      </div>
    </div>
  );
}
