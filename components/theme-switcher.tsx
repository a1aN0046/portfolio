"use client";

import { Monitor, Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

const modes = ["light", "dark", "system"] as const;
export function ThemeSwitcher() {
  const [mode, setMode] = useState<(typeof modes)[number]>("light");
  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      const mode = modes.find((value) => value === root.dataset.theme) ?? "light";
      setMode(mode);
      root.classList.toggle("dark", mode === "dark" || (mode === "system" && media.matches));
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  const Icon = mode === "light" ? Moon : mode === "dark" ? Monitor : Sun;
  const next = modes[(modes.indexOf(mode) + 1) % modes.length];
  function change() {
    setMode(next);
    const root = document.documentElement;
    root.dataset.theme = next;
    root.classList.toggle(
      "dark",
      next === "dark" ||
        (next === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches),
    );
    window.localStorage.setItem("alanliu-theme", next);
  }
  return (
    <button
      className="theme"
      onClick={change}
      aria-label={"Theme: " + mode + ". Switch to " + next}
      title={"Use " + next + " theme"}
    >
      <Icon size={19} />
    </button>
  );
}
