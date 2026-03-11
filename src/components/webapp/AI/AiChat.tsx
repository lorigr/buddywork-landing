"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, Sparkles, User, X, Eraser } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { processSystemMessage } from "./utils";
import { useSession } from "next-auth/react";
import { useState, useRef, useEffect, useContext } from "react";
import { LanguageContext } from "@/components/language-provider";

type Message = {
  content: string;
  role: "user" | "assistant";
  timestamp: Date;
};

interface AiChatProps {
  onClose?: () => void;
}

export default function AiChat({ onClose }: AiChatProps) {
  const { translations, language } = useContext(LanguageContext);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState("");
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);
  const [isDeletingHistory, setIsDeletingHistory] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const session = useSession();

  const exampleQuestions: Record<"it" | "en", string[]> = {
    it: [
      "Com'è cambiata l'ansia nel dipartimento IT?",
      "Che cos'è l'ansia?",
      "Genera un grafico che confronta l'ansia tra i dipartimenti",
      "Cosa significa engagement all'80%?",
    ],
    en: [
      "How has anxiety changed in the IT department?",
      "What is anxiety?",
      "Generate a chart comparing anxiety across departments",
      "What does 80% engagement mean?",
    ],
  };

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, streamingMessage]);

  useEffect(() => {
    // Load chat history when component mounts
    const fetchChatHistory = async () => {
      setIsLoadingHistory(true);
      try {
        const response = await fetch("/api/AI/getChatHistory?source=admin");

        if (!response.ok) {
          throw new Error("Failed to fetch chat history");
        }

        const data = await response.json();

        if (data.messages && data.messages.length > 0) {
          const formattedMessages = data.messages.map((msg: any) => ({
            content: msg.content,
            role: msg.type === "human" ? "user" : "assistant",
            timestamp: new Date(),
          }));

          setMessages(formattedMessages);
        }
      } catch (error) {
        console.error("Error fetching chat history:", error);
      } finally {
        setIsLoadingHistory(false);
      }
    };

    fetchChatHistory();
  }, []);

  // Using server API route with streaming response
  async function queryStream(data: { question: string }) {
    const message = data.question;
    const date = new Date();
    const formattedDate = `${date.getDate().toString().padStart(2, "0")}_${(
      date.getMonth() + 1
    )
      .toString()
      .padStart(2, "0")}_${date.getFullYear()}`;
    const session_id = `${session.data?.user._id || Math.random().toString(36).substring(2, 15)}_${formattedDate}`;
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question: message,
        sessionId: session_id,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to fetch from chat API");
    }

    if (!response.body) {
      throw new Error("Response body is null");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let done = false;
    let accumulatedText = "";

    while (!done) {
      const { value, done: doneReading } = await reader.read();
      done = doneReading;
      if (value) {
        const chunkText = decoder.decode(value, { stream: true });
        accumulatedText += chunkText;
        setStreamingMessage(accumulatedText);
      }
    }

    return accumulatedText;
  }

  const handleSendMessage = async (messageText: string = input) => {
    const textToSend = messageText.trim();
    if (!textToSend) return;

    const newUserMessage: Message = {
      content: textToSend,
      role: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInput("");
    setIsLoading(true);
    setStreamingMessage("");

    try {
      const fullResponse = await queryStream({ question: textToSend });

      const newAssistantMessage: Message = {
        content:
          fullResponse || "Purtroppo non ho potuto elaborare la richiesta.",
        role: "assistant",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, newAssistantMessage]);
    } catch (error) {
      console.error("Error querying AI:", error);

      const errorMessage: Message = {
        content: "Scusa, non ho potuto elaborare la richiesta.",
        role: "assistant",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setStreamingMessage("");
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleClearHistory = async () => {
    if (isDeletingHistory || isLoading) return;

    setIsDeletingHistory(true);
    try {
      const response = await fetch("/api/AI/deleteChatHistory?source=admin", {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to clear chat history");
      }

      // Clear the messages in the UI
      setMessages([]);
    } catch (error) {
      console.error("Error clearing chat history:", error);
    } finally {
      setIsDeletingHistory(false);
    }
  };

  return (
    <Card className="flex h-[600px] max-h-[90vh] w-full flex-col overflow-hidden rounded-xl border-none bg-background/[0.85] shadow-[-5px_-3px_21px_5px_rgba(87,_204,_153,_0.1)] backdrop-blur-xl lg:h-[1000px]">
      <div
        className="absolute -left-20 top-0 -mt-10 h-[450px] w-96 -translate-y-1/2 rounded-full bg-primary opacity-20 blur-2xl lg:h-3/4 lg:w-3/4"
        aria-hidden="true"
      />
      <div className="flex items-center justify-between p-3 pb-1 font-medium text-white">
        <div className="flex items-center gap-2">
          <Sparkles size={20} className="animate-pulse" />
          <span className="ml-2 text-lg font-black lg:text-xl">Welbemo AI</span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full text-white transition-all hover:bg-white/20 hover:text-white"
            onClick={handleClearHistory}
            disabled={isDeletingHistory || isLoading || messages.length === 0}
          >
            {isDeletingHistory ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-t-transparent" />
            ) : (
              <Eraser size={18} />
            )}
          </Button>
          {onClose && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full text-white transition-all hover:bg-white/20 hover:text-white"
              onClick={onClose}
            >
              <X size={18} />
            </Button>
          )}
        </div>
      </div>

      <ScrollArea
        className="flex-1 p-4 pb-0 pt-0"
        ref={scrollAreaRef}
        scrollHideDelay={100}
      >
        {isLoadingHistory ? (
          <div className="flex h-full flex-col items-center justify-center">
            <div className="flex flex-col items-center justify-center space-y-4 pt-20">
              <Image
                width={60}
                height={60}
                src="/loading.gif"
                alt="Loading history..."
                priority={true}
                className="h-16 w-16"
              />
              <p className=" text-lg font-medium text-base-content/70">
                {translations.loading_conversation}
              </p>
            </div>
          </div>
        ) : messages.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex h-full flex-col items-center gap-6 text-base-content/70"
          >
            <div className="flex flex-col items-center">
              <p className="mb-1 mt-3 text-lg font-black text-base-content/[0.7] md:text-xl lg:mb-5 lg:mt-14 lg:text-3xl">
                {translations.ai_intro_title}
              </p>
            </div>
            <div className="grid max-w-md grid-cols-1 gap-2">
              {exampleQuestions[language as "it" | "en"].map(
                (question, index) => (
                  <div
                    key={index}
                    className="text-md relative justify-start overflow-hidden text-ellipsis rounded-2xl bg-card px-4 py-4 text-left font-medium text-base-content transition-all duration-500 hover:border-primary/30 hover:bg-primary/[0.5] hover:text-base-content lg:py-6 lg:text-lg"
                    onClick={() => handleSendMessage(question)}
                  >
                    <div
                      className={`absolute -left-7 top-3/4 h-36 w-36 -translate-y-1/2 rounded-full ${
                        index % 2 === 0 ? "bg-primary" : "bg-secondary"
                      } opacity-[0.15] blur-2xl transition-opacity duration-300 group-hover:opacity-70 lg:h-48 lg:w-48`}
                      aria-hidden="true"
                    />
                    {question}
                  </div>
                ),
              )}
            </div>
            <div className="mt-5 flex items-center gap-2 text-center text-sm lg:mt-16">
              <p className="font-light text-base-content/[0.7]">
                {translations.ai_beta_warning}
              </p>
            </div>
          </motion.div>
        ) : (
          <div className="space-y-6 py-2">
            {messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[98%] rounded-2xl px-5 py-3 shadow-sm lg:max-w-[85%] ${
                    message.role === "user"
                      ? "rounded-tr-sm bg-primary text-white"
                      : "rounded-tl-sm bg-card/[0.7] text-base-content backdrop-blur-xl"
                  }`}
                >
                  <div className="mb-1.5 flex items-center gap-2">
                    {message.role === "assistant" ? (
                      <Bot size={16} className="text-primary" />
                    ) : (
                      <User size={16} />
                    )}
                    <span className="text-xs font-medium opacity-60">
                      {message.timestamp.toLocaleTimeString("it-IT", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: false,
                      })}
                    </span>
                  </div>
                  {message.role === "assistant" ? (
                    <div className="prose prose-sm max-w-none dark:prose-invert prose-headings:text-primary prose-p:leading-relaxed prose-p:text-white prose-strong:text-white prose-pre:p-0 prose-li:text-white lg:text-lg">
                      {processSystemMessage(
                        message.content,
                        translations.plotting_graph,
                        translations.download_image,
                      )}
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap leading-relaxed lg:text-lg">
                      {message.content}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}

            {streamingMessage && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="flex justify-start"
              >
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-card/[0.7] px-5 py-3 text-base-content shadow-sm backdrop-blur-xl">
                  <div className="mb-1.5 flex items-center gap-2">
                    <Bot size={16} className="text-primary" />
                    <span className="text-xs font-medium opacity-60">
                      {new Date().toLocaleTimeString("it-IT", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: false,
                      })}
                    </span>
                  </div>
                  <div className="prose prose-sm max-w-none dark:prose-invert prose-headings:text-primary prose-p:leading-relaxed prose-p:text-white prose-strong:text-white prose-pre:p-0 prose-li:text-white lg:text-lg">
                    {processSystemMessage(
                      streamingMessage,
                      translations.plotting_graph,
                      translations.download_image,
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {isLoading && !streamingMessage && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="flex justify-start"
              >
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-base-100 px-5 py-3 text-base-content shadow-sm">
                  <div className="mb-2 flex items-center gap-2">
                    <Bot size={16} className="text-primary" />
                    <span className="text-xs font-medium opacity-60">
                      Welbemo AI
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1.5">
                      <Image
                        width={40}
                        height={40}
                        src="/loading.gif"
                        alt="Loading..."
                        priority={true}
                        className="z-50 ml-3 h-12 w-12 md:h-14 md:w-14 lg:h-16 lg:w-16"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </ScrollArea>

      <div className="border-t border-base-content/5 bg-base-100/[0.5] p-4 backdrop-blur-xl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={translations.write_message_placeholder}
            className="flex-1 rounded-full border-base-content/10 bg-base-100 py-6 pl-5 pr-12 text-base-content placeholder:text-base-content/50 focus-visible:ring-primary/30"
            disabled={isLoading || isLoadingHistory}
          />
          <Button
            type="submit"
            size="icon"
            disabled={isLoading || !input.trim() || isLoadingHistory}
            className="absolute right-6 rounded-full bg-primary p-2 text-white hover:bg-primary/90"
          >
            <Send size={18} />
          </Button>
        </form>
      </div>
    </Card>
  );
}
