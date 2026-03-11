import React, { useState, useContext } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import { LanguageContext } from "../language-provider";
import { toast } from "sonner";
import { submitOpenFeedback } from "@/fetch/feedbackFetch";

interface OpenQuizFeedbackProps {
  userQuiz: UserQuiz;
}

export default function OpenQuizFeedback({ userQuiz }: OpenQuizFeedbackProps) {
  const [feedback, setFeedback] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<boolean>(false);
  const { translations } = useContext(LanguageContext);

  const MAX_CHARS = 1000;

  const handleSubmit = async () => {
    if (!feedback.trim()) {
      toast.error(translations.feedback_empty || "Please provide feedback");
      return;
    }

    setIsSubmitting(true);

    const sent = await submitOpenFeedback(feedback, userQuiz.scores);
    console.log("Feedback sent:", sent);
    if (sent?.status === 200) {
      toast.success(translations.feedback_sent || "Feedback sent successfully");
      setFeedback("");
      setFeedbackSubmitted(true);
    }
    if (sent?.status !== 200) {
      toast.error(translations.feedback_error || "Error sending feedback");
    }
    setIsSubmitting(false);
  };

  const handleFeedbackChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const input = e.target.value;
    if (input.length <= MAX_CHARS) {
      setFeedback(input);
    }
  };

  if (feedbackSubmitted) {
    return null;
  }

  return (
    <div className="motion-preset-fade-md relative mb-5 mt-10 w-full max-w-2xl space-y-4 rounded-xl bg-card/[0.2] p-5 shadow-[6px_4px_21px_5px_rgba(87,_204,_153,_0.1)]">
      <h3 className="text-2xl font-bold text-primary">
        {translations.open_feedback_title || "Share Your Thoughts"}
      </h3>
      <p className="text-base-content/80">
        {translations.open_feedback_description ||
          "We value your input! Please share any additional feedback or suggestions."}
      </p>

      <div className="relative">
        <Textarea
          value={feedback}
          onChange={handleFeedbackChange}
          placeholder={
            translations.feedback_placeholder || "Type your feedback here..."
          }
          className="min-h-[120px] bg-base-100 text-base-content"
          maxLength={MAX_CHARS}
        />
      </div>

      <div className="flex justify-between">
        <div className="ml-4 text-right text-xs text-base-content/60">
          {feedback.length}/{MAX_CHARS}
        </div>
        <Button
          onClick={handleSubmit}
          disabled={isSubmitting || !feedback.trim()}
          className="flex items-center gap-2"
        >
          {isSubmitting ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></span>
              {translations.sending || "Sending..."}
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              {translations.send || "Send Feedback"}
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
