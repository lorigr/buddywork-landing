"use client";

import { useState, useRef, useEffect, useContext } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { X, CloudRain, Sun, HeartCrack, Eraser, Bot } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { BsFillArrowUpCircleFill } from "react-icons/bs";
import { SiRobotframework } from "react-icons/si";
import { MdEmojiEmotions } from "react-icons/md";
import { PhoneCallSimulation } from "./PhoneCallSimulation";
import { useSession } from "next-auth/react";
import { processUserMessage } from "./utils";
import { LanguageContext } from "@/components/language-provider";

type Message = {
  content: string;
  role: "user" | "assistant";
  timestamp: Date;
};

export default function UserAiChat() {
  const { translations, language } = useContext(LanguageContext);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentStreamingMessage, setCurrentStreamingMessage] = useState("");
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);
  const [isDeletingHistory, setIsDeletingHistory] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState("");
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const session = useSession();

  const exampleQuestions = [
    {
      text: {
        it: "Oggi è stata una giornata difficile",
        en: "Today was a tough day",
      },
      icon: <CloudRain className="h-5 w-5 text-primary" />,
      color: "from-primary/5 to-primary/20",
    },
    {
      text: {
        it: "Oggi è stata una giornata fantastica",
        en: "Today was a fantastic day",
      },
      icon: <Sun className="h-5 w-5 text-primary" />,
      color: "from-primary/10 to-primary/25",
    },
    {
      text: {
        it: "Mi sento un po' giù",
        en: "I'm feeling a bit down",
      },
      icon: <HeartCrack className="h-5 w-5 text-primary" />,
      color: "from-primary/20 to-primary/5",
    },
  ];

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
        const response = await fetch("/api/AI/getChatHistory?source=user");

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

  // Add a new message to the chat
  const addMessage = (message: Message) => {
    setMessages((prev) => [...prev, message]);
  };

  async function queryStream(data: { question: string }) {
    const message = data.question;

    const response = await fetch("/api/AI/userChat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question: message,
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

      // Focus the input after non-streaming response
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    } catch (secondError) {
      console.error("Error in fallback query:", secondError);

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
      const response = await fetch("/api/AI/deleteChatHistory?source=user", {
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
    <>
      <div className="h-full w-full overflow-hidden border-none bg-card pb-20 pt-0">
        <div className="relative left-0 right-0 top-0 z-20 flex items-center justify-between bg-primary px-4 py-3 pb-14">
          {/* Exit, Clear, and Phone Call buttons */}
          <div className="left-3 flex gap-2">
            <Link href="/client">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-transparent hover:bg-primary/20"
              >
                <X size={20} className="text-base-content" />
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full bg-transparent hover:bg-primary/20"
              onClick={handleClearHistory}
              disabled={isDeletingHistory || isLoading || messages.length === 0}
            >
              {isDeletingHistory ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-t-transparent" />
              ) : (
                <Eraser size={20} className="text-base-content" />
              )}
            </Button>

            {/* Phone Call Component */}
            {session.data?.user.role === "S" && (
              <PhoneCallSimulation
                addMessage={addMessage}
                isLoading={isLoading}
              />
            )}
          </div>

          {/* Adding title with current day */}
          <div className="flex flex-col items-center pr-5 lg:pr-8">
            <div className="flex items-center gap-2">
              <Image
                src="/AI/mascotte.png"
                alt="Welby"
                width={28}
                height={28}
                className="-mb-3 h-10 w-10 rounded-full bg-white"
              />
              <h1 className="text-xl font-bold text-base-content md:text-2xl lg:text-3xl">
                Welby
              </h1>
            </div>
            <div className="-mt-1 ml-8 flex items-center gap-1">
              <span className="text-xs text-base-content/70">Online</span>
            </div>
          </div>
        </div>

        <div className="relative z-30 -mt-10 flex-1 rounded-t-[2rem] bg-card p-4 pb-0 pt-2">
          <ScrollArea
            className="z-30"
            ref={scrollAreaRef}
            scrollHideDelay={100}
          >
            {isLoadingHistory ? (
              <div className="flex h-full min-h-[calc(100vh-10rem)] flex-col items-center justify-center">
                <Image
                  width={60}
                  height={60}
                  src="/loading.gif"
                  alt="Loading chat history..."
                  priority={true}
                  className="z-50 h-16 w-16"
                />
              </div>
            ) : messages.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex h-full min-h-[calc(100vh-10rem)] flex-col items-center justify-center gap-6 text-base-content/70"
              >
                <div className="flex flex-col items-center">
                  <p className="mb-1 mt-3 text-lg font-black text-base-content/[0.7] md:text-xl lg:mb-5 lg:mt-14 lg:text-4xl">
                    {translations.ai_intro_title}
                  </p>
                </div>
                <div className="grid w-full max-w-3xl grid-cols-1 gap-3 px-4 sm:grid-cols-2 md:grid-cols-3 md:gap-4">
                  {exampleQuestions.map((question, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className={`relative cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br ${question.color} p-4 text-left shadow-sm transition-all duration-300 hover:border-primary/30 hover:bg-primary/10 hover:shadow-md`}
                      onClick={() =>
                        handleSendMessage(
                          question.text[language as "it" | "en"],
                        )
                      }
                    >
                      <div className="flex items-center gap-3 pb-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-base-100/80 backdrop-blur-sm">
                          {question.icon}
                        </div>
                        <h3 className="text-sm font-medium text-base-content/90 sm:text-base">
                          {translations.try_to_ask}
                        </h3>
                      </div>
                      <p className="text-sm font-medium text-base-content sm:text-base md:text-lg">
                        {question.text[language as "it" | "en"]}
                      </p>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-2 text-center text-sm lg:mt-16">
                  <p className="font-light text-base-content/[0.7]">
                    {translations.ai_beta_warning}
                  </p>
                </div>
              </motion.div>
            ) : (
              <div className="space-y-4 py-2">
                {messages.map((message, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex flex-col ${
                      message.role === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div className="mb-1 flex items-center gap-2 px-2">
                      {message.role === "assistant" ? (
                        <SiRobotframework size={18} className="text-primary" />
                      ) : (
                        <MdEmojiEmotions size={18} className="text-primary" />
                      )}
                      <span className="text-sm font-medium opacity-70">
                        {message.role === "assistant" ? "Welby" : "Tu"}
                      </span>
                    </div>
                    <div
                      className={`max-w-[97%] rounded-2xl px-5 py-3 shadow-sm backdrop-blur-md lg:max-w-[85%] ${
                        message.role === "user"
                          ? "rounded-tr-none bg-primary/[0.6] text-white"
                          : "rounded-tl-none"
                      }`}
                    >
                      <div
                        className={`mb-1.5 flex ${
                          message.role === "assistant"
                            ? "justify-start"
                            : "justify-end"
                        }`}
                      ></div>
                      {message.role === "assistant" ? (
                        <div className="max-w-none dark:prose-invert prose-headings:text-primary prose-p:mb-4 prose-p:leading-relaxed prose-p:text-white prose-strong:text-white prose-pre:p-0 prose-li:text-white lg:text-lg">
                          {processUserMessage(
                            message.content,
                            translations.generating_report,
                          )}
                        </div>
                      ) : (
                        <p className="whitespace-pre-wrap py-2 font-normal leading-tight lg:text-xl">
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
                    <div className="max-w-[97%] rounded-2xl rounded-tl-none bg-card/[0.7] px-5 py-3 text-base-content shadow-sm backdrop-blur-md lg:max-w-[85%]">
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
                      <div className="max-w-none dark:prose-invert prose-headings:text-primary prose-p:leading-relaxed prose-p:text-white prose-strong:text-white prose-pre:p-0 prose-li:text-white lg:text-lg">
                        {processUserMessage(
                          streamingMessage,
                          translations.generating_report,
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
                    <div className="max-w-[97%] rounded-2xl rounded-tl-none bg-card/[0.7] px-5 py-3 text-base-content shadow-sm backdrop-blur-md lg:max-w-[85%]">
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
        </div>
      </div>

      {/* Chat Input */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-card p-3 pb-6 pt-3 backdrop-blur-xl focus-within:pt-[20px] md:focus-within:pt-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className={`flex items-center gap-2 ${
            input.trim() ? "border-none" : "border-none"
          }`}
        >
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={translations.write_message_placeholder}
            className="flex-1 rounded-full border border-primary/[0.5] bg-transparent py-6 pl-5 pr-12 text-base-content placeholder:text-base-content/50 focus:border-primary/20 focus:ring-0 lg:text-xl"
            disabled={isLoading}
          />
          {input && input !== "" && (
            <Button
              type="submit"
              size="icon"
              disabled={isLoading || !input.trim()}
              className="motion-preset-fade-lg absolute right-6 rounded-full bg-transparent p-0 text-primary hover:bg-primary/90"
            >
              <BsFillArrowUpCircleFill size={22} />
            </Button>
          )}
        </form>
      </div>
    </>
  );
}
