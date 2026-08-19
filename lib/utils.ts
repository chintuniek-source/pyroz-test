import { parseISO, format } from "date-fns";

export function formatDate(date: string) {
  const dateObj = parseISO(date);
  return format(dateObj, "LLLL	d, yyyy");
}