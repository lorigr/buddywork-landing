export async function addConsultant(email: string, company_id: string) {
  try {
    const res = await fetch("/api/admin/addConsultant", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, company_id }),
    });
    return res;
  } catch (error) {
    console.error("Problemi nell'inserimento del consulente", error);
  }
}

export async function fetchConsultants(company_id: string) {
  try {
    const res = await fetch("/api/admin/fetchConsultants", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company_id }),
    });
    return res;
  } catch (error) {
    console.error("Problemi nel recupero dei consulenti", error);
  }
}

export async function deleteConsulentDB(
  company_id: string,
  consultant_id: string,
) {
  try {
    const res = await fetch("/api/admin/deleteConsulentDB", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company_id, consultant_id }),
    });
    return res;
  } catch (error) {
    console.error("Problemi nel recupero dei consulenti", error);
  }
}
