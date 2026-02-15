import type { Express } from "express";
import { createServer, type Server } from "http";
import { Server as SocketIOServer } from "socket.io";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // REST API for fetching history
  app.get(api.messages.list.path, async (req, res) => {
    const messages = await storage.getMessages();
    res.json(messages);
  });

  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  });

  // Socket.io Setup
  const io = new SocketIOServer(httpServer, {
    path: "/socket.io",
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  const onlineUsers = new Map<string, string>();

  // Seed data
  if ((await storage.getMessages()).length === 0) {
    await storage.createMessage({ username: "System", content: "Welcome to the chat!" });
    await storage.createMessage({ username: "Alice", content: "Hello everyone!" });
    await storage.createMessage({ username: "Bob", content: "Hi Alice!" });
  }

  io.on("connection", (socket) => {
    console.log("New client connected:", socket.id);

    socket.on("join", (username: string) => {
      // Track user
      socket.data.username = username;
      onlineUsers.set(socket.id, username);
      
      // Broadcast system message
      io.emit("system_message", { content: `${username} joined the chat` });
      
      // Broadcast user list
      io.emit("user_list", Array.from(onlineUsers.values()));
    });

    socket.on("message", async (data: { username: string; content: string }) => {
      try {
        // Persist message
        const message = await storage.createMessage({
          username: data.username,
          content: data.content
        });
        
        // Broadcast to all clients
        io.emit("message", message);
      } catch (error) {
        console.error("Failed to save/broadcast message:", error);
      }
    });

    socket.on("disconnect", () => {
      if (socket.data.username) {
         onlineUsers.delete(socket.id);
         io.emit("system_message", { content: `${socket.data.username} left the chat` });
         io.emit("user_list", Array.from(onlineUsers.values()));
      }
      console.log("Client disconnected:", socket.id);
    });
  });

  return httpServer;
}
