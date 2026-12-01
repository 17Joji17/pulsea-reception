export function toDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getToday(): string {
  return toDateString(new Date());
}

export function getEndDate(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days - 1);

  return toDateString(date);
}

export function formatDate(date: string): string {
  const [year, month, day] = date.split("-");

  return `${day}.${month}.${year}`;
}
