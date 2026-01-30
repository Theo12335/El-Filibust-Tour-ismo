"use client";

import { motion } from "framer-motion";
import { User, Feather } from "lucide-react";
import { ChatMessage as ChatMessageType } from "@/types";

interface ChatMessageProps {
  message: ChatMessageType;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser ? "bg-burgundy" : "bg-gold-accent"
        }`}
      >
        {isUser ? (
          <User size={16} className="text-sepia-light" />
        ) : (
          <Feather size={16} className="text-sepia-dark" />
        )}
      </div>

      {/* Message Bubble */}
      <div
        className={`max-w-[80%] px-4 py-3 ${
          isUser ? "chat-bubble-user" : "chat-bubble-assistant"
        }`}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap">
          {message.content}
        </p>
        <p
          className={`text-xs mt-1 ${
            isUser ? "text-sepia-light/60" : "text-sepia-dark/50"
          }`}
        >
          {message.timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>
    </motion.div>
  );
}

// Typing indicator component
export function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-3"
    >
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gold-accent flex items-center justify-center">
        <Feather size={16} className="text-sepia-dark" />
      </div>
      <div className="chat-bubble-assistant px-4 py-3">
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-2 h-2 bg-gold-accent rounded-full"
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// Streaming message that updates as content arrives
export function StreamingMessage({ content }: { content: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-3"
    >
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gold-accent flex items-center justify-center">
        <Feather size={16} className="text-sepia-dark" />
      </div>
      <div className="chat-bubble-assistant px-4 py-3 max-w-[80%]">
        <p className="text-sm leading-relaxed whitespace-pre-wrap">
          {content}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
            className="inline-block w-2 h-4 bg-gold-accent ml-1 align-middle"
          />
        </p>
      </div>
    </motion.div>
  );
}
