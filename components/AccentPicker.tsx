"use client";

import { useSyncExternalStore } from "react";
import {
  type Accent,
  accentLabels,
  accents,
  accentStorageKey,
  defaultAccent,
  isAccent,
} from "@/lib/accents";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-accent"],
  });
  return () => observer.disconnect();
}

function getSnapshot(): Accent {
  const value = document.documentElement.dataset.accent;
  return isAccent(value) ? value : defaultAccent;
}

function getServerSnapshot(): Accent {
  return defaultAccent;
}

function selectAccent(accent: Accent) {
  document.documentElement.dataset.accent = accent;
  try {
    localStorage.setItem(accentStorageKey, accent);
  } catch {
    // Storage can be blocked; the accent still applies for this visit.
  }
}

export function AccentPicker() {
  const selected = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return (
    <fieldset className="flex items-center text-xs text-muted">
      <legend className="sr-only">Accent color</legend>
      <span aria-hidden="true" className="mr-2">
        accent:
      </span>
      {accents.map((accent) => (
        <label
          key={accent}
          title={accentLabels[accent]}
          className="relative flex h-6 w-6 cursor-pointer items-center justify-center"
        >
          <input
            type="radio"
            name="accent"
            value={accent}
            checked={selected === accent}
            onChange={() => selectAccent(accent)}
            className="peer absolute inset-0 cursor-pointer appearance-none outline-none"
          />
          <span
            aria-hidden="true"
            style={{ backgroundColor: `var(--accent-${accent})` }}
            className="pointer-events-none h-3 w-3 outline-offset-2 outline-foreground peer-checked:outline-1 peer-hover:outline-1 peer-focus-visible:outline-2"
          />
          <span className="sr-only">{accentLabels[accent]}</span>
        </label>
      ))}
    </fieldset>
  );
}
