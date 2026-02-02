"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { Send, Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  placeholder?: string;
}

const placeholders = [
  "Ask Pepe about his travels...",
  "What was Europe like in your time?",
  "Tell me about your writings...",
  "Share a memory from Japan...",
  "What inspired you to write?",
];

export default function ChatInput({
  onSend,
  isLoading,
}: ChatInputProps) {
  const [message, setMessage] = useState("");
  const [currentPlaceholder, setCurrentPlaceholder] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Rotate placeholders
  useEffect(() => {
    if (!isFocused && !message) {
      const timer = setInterval(() => {
        setCurrentPlaceholder((prev) => (prev + 1) % placeholders.length);
      }, 4000);
      return () => clearInterval(timer);
    }
  }, [isFocused, message]);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    }
  }, [message]);

  const handleSubmit = () => {
    const trimmedMessage = message.trim();
    if (trimmedMessage && !isLoading) {
      onSend(trimmedMessage);
      setMessage("");
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="border-t border-gold-accent/20 p-3 bg-gradient-to-t from-parchment to-parchment/50 relative">
      {/* Decorative quill pattern */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-accent/30 to-transparent" />

      <div className="flex items-end gap-2 relative">
        {/* Input wrapper with decorative border */}
        <motion.div
          className="flex-1 relative"
          animate={isFocused ? { scale: 1.01 } : { scale: 1 }}
        >
          {/* Glow effect when focused */}
          <AnimatePresence>
            {isFocused && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 rounded-xl bg-gold-accent/10 blur-sm -z-10"
              />
            )}
          </AnimatePresence>

          <div className="relative">
            {/* Quill icon inside input */}
            <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <motion.svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-4 h-4 text-sepia-dark/30"
                animate={message ? { rotate: [0, -5, 5, 0] } : {}}
                transition={{ duration: 0.3 }}
              >
                <path d="M20 4L4 20L2 22L4 20L8 19L20 7V4Z" fill="currentColor" />
              </motion.svg>
            </div>

            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={placeholders[currentPlaceholder]}
              disabled={isLoading}
              rows={1}
              className="w-full resize-none bg-sepia-light rounded-xl pl-10 pr-4 py-3 text-sm text-sepia-dark placeholder-sepia-dark/40 focus:outline-none focus:ring-2 focus:ring-gold-accent/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all border border-sepia/20 focus:border-gold-accent/40"
              style={{ maxHeight: "120px" }}
            />
          </div>
        </motion.div>

        {/* Send button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={handleSubmit}
          disabled={!message.trim() || isLoading}
          className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-burgundy to-burgundy-dark text-sepia-light flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transition-all relative overflow-hidden group"
          aria-label="Send message"
        >
          {/* Shine effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.5 }}
          />

          {isLoading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              <Loader2 size={20} />
            </motion.div>
          ) : (
            <motion.div
              className="relative"
              animate={message.trim() ? { x: [0, 2, 0] } : {}}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
            >
              <Send size={20} />
              {/* Sparkle when ready to send */}
              {message.trim() && (
                <motion.div
                  className="absolute -top-1 -right-1"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                >
                  <Sparkles size={10} className="text-gold-accent" />
                </motion.div>
              )}
            </motion.div>
          )}
        </motion.button>
      </div>

      {/* Hint text */}
      <motion.p
        className="text-xs text-sepia-dark/40 mt-2 text-center flex items-center justify-center gap-2"
        animate={{ opacity: isFocused ? 1 : 0.7 }}
      >
        <span className="px-1.5 py-0.5 bg-sepia-dark/10 rounded text-[10px] font-mono">Enter</span>
        <span>to send</span>
        <span className="text-sepia-dark/20">|</span>
        <span className="px-1.5 py-0.5 bg-sepia-dark/10 rounded text-[10px] font-mono">Shift+Enter</span>
        <span>new line</span>
      </motion.p>
    </div>
  );
}
