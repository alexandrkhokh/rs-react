export default async function fetchJSON(url: string, signal?: AbortSignal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(String(response.status));
  }

  return response.json();
}
