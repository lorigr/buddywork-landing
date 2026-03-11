export default async function fetcher(url, params) {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(params),
  });

  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}
