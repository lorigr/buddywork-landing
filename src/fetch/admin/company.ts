export async function getCompanyId(mail: string) {
  try {
    const res = await fetch("/api/admin/getCompanyId", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ mail }),
    });
    if (res.status === 400) {
      console.error("Non ci sono aziende registrate");
    }
    if (res.status === 200) {
      const company = await res.json();
      //console.log(company);
      return company;
    }
  } catch (error) {
    console.error("Problemi con il recupero delle aziende", error);
  }
}

export async function getEmployees(company: string) {
  try {
    const res = await fetch("/api/admin/getEmployees", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company }),
    });
    if (res.status === 400) {
      console.error("Non ci sono dipendenti registrati");
    }
    if (res.status === 200) {
      const employees = await res.json();
      return employees;
    }
  } catch (error) {
    console.error("Problemi con il recupero dei dipendenti", error);
  }
}

export async function modifyDept(id: string, dept: string) {
  try {
    const res = await fetch("/api/admin/modifyDept", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, dept }),
    });
    if (res.status === 400) {
      return false;
    }
    if (res.status === 200) {
      return true;
    }
  } catch (error) {
    console.error("Problemi con il recupero dei dipendenti", error);
    return false;
  }
}

export async function modifyCompanyDept(
  id: string,
  toModify: string,
  toDelete: string,
) {
  try {
    const res = await fetch("/api/admin/modifyCompanyDept", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, toModify, toDelete }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con la modifica dei dipartimenti", error);
  }
}

export async function deleteDept(company: string, dept: string) {
  try {
    const res = await fetch("/api/admin/deleteDept", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company, dept }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con l'eliminazione dei dipartimenti'", error);
  }
}

export async function modifyRole(id: string, role: string) {
  try {
    const res = await fetch("/api/admin/modifyRole", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, role }),
    });
    if (res.status === 400) {
      return false;
    }
    if (res.status === 200) {
      return true;
    }
  } catch (error) {
    console.error("Problemi", error);
    return false;
  }
}

export async function deleteUserDB(id: string) {
  try {
    const res = await fetch("/api/admin/deleteUserDB", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });
    if (res.status === 400) {
      return false;
    }
    if (res.status === 200) {
      return true;
    }
  } catch (error) {
    console.error("Problemi", error);
    return false;
  }
}

export async function deleteUnathorizedUser(id: string) {
  try {
    const res = await fetch("/api/deleteUnathorizedUser", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });
    if (res.status === 400) {
      return false;
    }
    if (res.status === 200) {
      return true;
    }
  } catch (error) {
    console.error("Problemi", error);
    return false;
  }
}

export async function fetchCompanyIdQuiz(company_id: string) {
  try {
    const res = await fetch("/api/admin/fetchCompanyIdQuiz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company_id }),
    });
    return res;
  } catch (error) {
    console.error("Problemi", error);
    return false;
  }
}

export async function fetchCompanyID(user_id: string) {
  try {
    const res = await fetch("/api/admin/getCompanyInfo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ user_id }),
    });
    return res;
  } catch (error) {
    console.error("Problemi", error);
  }
}

export async function fetchCompanyName(company_id: string) {
  try {
    const res = await fetch("/api/fetchCompanyName", {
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

// if company is true, userId is the company id, otherwise it is the user id
export async function getAllData(
  userID: string,
  company?: boolean,
  startDate?: Date,
) {
  try {
    const res = await fetch("/api/admin/getAllData", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userID, company, startDate }),
    });
    return res;
  } catch (error) {
    console.error("Problemi nel recupero di tutti i dati", error);
  }
}
