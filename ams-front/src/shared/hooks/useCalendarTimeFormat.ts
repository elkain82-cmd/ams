import { useEffect, useState } from "react";

export type CalendarTimeFormat = "ampm" | "24h";

const STORAGE_KEY = "ams.calendar.timeFormat";
const CHANGE_EVENT = "ams:calendarTimeFormatChanged";

function safeRead(): CalendarTimeFormat {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "ampm" || v === "24h" ? v : "ampm";
  } catch {
    return "ampm";
  }
}

function safeWrite(next: CalendarTimeFormat) {
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // ignore
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: { timeFormat: next } }));
}

export function setCalendarTimeFormat(next: CalendarTimeFormat) {
  safeWrite(next);
}

export function useCalendarTimeFormat() {
  const [timeFormat, setTimeFormat] = useState<CalendarTimeFormat>(() => safeRead());

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      setTimeFormat(safeRead());
    };
    const onCustom = () => setTimeFormat(safeRead());

    window.addEventListener("storage", onStorage);
    window.addEventListener(CHANGE_EVENT, onCustom as EventListener);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(CHANGE_EVENT, onCustom as EventListener);
    };
  }, []);

  return { timeFormat, setTimeFormat: setCalendarTimeFormat };
}

