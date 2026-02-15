import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import type { Message } from "@shared/schema";

interface SocketHook {
  socket: Socket | null;
  isConnected: boolean;
  onlineUsers: string[];
  sendMessage: (content: string, username: string) => void;
  joinChat: (username: string) => void;
}

export function useSocket(): SocketHook {
  const { toast } = useToast();
  const [isConnected, setIsConnected] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState<string[]>([]);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // Initialize socket connection
    const socket = io(window.location.origin, {
      path: "/socket.io",
      transports: ["websocket"],
      autoConnect: true,
      reconnectionAttempts: 5,
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      setIsConnected(true);
      console.log("Socket connected");
    });

    socket.on("disconnect", () => {
      setIsConnected(false);
      console.log("Socket disconnected");
    });

    socket.on("connect_error", (err) => {
      console.error("Socket connection error:", err);
      toast({
        title: "Connection Error",
        description: "Failed to connect to chat server.",
        variant: "destructive",
      });
    });

    // Listen for incoming messages
    socket.on("message", (message: Message) => {
      // Optimistically update the cache or invalidate
      queryClient.setQueryData(["/api/messages"], (old: Message[] | undefined) => {
        if (!old) return [message];
        // Deduplicate based on ID if needed, though simple append works for this scope
        return [...old, message];
      });
    });

    // Listen for user list updates
    socket.on("user_list", (users: string[]) => {
      setOnlineUsers(users);
    });

    return () => {
      socket.disconnect();
    };
  }, [toast]);

  const sendMessage = (content: string, username: string) => {
    if (socketRef.current) {
      socketRef.current.emit("message", { content, username });
    }
  };

  const joinChat = (username: string) => {
    if (socketRef.current) {
      socketRef.current.emit("join", { username });
    }
  };

  return {
    socket: socketRef.current,
    isConnected,
    onlineUsers,
    sendMessage,
    joinChat,
  };
}
