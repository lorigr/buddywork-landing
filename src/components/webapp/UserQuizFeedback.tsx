import React, { useContext, useState } from "react";
import { Button } from "@/components/ui/button";
import { ThumbsUp, ThumbsDown, X } from "lucide-react";
import { quizFeedbackSubmit } from "@/fetch/feedbackFetch";
import { LanguageContext } from "../language-provider";

export default function UserQuizFeedback({ userQuiz }: { userQuiz: UserQuiz }) {
  const { translations } = useContext(LanguageContext);
  const [feedback, setFeedback] = useState<1 | -1 | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hidden, setHidden] = useState(false);

  const handleFeedback = async (value: 1 | -1) => {
    if (isSubmitted) return;
    if (!userQuiz.user_id || !userQuiz.quiz_name) {
      console.error("Missing user_id or quiz_name for userQuiz");
      setHidden(true);
      return;
    }
    setFeedback(value);

    // Here you would typically make an API call to save the feedback
    try {
      quizFeedbackSubmit(userQuiz.quiz_name, value).then((res) => {
        if (res?.status === 200) {
          setIsSubmitted(true);
        } else {
          setIsSubmitted(false);
          setFeedback(null);
        }
      });
    } catch (error) {
      setIsSubmitted(false);
      setFeedback(null);
      console.error("Failed to save feedback:", error);
    }
  };

  const onClose = () => {
    setHidden(true);
  };

  return (
    <>
      {!hidden && (
        <>
          {!isSubmitted && (
            <div className="motion-preset-fade-md relative mb-5 mt-10 w-full max-w-2xl space-y-2 rounded-xl bg-card/[0.2] px-3 py-5">
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 bg-transparent text-base-content/[0.6]"
                onClick={onClose}
              >
                <X className="h-4 w-4" />
              </Button>
              <h3 className="text-2xl font-bold text-secondary lg:text-3xl">
                {translations.quiz_feedback_title}
              </h3>
              <p className="text-md mt-0 pb-5 pt-0 text-center text-base-content/80">
                {translations.quiz_feedback_description}
              </p>
              <div className="mx-auto flex w-full items-center justify-center gap-4 text-center">
                <Button
                  variant={feedback === -1 ? "default" : "outline"}
                  size="lg"
                  onClick={() => handleFeedback(-1)}
                  disabled={isSubmitted}
                  className="flex items-center gap-2"
                >
                  <ThumbsDown
                    className={
                      feedback === -1 ? "text-secondary" : "text-base-content"
                    }
                    size={24}
                  />
                </Button>
                <Button
                  variant={feedback === 1 ? "default" : "outline"}
                  size="lg"
                  onClick={() => handleFeedback(1)}
                  disabled={isSubmitted}
                  className="flex items-center gap-2"
                >
                  <ThumbsUp
                    className={
                      feedback === 1 ? "text-secondary" : "text-base-content"
                    }
                    size={24}
                  />
                </Button>
              </div>
            </div>
          )}
          {isSubmitted && (
            <div className="motion-preset-confetti relative mt-4 space-y-2 rounded-xl bg-card/[0.2] px-3 py-5">
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-2"
                onClick={onClose}
              >
                <X className="h-4 w-4" />
              </Button>
              <h3 className="text-2xl font-bold text-secondary">
                {translations.quiz_feedback_thanks}
              </h3>
              <p className="text-md mt-0 pb-5 pt-0 text-left text-base-content/80">
                {feedback === 1
                  ? translations.quiz_feedback_positive
                  : translations.quiz_feedback_negative}
              </p>
            </div>
          )}
        </>
      )}
    </>
  );
}
