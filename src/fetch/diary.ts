import fetcher from "@/utils/fetch";
import useSWR from "swr";

export async function sendEvent(event: DiaryEvent, company: boolean) {
  try {
    const res = await fetch("/api/diary/sendEvent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ event, company }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con il recupero dei quiz");
  }
}

export function FetchEvents(company: boolean) {
  let url = "/api/diary/fetchEvents";
  const params = { company };
  // i parametri vanno messi un un oggetto e poi passati come secondo parametro
  const { data, error, isLoading, mutate } = useSWR(
    [url, params],
    ([url, params]) => fetcher(url, params),
  );

  return {
    loggedEvents: data,
    loading: isLoading,
    isError: error,
    mutate: mutate,
  };
}

export async function deleteEventDB(id: string, company: boolean) {
  try {
    const res = await fetch("/api/diary/deleteEvent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, company }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con il recupero dei quiz");
  }
}
