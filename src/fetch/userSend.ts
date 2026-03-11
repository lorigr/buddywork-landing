export async function sendUserQuiz(
  quiz: UserQuiz,
  quizType: string,
  companyScore: boolean,
) {
  try {
    const res = await fetch("/api/sendUserQuiz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quiz, quizType, companyScore }),
    });
    if (res.status === 400) {
      return false;
    }
    if (res.status === 200) {
      return true;
    }
  } catch (error) {
    console.error("Problemi con l'invio del quiz utente", error);
  }
}

export async function sendResultsEmail(email: string, results: any) {
  try {
    const res = await fetch("/api/sendResultsEmail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, results }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con l'invio del quiz utente", error);
  }
}

export async function newsletterSubmit(email: string) {
  try {
    const res = await fetch("/api/user/newsletterSubmit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con l'invio della newsletter", error);
  }
}

export async function sendUserData(form: any, personalData?: PersonalInfo[]) {
  try {
    const res = await fetch("/api/sendUserData", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ form, personalData }),
    });
    if (res.status === 400) {
      return false;
    }
    if (res.status === 200) {
      return true;
    }
  } catch (error) {
    console.error("Problemi con l'invio del quiz utente", error);
  }
}

export async function changeUserLanguage(language: string) {
  try {
    const res = await fetch("/api/language", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ language }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con il cambio della lingua", error);
  }
}
