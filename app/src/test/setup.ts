import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

if (typeof window !== "undefined") {
  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  // jsdom has no media playback, no ResizeObserver (used by Radix sliders) and no pointer capture (Radix selects).
  window.HTMLMediaElement.prototype.play = vi.fn(() => Promise.reject(new Error("no audio in tests")));
  window.HTMLMediaElement.prototype.pause = vi.fn();
  window.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  Element.prototype.hasPointerCapture ??= () => false;
  Element.prototype.releasePointerCapture ??= () => {};
  Element.prototype.scrollIntoView ??= () => {};
  URL.createObjectURL ??= () => "blob:test";
  URL.revokeObjectURL ??= () => {};
  window.scrollTo = () => {};
}
