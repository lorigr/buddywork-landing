const textColorClasses = [
  "text-red-500",
  "text-orange-500",
  "text-yellow-500",
  "text-green-500",
];

const backgroundColorClasses = [
  "bg-red-500",
  "bg-orange-500",
  "bg-yellow-500",
  "bg-green-500",
];

export function getPercentageColorClass({
  percentage,
  inverted,
}: {
  percentage: number;
  inverted: boolean;
}) {
  percentage = getCorrectPercentage(percentage, inverted);
  const index = Math.floor(percentage / 25);
  return textColorClasses[index];
}

export function getBarColor({
  percentage,
  inverted,
}: {
  percentage: number;
  inverted: boolean;
  opacity?: number;
}) {
  percentage = getCorrectPercentage(percentage, inverted);
  const index = Math.floor(percentage / 25);
  return backgroundColorClasses[index];
}

function getCorrectPercentage(percentage: number, inverted: boolean) {
  if (percentage === 0) percentage = 1;
  if (percentage === 100) percentage = 99;
  if (inverted) {
    percentage = 100 - percentage;
  }
  return percentage;
}
