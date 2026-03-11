export function calculateLastAccess(
  dateString: string | undefined | null,
): string {
  if (dateString === undefined || dateString === null) {
    return "/";
  }

  const lastAccessDate = new Date(dateString);
  const currentDate = new Date();

  const millisecondsElapsed = currentDate.getTime() - lastAccessDate.getTime();
  const secondsElapsed = millisecondsElapsed / 1000;
  const minutesElapsed = secondsElapsed / 60;
  const hoursElapsed = minutesElapsed / 60;
  const daysElapsed = hoursElapsed / 24;

  if (daysElapsed >= 1) {
    return `${Math.floor(daysElapsed)} giorni fa`;
  } else if (hoursElapsed >= 1) {
    return `${Math.floor(hoursElapsed)} ore fa`;
  } else if (minutesElapsed >= 1) {
    return `${Math.floor(minutesElapsed)} minuti fa`;
  } else {
    return `${Math.floor(secondsElapsed)} secondi fa`;
  }
}

export function formatDate(dateString: string) {
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are zero-based
  const year = String(date.getFullYear()).slice(-2); // Get last two digits of the year
  return `${day}-${month}-${year}`;
}

export function getMonthName(month: number) {
  switch (month) {
    case 1:
      return "Gennaio";
    case 2:
      return "Febbraio";
    case 3:
      return "Marzo";
    case 4:
      return "Aprile";
    case 5:
      return "Maggio";
    case 6:
      return "Giugno";
    case 7:
      return "Luglio";
    case 8:
      return "Agosto";
    case 9:
      return "Settembre";
    case 10:
      return "Ottobre";
    case 11:
      return "Novembre";
    case 12:
      return "Dicembre";
    default:
      return "";
  }
}
