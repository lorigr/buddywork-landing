import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useContext, useState } from "react";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ShinyButton from "../ui/shiny-button";
import { LanguageContext } from "../language-provider";
import { showQuizName } from "./QuizGallery";

interface ScrollableCardsProps {
  quizzes: Quiz[];
}

export const CARD_COLORS = [
  {
    color: "white",
    background: "from-primary to-green-500",
  },
  {
    color: "white",
    background: "from-amber-500 to-pink-500",
  },
  {
    color: "white",
    background: "from-violet-500 to-purple-500",
  },
  {
    color: "white",
    background: "from-indigo-500 to-blue-500",
  },
  {
    color: "white",
    background: "from-lime-400 to-lime-500",
  },
  {
    color: "white",
    background: "from-yellow-300 to-yellow-600",
  },
];

export function ScrollableCards({ quizzes }: ScrollableCardsProps) {
  const { translations } = useContext(LanguageContext);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [startX, setStartX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    setStartX(clientX);
    setIsDragging(true);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    setStartX(0);
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDragging) return;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const diff = startX - clientX;

    if (Math.abs(diff) > 100) {
      if (diff > 0 && currentIndex < quizzes.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else if (diff < 0 && currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
      }
      setIsDragging(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < quizzes.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const startQuiz = (quiz_name: string) => {
    if (!quiz_name) {
      toast.error("Errore durante l'inizio del quiz");
      return;
    }
    window.location.href = `/client/quiz/${quiz_name}`;
  };

  return (
    <div className="relative mt-2 h-[300px] w-full lg:h-[400px]">
      {/* Desktop navigation arrows */}
      {currentIndex > 0 && (
        <button
          onClick={handlePrevious}
          className="absolute left-0 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-base-100/80 p-2 text-base-content hover:bg-base-100 md:block"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      )}
      {currentIndex < quizzes.length - 1 && (
        <button
          onClick={handleNext}
          className="absolute right-0 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-base-100/80 p-2 text-base-content hover:bg-base-100 md:block"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      )}

      <div
        className="relative flex h-full w-full justify-center"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove as any}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleTouchStart}
        onMouseMove={handleTouchMove as any}
        onMouseUp={handleTouchEnd}
        onMouseLeave={handleTouchEnd}
      >
        {quizzes.map((quiz, index) => (
          <Card
            key={index}
            onClick={() => index === currentIndex + 1 && setCurrentIndex(index)}
            className={`absolute h-full w-[calc(100%-40px)] max-w-xl cursor-pointer select-none rounded-3xl border-none bg-gradient-to-tr pt-3 shadow-lg
              ${CARD_COLORS[index % CARD_COLORS.length].background} text-${
                CARD_COLORS[index % CARD_COLORS.length].color
              } 
              flex items-center justify-center transition-all duration-300 ease-in-out
              ${
                index === currentIndex
                  ? "z-10 translate-x-0"
                  : index === currentIndex + 1
                    ? "z-0 origin-left translate-x-[40px] rotate-[2deg] scale-[0.95] cursor-pointer"
                    : "invisible translate-x-[calc(100%-40px)]"
              }`}
          >
            <div className="flex h-full flex-col items-center justify-center p-3 text-center">
              <CardContent className="flex flex-col items-center justify-center space-y-4">
                <CardTitle
                  className={`cursor-pointer font-black hover:opacity-80 ${
                    showQuizName(quiz.title).length > 14
                      ? "text-xl lg:text-2xl"
                      : showQuizName(quiz.title).length > 7
                        ? "text-2xl lg:text-5xl"
                        : "text-4xl lg:text-6xl"
                  }`}
                >
                  {showQuizName(quiz.title)}
                </CardTitle>

                <div className="w-full">
                  <ul className="mx-auto flex w-auto flex-col justify-center space-y-0.5 text-center">
                    {quiz.constructs && quiz.constructs.length > 0 ? (
                      <>
                        {quiz.constructs.slice(0, 1).map((construct) => (
                          <li
                            key={construct}
                            className=" lg:text-md mx-auto w-fit items-center justify-center rounded-full border border-base-content/[0.8] px-3 py-1 text-sm leading-none text-base-content lg:text-lg"
                          >
                            {construct}
                          </li>
                        ))}
                        {quiz.constructs.length > 1 && (
                          <li className="lg:text-md text-sm text-base-content/[0.8]">
                            {translations.and_others}{" "}
                            {quiz.constructs.length - 1}
                          </li>
                        )}
                      </>
                    ) : null}
                  </ul>
                </div>
                <div className="text-base-content/80">
                  {quiz.description.length > 50
                    ? `${quiz.description.slice(0, 50)}...`
                    : quiz.description}
                </div>

                <ShinyButton
                  className="shadow-2xl "
                  onClick={() => startQuiz(quiz.title)}
                >
                  {translations.start}
                </ShinyButton>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>
      {/* Hide dots on desktop */}
      <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
        {quizzes.length > 1 &&
          quizzes.map((_, index) => (
            <button
              key={index}
              className={`h-2 w-2 rounded-full transition-colors
                ${
                  index === currentIndex ? "bg-primary" : "bg-base-content/20"
                }`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
      </div>
    </div>
  );
}
