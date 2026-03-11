export async function fetchCompany() {
  try {
    const res = await fetch("/api/fetchCompany", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({}),
    });
    if (res.status === 400) {
      console.error("Non ci sono aziende registrate");
    }
    if (res.status === 200) {
      const companies = await res.json();
      return companies;
    }
  } catch (error) {
    console.error("Problemi con il recupero delle aziende", error);
  }
}

export async function setCompanyQuiz(company: string, quiz: quizCompany[]) {
  // console.log("setCompanyQuiz", company, quiz);
  try {
    const res = await fetch("/api/admin/setCompanyQuiz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company, quiz }),
    });
    if (res.status === 200) {
      return true;
    } else {
      return false;
    }
  } catch (error) {
    console.error(
      "Problemi con l'inserimento dei quiz compilabili dall'azienda",
      error,
    );
  }
}

export async function fetchCompanyQuiz(company: string) {
  // console.log("setCompanyQuiz", company, quiz);
  try {
    const res = await fetch("/api/admin/fetchCompanyQuiz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company }),
    });
    if (res.status === 200) {
      return res;
    }
  } catch (error) {
    console.error(
      "Problemi con il recupero dei quiz compilabili dall'azienda",
      error,
    );
  }
}

export async function setStartingQuiz(quiz_ids: any, company: string) {
  // console.log("setCompanyQuiz", company, quiz);
  try {
    const res = await fetch("/api/admin/setStartingQuiz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quiz_ids, company }),
    });
    return res;
  } catch (error) {
    console.error(
      "Problemi con il recupero dei quiz compilabili dall'azienda",
      error,
    );
  }
}

export async function fetchStartQuizCompany(company: string) {
  // console.log("setCompanyQuiz", company, quiz);
  try {
    const res = await fetch("/api/admin/fetchStartQuizCompany", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company }),
    });
    return res;
  } catch (error) {
    console.error(
      "Problemi con il recupero dei quiz compilabili dall'azienda",
      error,
    );
  }
}

export async function fetchStartQuizCompanyByUser() {
  // console.log("setCompanyQuiz", company, quiz);
  try {
    const res = await fetch("/api/admin/fetchStartQuizCompanyByUser", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({}),
    });
    return res;
  } catch (error) {
    console.error(
      "Problemi con il recupero dei quiz compilabili dall'azienda",
      error,
    );
  }
}

export async function addDeptDB(company: string, dept: string) {
  try {
    const res = await fetch("/api/admin/addDeptDB", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company, dept }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con l'inserimento del dipartimento", error);
  }
}

export async function fetchDeptDB(company: string) {
  try {
    const res = await fetch("/api/admin/fetchDeptDB", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con il recupero dei dipartimenti", error);
  }
}

export async function saveCompany(comp: Company) {
  try {
    const res = await fetch("/api/saveCompany", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ comp }),
    });
    if (res.status === 400) {
      console.error("Azienda già presente");
      return false;
    }
    if (res.status === 200) {
      return true;
    }
  } catch (error) {
    console.error("Problemi con il recupero delle aziende", error);
    return false;
  }
}

export async function modifyCompanyDB(comp: Company) {
  try {
    const res = await fetch("/api/modifyCompany", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ comp }),
    });
    if (res.status === 400) {
      console.error("Azienda non presente");
      return false;
    }
    if (res.status === 200) {
      return true;
    }
  } catch (error) {
    console.error("Problemi con la modifica delle aziende", error);
    return false;
  }
}
