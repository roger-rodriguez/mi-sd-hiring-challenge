export function convertDate(time) {
  return time * 1000;
}

export function getTodayDateString() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Since it is 0-indexed, we add 1 (January is 0, then February would be 1, etc.)
  const day = String(date.getDate()).padStart(2, "0");
  const year = date.getFullYear();

  return `${month}/${day}/${year}`;
}
