import { useEffect, useState } from "react";

export type CalendarStartDay = "sunday" | "monday";

const STORAGE_KEY = "ams.calendar.startDay";
const CHANGE_EVENT = "ams:calendarStartDayChanged";

function safeRead(): CalendarStartDay {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "sunday" || v === "monday" ? v : "monday";
  } catch {
    return "monday";
  }
}

function safeWrite(next: CalendarStartDay) {
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // ignore
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: { startDay: next } }));
}

export function setCalendarStartDay(next: CalendarStartDay) {
  safeWrite(next);
}

export function useCalendarStartDay() {
  const [startDay, setStartDay] = useState<CalendarStartDay>(() => safeRead());

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      setStartDay(safeRead());
    };

    const onCustom = () => setStartDay(safeRead());

    window.addEventListener("storage", onStorage);
    window.addEventListener(CHANGE_EVENT, onCustom as EventListener);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(CHANGE_EVENT, onCustom as EventListener);
    };
  }, []);

  return { startDay, setStartDay: setCalendarStartDay };
}

