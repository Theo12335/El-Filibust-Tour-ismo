"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { ChatMessage as ChatMessageType } from "@/types";

interface ChatMessageProps {
  message: ChatMessageType;
}

// Animated Rizal avatar component
function RizalAvatar({ isAnimating = false }: { isAnimating?: boolean }) {
  return (
    <div className="relative flex-shrink-0 w-10 h-10">
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full bg-gold-accent/30 blur-sm"
        animate={isAnimating ? { scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] } : {}}
        transition={{ duration: 1.5, repeat: Infinity }}
      />

      {/* Avatar circle */}
      <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-gold-accent to-gold-dark flex items-center justify-center overflow-hidden border-2 border-gold-accent/50">
        {/* Rizal silhouette/portrait */}
        <svg viewBox="0 0 40 40" className="w-8 h-8 text-sepia-dark">
          {/* Simple stylized Rizal profile */}
          <ellipse cx="20" cy="16" rx="8" ry="9" fill="currentColor" opacity="0.9" />
          <ellipse cx="20" cy="38" rx="12" ry="10" fill="currentColor" opacity="0.8" />
          {/* Hair detail */}
          <path d="M12 12 Q15 8 20 9 Q25 8 28 12" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.6" />
        </svg>

        {/* Quill pen animation overlay */}
        <motion.div
          className="absolute bottom-0 right-0 w-4 h-4"
          animate={isAnimating ? { rotate: [-5, 5, -5], y: [0, -1, 0] } : {}}
          transition={{ duration: 0.5, repeat: Infinity }}
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-burgundy">
            <path
              d="M20 4L4 20L2 22L4 20L8 19L20 7V4Z"
              fill="currentColor"
            />
            <path
              d="M20 4L16 8"
              stroke="white"
              strokeWidth="1"
              opacity="0.5"
            />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, x: isUser ? 10 : -10 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      {/* Avatar */}
      {isUser ? (
        <motion.div
          className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-burgundy to-burgundy-dark flex items-center justify-center border-2 border-burgundy/50"
          whileHover={{ scale: 1.1 }}
        >
          <User size={18} className="text-sepia-light" />
        </motion.div>
      ) : (
        <RizalAvatar />
      )}

      {/* Message Bubble */}
      <motion.div
        className={`max-w-[80%] px-4 py-3 relative ${
          isUser ? "chat-bubble-user" : "chat-bubble-assistant"
        }`}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 400 }}
      >
        {/* Decorative corner for assistant messages */}
        {!isUser && (
          <div className="absolute -top-1 -left-1 w-3 h-3 opacity-30">
            <svg viewBox="0 0 12 12" className="w-full h-full text-gold-accent">
              <path d="M0 0 L12 0 L0 12 Z" fill="currentColor" />
            </svg>
          </div>
        )}

        <div className={`text-sm leading-relaxed prose prose-sm max-w-none [&>p]:mb-2 [&>p:last-child]:mb-0 [&>ul]:my-2 [&>ol]:my-2 ${
          isUser
            ? "text-white [&_*]:text-white [&_strong]:text-gold-accent [&_strong]:font-bold [&_em]:text-sepia-light/90"
            : "prose-sepia [&_strong]:text-burgundy [&_strong]:font-bold [&_em]:text-sepia-dark/90"
        }`}>
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </div>

        <div className={`flex items-center gap-2 mt-1.5 ${isUser ? "justify-end" : "justify-start"}`}>
          <p
            className={`text-xs ${
              isUser ? "text-sepia-light/60" : "text-sepia-dark/50"
            }`}
          >
            {message.timestamp.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
          {/* Small quill icon for assistant */}
          {!isUser && (
            <svg viewBox="0 0 16 16" className="w-3 h-3 text-gold-accent/50">
              <path d="M14 2L2 14L1 15L2 14L4 13L14 3V2Z" fill="currentColor" />
            </svg>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// Animated Rizal avatar for typing/streaming (with writing animation)
function WritingRizalAvatar() {
  return (
    <div className="relative flex-shrink-0 w-10 h-10">
      {/* Pulsing glow */}
      <motion.div
        className="absolute inset-0 rounded-full bg-gold-accent/40 blur-sm"
        animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 1, repeat: Infinity }}
      />

      {/* Avatar */}
      <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-gold-accent to-gold-dark flex items-center justify-center overflow-hidden border-2 border-gold-accent/50">
        <svg viewBox="0 0 40 40" className="w-8 h-8 text-sepia-dark">
          <ellipse cx="20" cy="16" rx="8" ry="9" fill="currentColor" opacity="0.9" />
          <ellipse cx="20" cy="38" rx="12" ry="10" fill="currentColor" opacity="0.8" />
          <path d="M12 12 Q15 8 20 9 Q25 8 28 12" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.6" />
        </svg>

        {/* Animated quill */}
        <motion.div
          className="absolute bottom-0 right-0 w-5 h-5"
          animate={{ rotate: [-10, 10, -10], y: [0, -2, 0], x: [0, 1, 0] }}
          transition={{ duration: 0.4, repeat: Infinity }}
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-burgundy drop-shadow-sm">
            <path d="M20 4L4 20L2 22L4 20L8 19L20 7V4Z" fill="currentColor" />
            <path d="M20 4L16 8" stroke="white" strokeWidth="1.5" opacity="0.6" />
          </svg>
        </motion.div>
      </div>

      {/* Ink dots animation */}
      <motion.div
        className="absolute -bottom-1 right-0 w-1.5 h-1.5 rounded-full bg-burgundy"
        animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5], y: [0, 3, 6] }}
        transition={{ duration: 0.8, repeat: Infinity }}
      />
    </div>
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
      <WritingRizalAvatar />
      <motion.div
        className="chat-bubble-assistant px-4 py-3 relative overflow-hidden"
        animate={{ boxShadow: ["0 0 0 rgba(201,162,39,0)", "0 0 10px rgba(201,162,39,0.3)", "0 0 0 rgba(201,162,39,0)"] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-accent/10 to-transparent"
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />

        <div className="flex items-center gap-2 relative z-10">
          {/* Quill writing animation */}
          <motion.span
            className="text-gold-accent text-sm italic"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            Pepe is writing
          </motion.span>
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="w-1.5 h-1.5 bg-gold-accent rounded-full"
                animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>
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
      <WritingRizalAvatar />
      <motion.div
        className="chat-bubble-assistant px-4 py-3 max-w-[80%] relative"
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
      >
        {/* Decorative corner */}
        <div className="absolute -top-1 -left-1 w-3 h-3 opacity-30">
          <svg viewBox="0 0 12 12" className="w-full h-full text-gold-accent">
            <path d="M0 0 L12 0 L0 12 Z" fill="currentColor" />
          </svg>
        </div>

        <div className="text-sm leading-relaxed prose prose-sm prose-sepia max-w-none [&>p]:mb-2 [&>p:last-child]:mb-0 [&>ul]:my-2 [&>ol]:my-2 [&_strong]:text-burgundy [&_strong]:font-bold [&_em]:text-sepia-dark/90">
          <ReactMarkdown>{content}</ReactMarkdown>
          {/* Vintage cursor */}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.4, repeat: Infinity }}
            className="inline-block ml-0.5 align-middle"
          >
            <svg viewBox="0 0 8 16" className="w-2 h-4 text-gold-accent">
              <rect x="0" y="0" width="2" height="16" fill="currentColor" />
              <path d="M2 0 L8 4 L2 8 Z" fill="currentColor" opacity="0.6" />
            </svg>
          </motion.span>
        </div>
      </motion.div>
    </motion.div>
  );
}
