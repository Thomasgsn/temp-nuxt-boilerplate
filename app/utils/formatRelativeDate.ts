import { useI18n } from "vue-i18n";
import { defaultTimeZone } from "~/utils/options";

export function formatRelativeDate(
  date: Date | string | number,
  locale: string = useI18n().locale.value ?? defaultTimeZone,
) {
  const now = new Date();
  const target = new Date(date);
  const diff = target.getTime() - now.getTime();

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });

  const seconds = Math.round(diff / 1000);
  const minutes = Math.round(seconds / 60);
  const hours = Math.round(minutes / 60);
  const days = Math.round(hours / 24);

  if (Math.abs(days) > 0) return rtf.format(days, "day");
  if (Math.abs(hours) > 0) return rtf.format(hours, "hour");
  if (Math.abs(minutes) > 0) return rtf.format(minutes, "minute");
  return rtf.format(seconds, "second");
}
