export async function sendContact(
  email: string,
  companyName: string,
  message: string,
) {
  try {
    const res = await fetch("/api/sendContact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, companyName, message }),
    });
    return res;
  } catch (error) {
    console.error("Problemi con dei valori del costrutto", error);
  }
}
