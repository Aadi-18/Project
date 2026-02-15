import { useState, useRef, useEffect } from "react";
import { SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ChatInputProps {
  onSend: (content: string) => void;
  disabled?: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSend(message.trim());
      setMessage("");
    }
  };

  useEffect(() => {
    if (!disabled) {
      inputRef.current?.focus();
    }
  }, [disabled]);

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 md:p-6 bg-card/80 backdrop-blur-lg border-t sticky bottom-0 z-10"
    >
      <div className="max-w-4xl mx-auto relative flex items-center gap-3">
        <Input
          ref={inputRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          disabled={disabled}
          className="pr-12 py-6 rounded-full border-border/60 bg-background shadow-inner focus-visible:ring-offset-2 focus-visible:ring-primary/20 transition-all text-base"
        />
        <Button
          type="submit"
          size="icon"
          disabled={!message.trim() || disabled}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full w-10 h-10 shadow-lg hover:shadow-primary/25 hover:scale-105 active:scale-95 transition-all duration-200"
        >
          <SendHorizontal className="w-5 h-5 ml-0.5" />
          <span className="sr-only">Send</span>
        </Button>
      </div>
    </form>
  );
}
