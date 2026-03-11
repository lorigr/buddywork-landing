export async function initializeEvaluation(company_id: string, dept: string) {
  try {
    const res = await fetch("/api/admin/evaluation/initializeEvaluation", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company_id, dept }),
    });
    return res;
  } catch (error) {
    console.error("Problemi", error);
  }
}

export async function fetchEvaluation(company_id: string) {
  try {
    const res = await fetch("/api/admin/evaluation/fetchEvaluation", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company_id }),
    });
    return res;
  } catch (error) {
    console.error("Problemi", error);
  }
}

export async function updateEvaluation(updatedAnswers: any, id: string) {
  try {
    const res = await fetch("/api/admin/evaluation/updateEvaluation", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ updatedAnswers, id }),
    });
    return res;
  } catch (error) {
    console.error("Problemi", error);
  }
}

export async function checkCompletition(id: string) {
  try {
    const res = await fetch("/api/admin/evaluation/checkCompletition", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });
    return res;
  } catch (error) {
    console.error("Problemi", error);
  }
}

export async function deleteEvaluation(id: string) {
  try {
    const res = await fetch("/api/admin/evaluation/deleteEvaluation", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });
    return res;
  } catch (error) {
    console.error("Problemi", error);
  }
}

export async function fetchAnswers(id: string) {
  try {
    const res = await fetch("/api/admin/evaluation/fetchAnswers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });
    return res;
  } catch (error) {
    console.error("Problemi", error);
  }
}

export async function addParticipant(quiz_id: string, newPerson: any) {
  try {
    const res = await fetch("/api/admin/evaluation/addParticipant", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quiz_id, newPerson }),
    });
    return res;
  } catch (error) {
    console.error("Problemi", error);
  }
}

export async function deleteParticipant(quiz_id: string, oldPerson: any) {
  try {
    const res = await fetch("/api/admin/evaluation/deleteParticipant", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quiz_id, oldPerson }),
    });
    return res;
  } catch (error) {
    console.error("Problemi", error);
  }
}

export async function fetchParticipants(quiz_id: string) {
  try {
    const res = await fetch("/api/admin/evaluation/fetchParticipants", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quiz_id }),
    });
    return res;
  } catch (error) {
    console.error("Problemi", error);
  }
}
