import { useEffect, useState } from "react";

export type CalendarWeekendDisplay = "weekend-color" | "weekend-mark";

const STORAGE_KEY = "ams.calendar.weekendDisplay";
const CHANGE_EVENT = "ams:calendarWeekendDisplayChanged";

function safeRead(): CalendarWeekendDisplay {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "weekend-color" || v === "weekend-mark" ? v : "weekend-color";
  } catch {
    return "weekend-color";
  }
}

function safeWrite(next: CalendarWeekendDisplay) {
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // ignore
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: { weekendDisplay: next } }));
}

export function setCalendarWeekendDisplay(next: CalendarWeekendDisplay) {
  safeWrite(next);
}

export function useCalendarWeekendDisplay() {
  const [weekendDisplay, setWeekendDisplay] = useState<CalendarWeekendDisplay>(() => safeRead());

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      setWeekendDisplay(safeRead());
    };
    const onCustom = () => setWeekendDisplay(safeRead());

    window.addEventListener("storage", onStorage);
    window.addEventListener(CHANGE_EVENT, onCustom as EventListener);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(CHANGE_EVENT, onCustom as EventListener);
    };
  }, []);

  return { weekendDisplay, setWeekendDisplay: setCalendarWeekendDisplay };
}

