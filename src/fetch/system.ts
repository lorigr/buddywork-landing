export async function addCompanyPersonalData(
  company: string,
  companyPersonalData: CompanyPersonalData[],
) {
  try {
    const res = await fetch("/api/admin/addCompanyPersonalData", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company, companyPersonalData }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con il recupero dei quiz");
  }
}

// if email is true param contains the email of the user, otherwise it contains the company name
export async function fetchCompanyPersonalData(
  param: string,
  email?: boolean,
  company_id?: string,
) {
  try {
    const res = await fetch("/api/admin/fetchCompanyPersonalData", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ param, email, company_id }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con il recupero dei quiz");
  }
}

export async function fetchCompanyParams(company_id: string) {
  try {
    const res = await fetch("/api/admin/fetchCompanyParams", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company_id }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con il recupero dei quiz");
  }
}

export async function modifyCompanyParams(
  company: string,
  companyParameters: CompanyParameters,
) {
  try {
    const res = await fetch("/api/admin/modifyCompanyParams", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company, companyParameters }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con il recupero dei quiz");
  }
}

export async function notifyAllCompany(company: string) {
  try {
    const res = await fetch("/api/system/notifyAllCompany", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company }),
    });
    return res;
  } catch (error) {
    console.error("Problemi", error);
  }
}

export async function generateFakeData() {
  try {
    const res = await fetch("/api/system/generateFakeData", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({}),
    });
    return res;
  } catch (error) {
    console.error("Problemi", error);
  }
}

export async function fetchCompanyPersonalDataByCode(company_id: string) {
  try {
    const res = await fetch("/api/admin/fetchCompanyPersonalDataByCode", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company_id }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con il recupero dei quiz");
  }
}

export async function addConstructDB(construct: any) {
  try {
    //console.log("time", time);
    const res = await fetch("/api/system/addConstruct", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ construct }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con l'aggiuta di un costrutto", error);
  }
}

export async function fetchConstructs() {
  try {
    //console.log("time", time);
    const res = await fetch("/api/system/fetchConstructs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({}),
    });
    return res;
  } catch (error) {
    console.error("Problemi con il recupero dei costrutti", error);
  }
}

export async function deleteConstructDB(construct: any) {
  try {
    const res = await fetch("/api/system/deleteConstruct", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ construct }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con l'eliminazione di un costrutto", error);
  }
}

export async function modifyConstructDB(construct: any) {
  try {
    const res = await fetch("/api/system/modifyConstruct", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ construct }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con la modifica di un costrutto", error);
  }
}
