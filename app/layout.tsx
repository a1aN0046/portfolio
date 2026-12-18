import type { Metadata } from "next";
import { LanguageProvider } from "@/components/language-provider";
import { existsSync } from "node:fs";
import { Header } from "@/components/header";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alan Liu | Electrical Engineering Portfolio",
  description:
    "Alan Liu studies electrical engineering at UCLA and builds embedded systems for wearable biosensors, robotics, and games.",
};

const themeScript = `
(() => {
  try {
    const storedTheme = localStorage.getItem("alanliu-theme");
    const theme = storedTheme === "light" || storedTheme === "dark" || storedTheme === "system" ? storedTheme : "light";
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = theme === "dark" || (theme === "system" && prefersDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);
    document.documentElement.dataset.theme = theme;
  } catch {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", prefersDark);
    document.documentElement.dataset.theme = "system";
  }
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <LanguageProvider>
          <Header hasResume={existsSync("public/resume.pdf")} />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
