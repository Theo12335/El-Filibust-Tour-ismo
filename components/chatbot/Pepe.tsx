"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Feather, Trash2, Minimize2 } from "lucide-react";
import { useChatStore } from "@/store/chatStore";
import ChatMessage, { TypingIndicator, StreamingMessage } from "./ChatMessage";
import ChatInput from "./ChatInput";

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

  return (
    <>
      {/* Chat Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleChat}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-burgundy text-sepia-light shadow-vintage-lg flex items-center justify-center group"
            aria-label="Open chat with Pepe"
          >
            <MessageCircle size={24} />
            {/* Pulse effect */}
            <span className="absolute inset-0 rounded-full bg-gold-accent animate-ping opacity-20" />

            {/* Tooltip */}
            <span className="absolute right-full mr-3 px-3 py-1.5 bg-sepia-dark text-sepia-light text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
              Chat with Pepe
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[90vw] max-w-md h-[70vh] max-h-[600px] flex flex-col bg-parchment rounded-2xl shadow-vintage-lg overflow-hidden border border-gold-accent/20"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-burgundy text-sepia-light">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold-accent flex items-center justify-center">
                  <Feather size={20} className="text-sepia-dark" />
                </div>
                <div>
                  <h3 className="font-display font-bold">Pepe</h3>
                  <p className="text-xs text-sepia-light/70">
                    Chat with Jose Rizal
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={clearMessages}
                  className="p-2 hover:bg-sepia-light/10 rounded-lg transition-colors"
                  aria-label="Clear chat"
                  title="Clear chat"
                >
                  <Trash2 size={18} />
                </button>
                <button
                  onClick={toggleChat}
                  className="p-2 hover:bg-sepia-light/10 rounded-lg transition-colors"
                  aria-label="Close chat"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto p-4 space-y-4"
            >
              {/* Welcome Message */}
              {messages.length === 0 && !isStreaming && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-gold-accent/20 flex items-center justify-center mx-auto mb-4">
                    <Feather size={32} className="text-gold-accent" />
                  </div>
                  <h4 className="font-display text-lg font-bold text-burgundy mb-2">
                    Magandang araw, kaibigan!
                  </h4>
                  <p className="text-sm text-sepia-dark/80 max-w-xs mx-auto">
                    I am Pepe—that is what my family calls me. Ask me about my
                    travels, my writings, or the places I visited during my time
                    abroad.
                  </p>
                  <div className="mt-4 space-y-2">
                    <p className="text-xs text-sepia-dark/60">Try asking:</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {[
                        "Tell me about Berlin",
                        "Why did you write Noli?",
                        "Who was O-Sei-San?",
                      ].map((suggestion) => (
                        <button
                          key={suggestion}
                          onClick={() => handleSendMessage(suggestion)}
                          className="text-xs px-3 py-1.5 bg-sepia-light rounded-full text-sepia-dark hover:bg-gold-accent/20 transition-colors"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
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
