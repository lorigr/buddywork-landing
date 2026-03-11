import { constructAverage } from "@/helpers/dataProcess";
import fetcher from "@/utils/fetch";
import bcrypt from "bcryptjs";
import { useSession } from "next-auth/react";
import useSWR from "swr";
/**
 *
 * @param id the id of the user
 * @returns the past answers of the user with the id passed as parameter
 */
export function FetchUserPastAnswer() {
  let url = "/api/fetchUserPastAnswer";

  // i parametri vanno messi un un oggetto e poi passati come secondo parametro
  const { data, isLoading, error, mutate } = useSWR([url], ([url]) =>
    fetcher(url),
  );

  // hide the quizzes that evaluate the construct "nessuno"
  if (data !== undefined) {
    data.forEach((quiz: any) => {
      if (quiz.scores) {
        quiz.scores = quiz.scores.filter((s: any) => s.construct !== "nessuno");
      }
    });
  }

  return {
    pastAnswers: data as UserQuiz[],
    isLoading,
    isError: error,
    mutate,
  };
}

/**
 *
 * @param id the id of the user
 * @returns the historic data of the user with the id passed as parameter
 */
export function FetchUserHistoricData() {
  let url = "/api/fetchUserHistoricData";

  const params = {};
  // i parametri vanno messi un un oggetto e poi passati come secondo parametro
  const { data, error, isLoading } = useSWR([url, params], ([url, params]) =>
    fetcher(url, params),
  );

  let lastData = undefined;

  if (data) {
    lastData = data.historicData;
    const averages = constructAverage(lastData);

    return {
      historicData: averages,
      isLoading,
      isError: error,
    };
  }
  return {
    historicData: lastData,
    isLoading,
    isError: error,
  };
}

/**
 *
 * @param mail the mail of the user
 * @returns the user info of the user with the mail passed as parameter
 */
export async function fetchUserInfo() {
  try {
    const res = await fetch("/api/fetchUserInfo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({}),
    });
    if (res.status === 400) {
      console.error("Non ci sono dati da mostrare");
      return null;
    }
    if (res.status === 200) {
      const data = await res.json();
      return data;
    }
  } catch (error) {
    console.error("Problemi con recupero dei dati storici dell'utente", error);
  }
}

export async function changePassword(newPassword: string, token: string) {
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(newPassword, salt);
  try {
    const res = await fetch("/api/changepassword", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ token, hashedPassword }),
    });
    if (res.status === 400) {
      console.log("Errore");
      return false;
    }
    if (res.status === 200) {
      console.log("Password aggiornata");
      return true;
    }
  } catch (error) {
    console.error("Errore", error);
    return false;
  }
}

export async function resetPassword(email: string) {
  try {
    const res = await fetch("/api/resetpassword", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });
    if (res.status === 400) {
      console.log("Email does not exists");
      return false;
    }
    if (res.status === 200) {
      return true;
    }
  } catch (error) {
    console.error("Error sending email", error);
    return false;
  }
}

export async function signup(
  email: string,
  password: string,
  company: string,
  acceptedMarketing: boolean,
  language: Language,
) {
  try {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
        company,
        acceptedMarketing,
        language,
      }),
    });
    return res;
  } catch (error) {
    console.error("Error registering user", error);
    return false;
  }
}

export async function verifyEmail(token: string) {
  try {
    const res = await fetch("/api/verifyemail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ token }),
    });
    return res;
  } catch (error: any) {
    console.log(error.response.data);
  }
}

export async function deleteUserQuizIncompleted(id: string) {
  try {
    const res = await fetch("/api/quiz/deleteUserQuizIncompleted", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });
    return res;
  } catch (error: any) {
    console.log(error.response.data);
  }
}
