/**
 * Used during the parsing of the dates in the object in the charts
 * @param param0 the object containing the dates to be parsed
 * @returns the dates parsed in a string format, like: 2021-04-07
 */
export default function parseDate({ dates }: { dates: string[] }) {
  for (let i = 0; i < dates.length; i++) {
    let date = dates[i].split("T")[0];
    dates[i] = date;
  }
}

/**
 *
 * @param date the date to be processed in a string format
 * @returns the date formatted in a string format, like: 7 aprile 2021
 */
export function processDate(date: string, language: string) {
  const d = new Date(date);
  return d.toLocaleString(language, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
