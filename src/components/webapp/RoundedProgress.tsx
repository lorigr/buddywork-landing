import { toast } from "sonner";
import NumberTicker from "../ui/number-ticker";
import { LanguageContext } from "../language-provider";
import { useContext } from "react";

export default function RoundedProgress({ progress }: { progress: number }) {
  const { translations } = useContext(LanguageContext);

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    progress >= 0
      ? circumference - (progress / 100) * circumference
      : circumference;

  const showInfoModal = () => {
    toast.info(translations.last_value_help);
  };

  return (
    <div className={`flex h-full items-center justify-center`}>
      {progress !== -1 && progress !== 0 && (
        <div
          className="relative h-[200px] w-[200px] cursor-pointer"
          onClick={showInfoModal}
        >
          <svg
            className="absolute left-0 top-0 h-full w-full -rotate-90 transform"
            viewBox="0 0 100 100"
          >
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="transparent"
              stroke="#331E36"
              strokeWidth="8"
              strokeOpacity={0.3}
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="transparent"
              stroke="url(#progress-gradient)"
              strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-[stroke-dashoffset] duration-1000 ease-in-out"
            />
            <defs>
              <linearGradient
                id="progress-gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#C7F0E5" />
                <stop offset="100%" stopColor="#A5E6D2" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform text-5xl font-black tracking-tighter text-base-content text-white transition-opacity duration-1000">
            {progress === -1 ? (
              ""
            ) : (
              <NumberTicker
                value={Math.floor(progress)}
                className="tracking-tight text-white"
              />
            )}
            <span className="text-sm font-medium lg:text-lg"> %</span>
          </div>
        </div>
      )}
      {progress === -1 ||
        (progress === 0 && (
          <div className="relative h-[100px] w-[200px] bg-primary"></div>
        ))}
    </div>
  );
}
