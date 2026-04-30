export async function request(url, label) {
  let response;
  try {
    response = await fetch(url);
  } catch (err) {
    throw new Error(`Network error — ${label}`, { cause: err });
  }

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} error fetching ${label}`);
  }

  return response.json();
}
