import { useI18n } from "vue-i18n";
import { defaultTimeZone } from "~/utils/options";

export type DateFormatOptions = {
  locale?: string;
  weekday?: "long" | "short" | "narrow";
  year?: "numeric" | "2-digit";
  month?: "numeric" | "2-digit" | "long" | "short" | "narrow";
  day?: "numeric" | "2-digit";
  hour?: "numeric" | "2-digit";
  minute?: "numeric" | "2-digit";
  second?: "numeric" | "2-digit";
  timeZone?: string;
};

export function formatDate(
  date: Date | string | number,
  options: DateFormatOptions = {
    locale: useI18n().locale.value ?? defaultTimeZone,
    year: "numeric",
    month: "long",
    day: "numeric",
  },
  locale: string = useI18n().locale.value ?? defaultTimeZone,
): string {
  const { ...formatOptions } = options;
  const parsedDate = typeof date === "string" || typeof date === "number" ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, formatOptions).format(parsedDate);
}
