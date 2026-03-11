"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Phone, PhoneOff, Mic, MicOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

type CallState = "idle" | "connecting" | "dialing" | "active" | "ended";
type AudioState = "recording" | "processing" | "playing" | "idle";

type Message = {
  content: string;
  role: "user" | "assistant";
  timestamp: Date;
};

type PhoneCallSimulationProps = {
  addMessage: (message: Message) => void;
  isLoading: boolean;
};

export function PhoneCallSimulation({
  addMessage,
  isLoading,
}: PhoneCallSimulationProps) {
  const [showCallDialog, setShowCallDialog] = useState(false);
  const [callState, setCallState] = useState<CallState>("idle");
  const [audioState, setAudioState] = useState<AudioState>("idle");
  const [callTimer, setCallTimer] = useState(0);
  const [transcribedText, setTranscribedText] = useState("");
  const [responseText, setResponseText] = useState("");

  // Refs for audio handling
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioElementRef = useRef<HTMLAudioElement | null>(null);
  const introAudioRef = useRef<HTMLAudioElement | null>(null);
  const waitingAudioRef = useRef<HTMLAudioElement | null>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const dialAudioRef = useRef<HTMLAudioElement | null>(null);

  // Phone call timer effect
  useEffect(() => {
    if (callState === "active") {
      timerIntervalRef.current = setInterval(() => {
        setCallTimer((prev) => prev + 1);
      }, 1000);
    }

    return () => cleanupTimer();
  }, [callState]);

  // Play dial tone when dialing
  useEffect(() => {
    if (callState === "dialing" && dialAudioRef.current) {
      dialAudioRef.current.src = "/AI/dial.mp3";
      setAudioState("playing");
      dialAudioRef.current.play().catch((error) => {
        console.error("Error playing dial audio", error);
        setAudioState("idle");
      });
      dialAudioRef.current.onended = () => {
        setCallState("active");
      };
    }
  }, [callState]);

  // Play intro audio when call becomes active
  useEffect(() => {
    if (callState === "active" && introAudioRef.current) {
      const intros = [
        "/AI/call_intros/intro_01.mp3",
        "/AI/call_intros/intro_02.mp3",
        "/AI/call_intros/intro_03.mp3",
      ];
      const randomSrc = intros[Math.floor(Math.random() * intros.length)];
      introAudioRef.current.src = randomSrc;
      setAudioState("playing");
      introAudioRef.current.play().catch((error) => {
        console.error("Error playing intro audio", error);
        setAudioState("idle");
      });
      introAudioRef.current.onended = () => {
        setAudioState("idle");
      };
    }
  }, [callState]);

  // Play waiting music when processing
  useEffect(() => {
    if (audioState === "processing" && waitingAudioRef.current) {
      waitingAudioRef.current.src = "/AI/waiting_music.mp3";
      waitingAudioRef.current.loop = true;
      waitingAudioRef.current.play().catch((error) => {
        console.error("Error playing waiting music:", error);
      });
    } else if (waitingAudioRef.current) {
      waitingAudioRef.current.pause();
      waitingAudioRef.current.currentTime = 0;
    }
  }, [audioState]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      stopRecording();
      cleanupTimer();
    };
  }, []);

  // Format call timer to mm:ss
  const formatCallTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  // Clean up timer interval
  const cleanupTimer = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  };

  // Handle starting a phone call
  const startCall = async () => {
    setCallState("connecting");
    setShowCallDialog(true);
    setCallTimer(0);

    // Simulate connection time then start dialing
    setTimeout(() => {
      setCallState("dialing");
    }, 1500);
  };

  // Handle ending a phone call
  const endCall = () => {
    stopRecording();
    cleanupTimer();
    setCallState("ended");

    // Add a small delay before closing the dialog
    setTimeout(() => {
      setShowCallDialog(false);
      setCallState("idle");
      setAudioState("idle");
      setTranscribedText("");
      setResponseText("");
      setCallTimer(0);
    }, 1000);
  };

  // Start recording audio
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const options = { mimeType: "audio/webm" };
      const mediaRecorder = new MediaRecorder(stream, options);

      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = handleAudioData;

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorderRef.current.start();

      setAudioState("recording");
    } catch (error) {
      console.error("Error starting recording:", error);
      setAudioState("idle");
    }
  };

  // Stop recording audio
  const stopRecording = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();

      // Stop all tracks in the stream
      mediaRecorderRef.current.stream.getTracks().forEach((track) => {
        track.stop();
      });
    }
  };

  // Handle the recorded audio data
  const handleAudioData = async () => {
    if (audioChunksRef.current.length === 0) {
      setAudioState("idle");
      return;
    }

    setAudioState("processing");

    try {
      const recordedAudioBlob = new Blob(audioChunksRef.current, {
        type: "audio/webm",
      });
      const formData = new FormData();
      formData.append("audio", recordedAudioBlob);

      const response = await fetch("/api/AI/phoneCallSimulation", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      // Get transcription and response text from headers
      const transcription = response.headers.get("X-Transcription") || "";
      const responseTextContent = response.headers.get("X-Response-Text") || "";

      setTranscribedText(transcription);
      setResponseText(responseTextContent);

      // Process audio response
      const audioBuffer = await response.arrayBuffer();
      const responseAudioBlob = new Blob([audioBuffer], { type: "audio/mpeg" });
      const audioUrl = URL.createObjectURL(responseAudioBlob);

      // Add both messages to the chat history with sanitized text
      if (transcription) {
        addMessage({
          content: transcription,
          role: "user",
          timestamp: new Date(),
        });
      }

      if (responseTextContent) {
        addMessage({
          content: responseTextContent,
          role: "assistant",
          timestamp: new Date(),
        });
      }

      // Play the audio response
      if (audioElementRef.current) {
        audioElementRef.current.src = audioUrl;
        audioElementRef.current.onloadedmetadata = () => {
          if (audioElementRef.current) {
            audioElementRef.current.play().catch((error) => {
              console.error("Error playing audio:", error);
              setAudioState("idle");
            });
            setAudioState("playing");
          }
        };

        audioElementRef.current.onended = () => {
          setAudioState("idle");
          URL.revokeObjectURL(audioUrl);
        };

        audioElementRef.current.onerror = () => {
          console.error("Audio playback error");
          setAudioState("idle");
          URL.revokeObjectURL(audioUrl);
        };
      }
    } catch (error) {
      console.error("Error processing audio:", error);
      setAudioState("idle");
    }

    // Clean up audio chunks
    audioChunksRef.current = [];
  };

  // Toggle recording
  const toggleRecording = () => {
    if (audioState === "recording") {
      stopRecording();
    } else if (audioState === "idle") {
      startRecording();
    }
  };

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="rounded-full bg-transparent hover:bg-primary/20"
        onClick={startCall}
        disabled={showCallDialog || isLoading}
      >
        <Phone size={20} className="text-base-content" />
      </Button>

      <Dialog open={showCallDialog} onOpenChange={setShowCallDialog}>
        <DialogContent
          className="max-w-[95%] rounded-2xl p-0 sm:max-w-md md:max-w-lg"
          onInteractOutside={(e) => e.preventDefault()}
        >
          <div className="rounded-t-2xl bg-primary p-6 text-center text-base-content">
            <DialogTitle className="mb-2 text-2xl font-bold">
              Chiamata con Welby
            </DialogTitle>

            <div className="mt-4 flex justify-center">
              <Avatar className="h-24 w-24 border-4 border-white bg-white">
                <Image
                  src="/AI/mascotte.png"
                  alt="Welby"
                  width={96}
                  height={96}
                  className="h-full w-full object-cover"
                />
              </Avatar>
            </div>

            <div className="mt-4 flex flex-col items-center">
              <AnimatePresence mode="wait">
                {callState === "connecting" && (
                  <motion.div
                    key="connecting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-lg"
                  >
                    Connessione in corso...
                  </motion.div>
                )}
                {callState === "dialing" && (
                  <motion.div
                    key="dialing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-lg"
                  >
                    Chiamata in corso
                  </motion.div>
                )}
                {callState === "active" && (
                  <motion.div
                    key="active"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center"
                  >
                    <Badge
                      variant="secondary"
                      className="mb-2 bg-card px-3 py-1 text-sm"
                    >
                      {formatCallTime(callTimer)}
                    </Badge>
                    <div className="text-base">
                      {audioState === "recording"
                        ? "Registrazione in corso..."
                        : audioState === "processing"
                          ? "Ci sto ragionando ..."
                          : audioState === "playing"
                            ? "Welby sta parlando..."
                            : "Premi il microfono per parlare"}
                    </div>
                  </motion.div>
                )}
                {callState === "ended" && (
                  <motion.div
                    key="ended"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-lg"
                  >
                    Chiamata terminata
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="p-6">
            {transcribedText && (
              <div className="mb-4 rounded-lg bg-primary/10 p-3">
                <p className="text-sm font-medium text-base-content/70">
                  Tu hai detto:
                </p>
                <p className="text-base-content">{transcribedText}</p>
              </div>
            )}

            {responseText && (
              <div className="mb-4 rounded-lg bg-primary/20 p-3">
                <p className="text-sm font-medium text-primary/70">
                  Welby ha risposto:
                </p>
                <p className="text-base-content">{responseText}</p>
              </div>
            )}
          </div>

          <div className="flex justify-center gap-4 p-4">
            {callState === "active" && (
              <Button
                onClick={toggleRecording}
                disabled={
                  audioState === "processing" || audioState === "playing"
                }
                size="icon"
                variant={audioState === "recording" ? "destructive" : "outline"}
                className="h-16 w-16 rounded-full bg-transparent text-primary"
              >
                {audioState === "recording" ? (
                  <MicOff className="h-6 w-6 text-primary" />
                ) : (
                  <Mic className="z-50 h-6 w-6 text-base-content" />
                )}
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Hidden audio element for intro track, response playback, and waiting music */}
      <audio ref={introAudioRef} className="hidden" />
      <audio ref={audioElementRef} className="hidden" />
      <audio ref={waitingAudioRef} className="hidden" />
      <audio ref={dialAudioRef} className="hidden" />
    </>
  );
}
