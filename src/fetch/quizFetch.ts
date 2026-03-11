import fetcher from "@/utils/fetch";
import { useSession } from "next-auth/react";
import useSWR from "swr";

/**
 *
 * @param quiz_title the title of the quiz
 * @returns the questions of the quiz with the title passed as parameter, used during the quiz preparation
 */
export async function fetchQuizQuestions(quiz_title: string) {
  try {
    const res = await fetch("/api/fetchSingleQuiz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: quiz_title }),
    });
    if (res.status === 400) {
      console.error("Non ci sono quiz da mostrare");
    }
    if (res.status === 200) {
      const quiz = await res.json();
      return quiz;
    }
  } catch (error) {
    console.error("Problemi con il recupero dei quiz");
  }
}

export async function fetchIncompledeQuiz(quiz_title: string, id: string) {
  try {
    const res = await fetch("/api/fetchIncompledeQuiz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quiz_title, id }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con il recupero dei quiz");
  }
}

/**
 *
 * @returns the list of all the quizzes
 */
export function FetchQuizzes(): { q: Quiz[]; loading: boolean; isError: any } {
  let url = "/api/fetchQuiz";
  const params = { all: false };
  // i parametri vanno messi un un oggetto e poi passati come secondo parametro
  const { data, error, isLoading } = useSWR([url, params], ([url, params]) =>
    fetcher(url, params),
  );

  return {
    q: data,
    loading: isLoading,
    isError: error,
  };
}

/**
 *
 * @param title the title of the quiz
 * @returns the quiz info with the title passed as parameter
 */
export async function fetchQuiz(title: string) {
  try {
    const res = await fetch(process.env.NEXTAUTH_URL + "/api/fetchSingleQuiz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    });
    if (res.status === 400) {
      console.error("Non ci sono quiz da mostrare");
    }
    if (res.status === 200) {
      const quiz = await res.json();
      console.log(quiz);
      return quiz;
    }
  } catch (error) {
    console.error("Problemi con il recupero dei quiz", error);
  }
}

export async function deleteQuizDB(id: string) {
  try {
    const res = await fetch("/api/deleteQuiz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });
    if (res.status === 400) {
      //toast.error("Non ci sono risposte da mostrare");
      return res;
    }
    if (res.status === 200) {
      return res;
    }
  } catch (error) {
    console.error("Problemi con l'eliminazione del quiz");
  }
}

export async function fetchQuestion(id: string) {
  try {
    const res = await fetch("/api/fetchQuestion", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });
    if (res.status === 400) {
      console.error("Non ci sono risposte da mostrare");
    }
    if (res.status === 200) {
      const responseData = await res.json();
      return responseData;
    }
  } catch (error) {
    console.error("Problemi con il recupero delle risposte", error);
  }
}

export async function modifyQuestionDB(
  quiz_id: string,
  questionData: Question,
) {
  try {
    console.log("modifica", questionData);
    const res = await fetch("/api/modifyQuestion", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quiz_id, questionData }),
    });
    if (res.status === 400) {
      console.error("Non ci sono risposte da mostrare");
    }
    if (res.status === 200) {
      const responseData = await res.json();
      return responseData;
    }
  } catch (error) {
    console.error("Problemi con il recupero delle risposte", error);
  }
}

export async function addAnswer(quiz_id: string, questionData: Question) {
  console.log("serverAnswer", questionData);
  try {
    const res = await fetch("/api/addAnswer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        quiz_id,
        questionData: { ...questionData, _id: undefined },
      }),
    });
    if (res.status === 400) {
      return res;
    }
    if (res.status === 200) {
      return res;
    }
  } catch (error) {
    console.error("Problemi con l'aggiunta delle risposte", error);
  }
}

export async function deleteQuestionDB(question: Question) {
  try {
    const res = await fetch("/api/deleteQuestion", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question }),
    });
    if (res.status === 200) {
      return res;
    }
  } catch (error) {
    console.error("Error deleting question", error);
  }
}

export async function modifyQuizDB(quiz_id: string, quizData: Quiz) {
  try {
    const res = await fetch("/api/modifyQuiz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quiz_id, quizData }),
    });
    if (res.status === 400) {
      return res;
    }
    if (res.status === 200) {
      return res;
    }
  } catch (error) {
    console.error("Problemi con la modifica del quiz", error);
  }
}

export async function changeQuestionsOrder(
  quiz_id: string,
  questions: Question[],
) {
  try {
    const res = await fetch("/api/changeQuestionsOrder", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quiz_id, questions }),
    });
    if (res.status === 400) {
      return res;
    }
    if (res.status === 200) {
      return res;
    }
  } catch (error) {
    console.error("Problemi con la modifica del quiz", error);
  }
}

export async function addQuizDB(quiz: Quiz) {
  try {
    const res = await fetch("/api/addQuiz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quiz }),
    });
    if (res.status === 400) {
      return res;
    }
    if (res.status === 200) {
      return res;
    }
  } catch (error) {
    console.error("Problemi con l'aggiunta del quiz", error);
  }
}

export async function duplicateQuizDB(quiz: Quiz) {
  try {
    const res = await fetch("/api/duplicateQuiz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quiz }),
    });
    if (res.status === 400) {
      return res;
    }
    if (res.status === 200) {
      return res;
    }
  } catch (error) {
    console.error("Problemi con la duplicazione del quiz", error);
  }
}

export async function fetchQuizDB() {
  try {
    const all = true;
    const res = await fetch("/api/fetchQuiz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ all }),
    });
    if (res.status === 400) {
      return res;
    }
    if (res.status === 200) {
      return res;
    }
  } catch (error) {
    console.error("Problemi con il recupero dei quiz");
  }
}

export async function fetchResponseByCompany(
  companyID: string,
  start: Date,
  end: Date,
) {
  try {
    const res = await fetch("/api/system/fetchResponseByCompany", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ companyID, start, end }),
    });
    if (res.status === 400) {
      return res;
    }
    if (res.status === 200) {
      return res;
    }
  } catch (error) {
    console.error("Problemi con il recupero dei quiz");
  }
}
