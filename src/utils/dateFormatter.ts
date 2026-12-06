type DateLanguage = "en" | "bn";

type DateFormat =
  | "date"
  | "shortDate"
  | "longDate"
  | "fullDate"
  | "time"
  | "dateTime"
  | "shortDateTime"
  | "monthYear"
  | "year"
  | "day"
  | "relative";

interface DateFormatterOptions {
  language?: DateLanguage;
  format?: DateFormat;
  hour12?: boolean;
}

const dateFormatter = (
  value: string | Date | number,
  options: DateFormatterOptions = {},
): string => {
  const { language = "en", format = "date", hour12 = true } = options;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Invalid date";
  }

  const locale = language === "bn" ? "bn-BD" : "en-US";

  const formats: Record<DateFormat, Intl.DateTimeFormatOptions> = {
    date: {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    },

    shortDate: {
      day: "numeric",
      month: "short",
      year: "numeric",
    },

    longDate: {
      day: "numeric",
      month: "long",
      year: "numeric",
    },

    fullDate: {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    },

    time: {
      hour: "2-digit",
      minute: "2-digit",
      hour12,
    },

    dateTime: {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12,
    },

    shortDateTime: {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12,
    },

    monthYear: {
      month: "long",
      year: "numeric",
    },

    year: {
      year: "numeric",
    },

    day: {
      weekday: "long",
    },

    relative: {},
  };

  if (format === "relative") {
    const now = new Date();
    const diff = date.getTime() - now.getTime();

    const seconds = Math.round(diff / 1000);
    const minutes = Math.round(seconds / 60);
    const hours = Math.round(minutes / 60);
    const days = Math.round(hours / 24);

    const relative = new Intl.RelativeTimeFormat(locale, {
      numeric: "auto",
    });

    if (Math.abs(seconds) < 60) return relative.format(seconds, "second");
    if (Math.abs(minutes) < 60) return relative.format(minutes, "minute");
    if (Math.abs(hours) < 24) return relative.format(hours, "hour");

    return relative.format(days, "day");
  }

  return new Intl.DateTimeFormat(locale, formats[format]).format(date);
};

export default dateFormatter;
