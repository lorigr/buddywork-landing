export async function quizFeedbackSubmit(quiz_id: string, value: number) {
  try {
    const res = await fetch("/api/userQuizFeedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quiz_id, value }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con l'invio del feedback", error);
  }
}

export async function submitOpenFeedback(feedback: string, scores?: Score[]) {
  try {
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        feedback,
        scores,
      }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con l'invio del feedback aperto", error);
  }
}

// Fetcher function for SWR to use with open feedbacks
export const openFeedbacksFetcher = async (url: string) => {
  const res = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch open feedbacks");
  }

  return res.json();
};

export async function getOpenFeedbacks(companyId: string) {
  try {
    const res = await fetch(`/api/feedback?companyId=${companyId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (res.ok) {
      return await res.json();
    }

    return null;
  } catch (error) {
    console.error("Problemi con il recupero dei feedback aperti", error);
    return null;
  }
}
