import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { LanguageContext } from "../language-provider";
import { useContext } from "react";

// Define an array of background colors to cycle through
export const bgColors = [
  "bg-primary",
  "bg-wb-yellow",
  "bg-wb-pink",
  "bg-wb-purple",
  "bg-wb-blue",
];

export function QuizCategoryView({
  categories,
  onCategoryClick,
}: {
  categories: string[];
  onCategoryClick: (category: string) => void;
}) {
  const { translations } = useContext(LanguageContext);
  return (
    <div className="mx-auto mt-16 w-full max-w-full">
      <h3 className="leading-tighter mb-4 text-left text-3xl font-bold text-base-content/[0.7] md:text-4xl lg:text-5xl">
        {translations.measure_constructs}
      </h3>
      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-2 px-1 md:grid-cols-3 lg:gap-4">
        {categories.map((category, index) => (
          <Card
            key={category}
            className="group relative z-0 flex min-h-[6rem] cursor-pointer items-center overflow-hidden border border-none bg-card p-1 py-2 text-left lg:min-h-[9rem] lg:px-2 lg:py-4"
            onClick={() => onCategoryClick(category)}
          >
            <div
              className={`absolute -left-7 top-3/4 h-36 w-36 -translate-y-1/2 rounded-full opacity-30 blur-xl transition-opacity duration-300 group-hover:opacity-70 lg:h-48 lg:w-48 ${bgColors[index % bgColors.length]}`}
              aria-hidden="true"
            />
            <CardHeader className="z-10 mt-auto w-full flex-col items-start self-end p-2">
              <CardTitle className="break-words text-[1.4rem] font-semibold lowercase leading-none text-base-content first-letter:uppercase lg:text-3xl">
                {category}
              </CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
