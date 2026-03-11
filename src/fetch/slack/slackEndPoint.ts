export async function signInSlack() {
  const res = await fetch("/api/slack/signIn", {
    method: "POST",
  });
  return res.json();
}

export async function fetchSlack(token: string) {
  const res = await fetch("/api/slack/fetchMessages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ token }),
  });
  return res.json();
}

export async function fetchSlackToken() {
  const res = await fetch("/api/slack/fetchToken", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({}),
  });
  return res.json();
}
