import { vi } from "vitest";
import "@testing-library/jest-dom/vitest";

// jsdom에는 ResizeObserver가 없어 Radix Scroll Area 등이 테스트에서 터진다.
class ResizeObserverMock {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}
globalThis.ResizeObserver = ResizeObserverMock as unknown as typeof ResizeObserver;

// jsdom 기본 confirm은 Not implemented — 본문 빈칸 확인 등에서 터진다.
globalThis.confirm = vi.fn(() => true);
