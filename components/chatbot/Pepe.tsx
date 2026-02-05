"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Sparkles, BookOpen, MapPin, Heart } from "lucide-react";
import { useChatStore } from "@/store/chatStore";
import ChatMessage, { TypingIndicator, StreamingMessage } from "./ChatMessage";
import ChatInput from "./ChatInput";

// Fun facts about Rizal that appear in the chat
const funFacts = [
  "Did you know? I could speak 22 languages!",
  "Fun fact: I was only 4'11\" tall, but my ideas were giant!",
  "I wrote my first poem at age 8!",
  "I once made a wooden sculpture of Fr. Guerrico!",
  "My favorite sport was fencing - en garde!",
  "I painted, sculpted, and even did origami!",
];

export default function Pepe() {
  const {
    messages,
    isOpen,
    isLoading,
    error,
    toggleChat,
    addMessage,
    setLoading,
    setError,
    clearMessages,
  } = useChatStore();

  const [streamingContent, setStreamingContent] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, streamingContent]);

  const handleSendMessage = useCallback(
    async (content: string) => {
      // Add user message
      addMessage({ role: "user", content });
      setLoading(true);
      setError(null);
      setStreamingContent("");
      setIsStreaming(true);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: content,
            history: messages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(errorText || "Failed to get response");
        }

        if (!response.body) {
          throw new Error("No response body");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let accumulatedContent = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          accumulatedContent += chunk;
          setStreamingContent(accumulatedContent);
        }

        // Add the complete assistant message
        addMessage({ role: "assistant", content: accumulatedContent });
        setStreamingContent("");
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
        setIsStreaming(false);
      }
    },
    [messages, addMessage, setLoading, setError]
  );

  const [currentFact, setCurrentFact] = useState(0);
  const [showFact, setShowFact] = useState(false);

  // Rotate fun facts
  useEffect(() => {
    if (!isOpen) {
      const factTimer = setInterval(() => {
        setShowFact(true);
        setTimeout(() => setShowFact(false), 3000);
        setCurrentFact((prev) => (prev + 1) % funFacts.length);
      }, 8000);
      return () => clearInterval(factTimer);
    }
  }, [isOpen]);

  return (
    <>
      {/* Chat Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50"
          >
            {/* Fun fact popup */}
            <AnimatePresence>
              {showFact && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.9 }}
                  className="absolute bottom-full right-0 mb-3 w-56 p-3 bg-parchment rounded-xl shadow-vintage-lg border border-gold-accent/30"
                >
                  <div className="flex items-start gap-2">
                    <Sparkles size={14} className="text-gold-accent flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-sepia-dark italic">{funFacts[currentFact]}</p>
                  </div>
                  <div className="absolute bottom-0 right-6 transform translate-y-1/2 rotate-45 w-3 h-3 bg-parchment border-r border-b border-gold-accent/30" />
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleChat}
              className="relative w-16 h-16 rounded-full bg-gradient-to-br from-burgundy to-burgundy-dark text-sepia-light shadow-vintage-lg flex items-center justify-center group overflow-hidden"
              aria-label="Open chat with Pepe"
            >
              {/* Rotating ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-gold-accent/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                style={{
                  borderStyle: "dashed",
                }}
              />

              {/* Rizal silhouette */}
              <div className="relative w-10 h-10">
                <svg viewBox="0 0 40 40" className="w-full h-full text-gold-accent">
                  <ellipse cx="20" cy="16" rx="8" ry="9" fill="currentColor" />
                  <ellipse cx="20" cy="38" rx="12" ry="10" fill="currentColor" />
                  <path d="M12 12 Q15 8 20 9 Q25 8 28 12" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.7" />
                </svg>
                {/* Quill */}
                <motion.div
                  className="absolute -bottom-1 -right-1 w-5 h-5"
                  animate={{ rotate: [-5, 5, -5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-sepia-light">
                    <path d="M20 4L4 20L2 22L4 20L8 19L20 7V4Z" fill="currentColor" />
                  </svg>
                </motion.div>
              </div>

              {/* Pulse effect */}
              <motion.span
                className="absolute inset-0 rounded-full bg-gold-accent"
                animate={{ scale: [1, 1.5, 1.5], opacity: [0.3, 0, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              {/* Sparkles */}
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="absolute w-1 h-1 bg-gold-accent rounded-full"
                  style={{
                    top: `${20 + i * 20}%`,
                    left: `${10 + i * 30}%`,
                  }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.5,
                  }}
                />
              ))}

              {/* Tooltip */}
              <span className="absolute right-full mr-3 px-3 py-2 bg-sepia-dark text-sepia-light text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                <span className="font-display font-bold">Chat with Pepe!</span>
                <span className="block text-xs text-sepia-light/70">Ask me anything~</span>
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[90vw] max-w-md h-[60vh] sm:h-[70vh] max-h-[600px] flex flex-col bg-parchment rounded-2xl shadow-vintage-lg overflow-hidden border-2 border-gold-accent/30"
          >
            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold-accent/50 rounded-tl-2xl pointer-events-none" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-gold-accent/50 rounded-tr-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-gold-accent/50 rounded-bl-2xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold-accent/50 rounded-br-2xl pointer-events-none" />

            {/* Header */}
            <div className="relative flex items-center justify-between px-4 py-3 bg-gradient-to-r from-burgundy via-burgundy-dark to-burgundy text-sepia-light overflow-hidden">
              {/* Animated background pattern */}
              <motion.div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 0L20 10L10 20L0 10Z' fill='%23C9A227' fill-opacity='0.3'/%3E%3C/svg%3E\")",
                  backgroundSize: "20px 20px",
                }}
                animate={{ x: [0, 20], y: [0, 20] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />

              <div className="flex items-center gap-3 relative z-10">
                {/* Animated Avatar */}
                <motion.div
                  className="relative w-12 h-12 rounded-full bg-gradient-to-br from-gold-accent to-gold-dark flex items-center justify-center border-2 border-gold-accent/50 overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                >
                  {/* Rizal silhouette */}
                  <svg viewBox="0 0 40 40" className="w-9 h-9 text-sepia-dark">
                    <ellipse cx="20" cy="16" rx="8" ry="9" fill="currentColor" opacity="0.9" />
                    <ellipse cx="20" cy="38" rx="12" ry="10" fill="currentColor" opacity="0.8" />
                    <path d="M12 12 Q15 8 20 9 Q25 8 28 12" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.6" />
                  </svg>

                  {/* Online indicator */}
                  <motion.div
                    className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-gold-dark"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>

                <div>
                  <h3 className="font-display font-bold text-lg flex items-center gap-2">
                    Pepe
                    <motion.span
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    >
                      <Sparkles size={14} className="text-gold-accent" />
                    </motion.span>
                  </h3>
                  <p className="text-xs text-sepia-light/70 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    Ready to share stories
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 relative z-10">
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 15 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={clearMessages}
                  className="p-2 hover:bg-sepia-light/10 rounded-lg transition-colors"
                  aria-label="Clear chat"
                  title="Start fresh"
                >
                  <Trash2 size={18} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={toggleChat}
                  className="p-2 hover:bg-sepia-light/10 rounded-lg transition-colors"
                  aria-label="Close chat"
                >
                  <X size={20} />
                </motion.button>
              </div>
            </div>

            {/* Messages Area */}
            <div
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 relative"
              style={{
                backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5L35 20H50L38 30L43 45L30 35L17 45L22 30L10 20H25Z' fill='%23C9A227' fill-opacity='0.03'/%3E%3C/svg%3E\")",
              }}
            >
              {/* Welcome Message */}
              {messages.length === 0 && !isStreaming && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-6"
                >
                  {/* Animated avatar */}
                  <motion.div
                    className="relative w-20 h-20 mx-auto mb-4"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    {/* Glow ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-gold-accent/30"
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />

                    <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-gold-accent/30 to-gold-accent/10 flex items-center justify-center border-2 border-gold-accent/40">
                      <svg viewBox="0 0 40 40" className="w-12 h-12 text-gold-accent">
                        <ellipse cx="20" cy="16" rx="8" ry="9" fill="currentColor" />
                        <ellipse cx="20" cy="38" rx="12" ry="10" fill="currentColor" />
                        <path d="M12 12 Q15 8 20 9 Q25 8 28 12" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.7" />
                      </svg>

                      {/* Quill animation */}
                      <motion.div
                        className="absolute bottom-1 right-1 w-6 h-6"
                        animate={{ rotate: [-10, 10, -10] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-burgundy">
                          <path d="M20 4L4 20L2 22L4 20L8 19L20 7V4Z" fill="currentColor" />
                        </svg>
                      </motion.div>
                    </div>

                    {/* Sparkles around avatar */}
                    {[0, 1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2"
                        style={{
                          top: `${10 + (i % 2) * 60}%`,
                          left: `${i < 2 ? -10 : 90}%`,
                        }}
                        animate={{
                          opacity: [0, 1, 0],
                          scale: [0.5, 1, 0.5],
                          rotate: [0, 180, 360],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.5,
                        }}
                      >
                        <Sparkles size={8} className="text-gold-accent" />
                      </motion.div>
                    ))}
                  </motion.div>

                  <motion.h4
                    className="font-display text-xl font-bold text-burgundy mb-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    Magandang araw, kaibigan!
                  </motion.h4>

                  <motion.p
                    className="text-sm text-sepia-dark/80 max-w-xs mx-auto mb-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    I am <span className="font-bold text-burgundy">Pepe</span>—that is what my family calls me.
                  </motion.p>

                  <motion.p
                    className="text-xs text-sepia-dark/60 max-w-xs mx-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    Ask me about my travels, my writings, or the places I visited!
                  </motion.p>

                  {/* Quick topics */}
                  <motion.div
                    className="mt-5 space-y-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <p className="text-xs text-sepia-dark/50 font-medium uppercase tracking-wide">
                      Popular Topics
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { icon: MapPin, text: "Tell me about Berlin", color: "from-blue-500/20 to-blue-600/20" },
                        { icon: BookOpen, text: "Why did you write Noli?", color: "from-purple-500/20 to-purple-600/20" },
                        { icon: Heart, text: "Who was O-Sei-San?", color: "from-pink-500/20 to-pink-600/20" },
                        { icon: Sparkles, text: "Share a fun fact!", color: "from-gold-accent/20 to-gold-dark/20" },
                      ].map((item, idx) => (
                        <motion.button
                          key={item.text}
                          onClick={() => handleSendMessage(item.text)}
                          className={`flex items-center gap-2 px-3 py-2 bg-gradient-to-r ${item.color} rounded-lg text-left hover:shadow-md transition-all group`}
                          whileHover={{ scale: 1.03, x: 3 }}
                          whileTap={{ scale: 0.97 }}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.6 + idx * 0.1 }}
                        >
                          <item.icon size={14} className="text-sepia-dark/70 group-hover:text-burgundy transition-colors" />
                          <span className="text-xs text-sepia-dark group-hover:text-burgundy transition-colors">{item.text}</span>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>

                  {/* Fun fact teaser */}
                  <motion.div
                    className="mt-4 p-3 bg-burgundy/5 rounded-lg border border-burgundy/10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                  >
                    <p className="text-xs text-burgundy/70 italic flex items-center justify-center gap-2">
                      <Sparkles size={12} />
                      {funFacts[Math.floor(Math.random() * funFacts.length)]}
                    </p>
                  </motion.div>
                </motion.div>
              )}

              {/* Messages */}
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}

              {/* Streaming Message */}
              {isStreaming && streamingContent && (
                <StreamingMessage content={streamingContent} />
              )}

              {/* Typing Indicator */}
              {isLoading && !streamingContent && <TypingIndicator />}

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-3 bg-red-100 text-red-700 rounded-lg text-sm text-center"
                >
                  {error}. Please try again.
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <ChatInput
              onSend={handleSendMessage}
              isLoading={isLoading}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
