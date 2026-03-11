import fetcher from "@/utils/fetch";
import { toast } from "sonner";
import useSWR from "swr";

export const changeSubscriptionNotificationOnDB = async (
  sub: PushSubscription | null,
  id: string | undefined,
): Promise<boolean> => {
  try {
    const res = await fetch("/api/subscribe_notification", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        subscription: sub,
        id: id,
      }),
    });
    if (res.status === 400) {
      return false;
    }
    if (res.status === 200) {
      return true;
    }
  } catch (error) {
    console.error("Problemi con l'iscrizione alle notifiche", error);
    return false;
  }
  return false;
};

export function sendNotificationByDept(id: string, company: string) {
  return fetch("/api/notififyDept", {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify({
      id,
      company,
    }),
  });
}

export function deleteNotificationDB(quiz_title: string) {
  const res = fetch("/api/deleteNotificationDB", {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify({
      quiz_title,
    }),
  });

  return res;
}

export async function sendCustomQuizNotification(
  quiz_title: String,
  dept: String,
  company_id: String,
) {
  const res = await fetch("/api/notififyDeptByQuiz", {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify({
      quiz_title,
      dept,
      company_id,
    }),
  });

  return res;
}

export function FetchUserNotifications(): {
  data: QuizNotification[];
  loading: boolean;
  isError: any;
} {
  let url = "/api/fetchUserNotifications";
  const params = {};
  // i parametri vanno messi un un oggetto e poi passati come secondo parametro
  const { data, error, isLoading } = useSWR([url, params], ([url, params]) =>
    fetcher(url, params),
  );

  return {
    data,
    loading: isLoading,
    isError: error,
  };
}

export const sendNotificationById = async (id: string | undefined) => {
  if (!id) {
    toast.info("Devi prima iscriverti alle notifiche.");
    return;
  }

  try {
    await fetch("/api/notification", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        id,
      }),
    }).then((res) => {
      if (res.status === 200) {
        toast.success("👍🏻");
      }

      if (res.status === 404) {
        toast.error("Error");
      }
    });
  } catch (err) {
    console.error(err);
    toast.error("Error");
  }
};
