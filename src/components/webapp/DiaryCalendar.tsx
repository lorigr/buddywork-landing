import { useContext, useState } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  setDefaultOptions,
  startOfWeek,
  isAfter,
} from "date-fns";
import { it } from "date-fns/locale";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import DiaryCard from "./DiaryCard";
import { LanguageContext } from "../language-provider";
import BlurFade from "../magicui/blur-fade";

setDefaultOptions({ locale: it, weekStartsOn: 1 });

type CalendarProps = {
  importantDays: DiaryEvent[];
  mutate: () => void;
  company: boolean;
  changeActiveDay: (date: Date) => void;
};

export default function Calendar({
  importantDays,
  mutate,
  company,
  changeActiveDay,
}: CalendarProps) {
  const { language, translations } = useContext(LanguageContext);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  if (language === "en") {
    setDefaultOptions({ locale: undefined, weekStartsOn: 1 });
  }
  const [activeDay, setActiveDay] = useState<Date>(new Date());
  const startDate = startOfWeek(startOfMonth(currentMonth), {
    weekStartsOn: 1,
  });
  const endDate = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: startDate, end: endDate });
  const day_names = [
    translations.monday.slice(0, 3),
    translations.tuesday.slice(0, 3),
    translations.wednesday.slice(0, 3),
    translations.thursday.slice(0, 3),
    translations.friday.slice(0, 3),
    translations.saturday.slice(0, 3),
    translations.sunday.slice(0, 3),
  ];

  const nextMonth = () => {
    setCurrentMonth(
      (prevMonth) =>
        new Date(prevMonth.getFullYear(), prevMonth.getMonth() + 1, 1),
    );
  };

  const prevMonth = () => {
    setCurrentMonth(
      (prevMonth) =>
        new Date(prevMonth.getFullYear(), prevMonth.getMonth() - 1, 1),
    );
  };

  const onDayClick = (day: Date) => {
    setActiveDay(day);
    changeActiveDay(day);
  };

  const eventsForActiveDay = importantDays.filter((event) =>
    isSameDay(event.date, activeDay!),
  );

  const today = new Date();

  return (
    <div className="mx-auto max-w-3xl p-4">
      <div className="mb-4 flex items-center justify-between">
        <Button onClick={prevMonth} variant="outline" size="icon">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <h2 className="text-2xl font-black text-base-content/[0.7] first-letter:uppercase md:text-3xl lg:text-4xl">
          {format(currentMonth, "MMMM yyyy")}
        </h2>
        <Button onClick={nextMonth} variant="outline" size="icon">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
      <div className="grid grid-cols-7 gap-1.5 lg:gap-2">
        {day_names.map((day, index) => (
          <BlurFade key={index} delay={0.2 + index * 0.05} inView>
            <div key={day} className="text-center font-bold">
              {day}
            </div>
          </BlurFade>
        ))}
        {days.map((day, index) => {
          const importantDay = importantDays.find((iDay) =>
            isSameDay(iDay.date, day),
          );
          const isFutureDay = isAfter(day, today);

          return (
            <BlurFade key={index} delay={0.4 + index * 0.02} inView>
              <Button
                key={day.toString()}
                variant="outline"
                className={cn(
                  "aspect-square h-11 w-full border-none text-xl font-bold md:h-20 md:text-2xl lg:h-20 lg:text-3xl",
                  isFutureDay && "opacity-50",
                  isSameDay(day, activeDay ?? new Date())
                    ? "bg-primary text-white"
                    : importantDay
                      ? "bg-card text-white"
                      : "bg-card/[0.4]",
                )}
                onClick={() => onDayClick(day)}
              >
                {format(day, "d")}
              </Button>
            </BlurFade>
          );
        })}
      </div>
      {activeDay && (
        <div className="motion-preset-fade mt-4 rounded-lg bg-base-100 p-4 motion-delay-1000">
          {eventsForActiveDay.length > 0 ? (
            eventsForActiveDay.map((event) => (
              <DiaryCard
                key={event._id}
                event={event}
                mutate={mutate}
                company={company}
              />
            ))
          ) : (
            <p className="pt-5 text-xl font-bold text-base-content/[0.6]">
              {translations.no_events_day}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
