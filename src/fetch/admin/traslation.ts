export async function getAbstractTranslated(construct: string) {
  try {
    const res = await fetch("/api/admin/getAbstractTranslated", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ construct }),
    });
    return res;
  } catch (error) {
    console.error("error getting the abstract", error);
  }
}

export async function getConstructTranslated(constructs: string[]) {
  try {
    const res = await fetch("/api/getConstructTranslated", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ constructs }),
    });
    return res;
  } catch (error) {
    console.error("error getting the translated construct", error);
  }
}
