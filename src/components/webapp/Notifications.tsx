import React, { useContext } from "react";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { Button } from "../ui/button";
import { deleteNotificationDB } from "@/fetch/notifications";
import { toast } from "sonner";
import { formatDate } from "@/utils/time_calc_utils";
import BlurFade from "../magicui/blur-fade";
import { IoClose } from "react-icons/io5";
import { LanguageContext } from "../language-provider";
import { showQuizName } from "./QuizGallery";

export default function Notifications({
  showNotify,
  notifications,
  onNotificationDelete,
  quizzes,
}: {
  showNotify: boolean;
  notifications: QuizNotification[];
  onNotificationDelete: (quiz_title: string) => void;
  quizzes: Quiz[];
}) {
  const { language, translations } = useContext(LanguageContext);
  const deleteNotification = (quiz_title: string) => () => {
    deleteNotificationDB(quiz_title).then(() => {
      onNotificationDelete(quiz_title);
      toast.success(translations.notification_deleted);
    });
  };

  const findSimilarQuiz = (quiz_title: string) => {
    let most_similar_quiz = quiz_title;
    if (quizzes.find((quiz) => quiz.title === quiz_title)) {
      most_similar_quiz = quiz_title;
    } else {
      let new_title = `(${language})` + quiz_title.slice(4);
      if (
        quizzes
          .filter((q) => q.visible === true)
          .find((quiz) => quiz.title === new_title)
      ) {
        most_similar_quiz = new_title;
      }
    }
    return most_similar_quiz;
  };

  const deleteAndCompile = (quiz_title: string) => () => {
    const new_quiz_title = findSimilarQuiz(quiz_title);
    deleteNotificationDB(quiz_title).then(() => {
      onNotificationDelete(quiz_title);
      window.location.href = `/client/quiz/${new_quiz_title}`;
    });
  };

  if (!showNotify) return null;

  return (
    <div className=" absolute right-6 top-16 z-50 flex w-full max-w-xs flex-col md:right-4 lg:right-10">
      {notifications && notifications.length > 0 ? (
        notifications.map((notification, index) => (
          <BlurFade key={index} delay={0.1 + index * 0.05} inView>
            <Alert
              key={notification.quiz_title}
              className="z-50 mx-4 mb-2 flex max-w-4xl p-[0.5rem]"
            >
              <div className="my-2 flex w-full flex-col space-y-1">
                <div className=" flex w-full flex-row items-center justify-between px-2">
                  <AlertTitle className="mb-0 text-sm font-normal">
                    {translations.new_quiz_notification}
                  </AlertTitle>
                  <Button
                    variant={"outline"}
                    className=" h-5 rounded-full border-red-500/[0.7] p-[0.1rem] text-red-500/[0.7] hover:bg-red-500/[0.7]"
                    onClick={deleteNotification(notification.quiz_title)}
                  >
                    <IoClose className="text-md" />
                  </Button>
                </div>
                <div className="flex flex-row items-center justify-between px-2 ">
                  <AlertDescription className="text-lg font-bold text-primary">
                    {showQuizName(notification.quiz_title)}
                  </AlertDescription>
                  <span className="text-sm text-muted-foreground">
                    {formatDate(notification.date)}
                  </span>
                </div>
                <div className=" w-full text-center">
                  <Button
                    variant={"default"}
                    className="h-8 p-3 py-1 font-semibold"
                    onClick={deleteAndCompile(notification.quiz_title)}
                  >
                    {translations.compile} &rarr;
                  </Button>
                </div>
              </div>
            </Alert>
          </BlurFade>
        ))
      ) : (
        <BlurFade delay={0.05} inView>
          <Alert className="z-50 mx-4 mb-2 flex max-w-4xl items-center justify-center py-7">
            <AlertTitle>{translations.no_notifications}</AlertTitle>
          </Alert>
        </BlurFade>
      )}
    </div>
  );
}
