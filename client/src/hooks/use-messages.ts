import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { Message } from "@shared/schema";

export function useMessages() {
  return useQuery<Message[]>({
    queryKey: [api.messages.list.path],
    queryFn: async () => {
      const res = await fetch(api.messages.list.path);
      if (!res.ok) throw new Error("Failed to fetch messages");
      // Use the Zod schema from responses to validate, though in a real app strict parsing might be too aggressive if schema evolves
      // For this demo, we trust the array structure
      return await res.json();
    },
  });
}
