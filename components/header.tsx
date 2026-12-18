"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { BrandLink } from "./brand-link";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeSwitcher } from "./theme-switcher";
import { useLanguage } from "./language-provider";
import { translations } from "@/data/translations";
import { copy, email } from "@/data/portfolio";
import { usePathname } from "next/navigation";

export function Header({ hasResume }: { hasResume: boolean }) {
  const { language } = useLanguage();
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const [active, setActive] = useState("");
  const t = copy(language);
  const nav = translations[language].nav;
  const items = {
    about: nav.about,
    projects: nav.projects,
    research: t.research,
    experience: nav.experience,
    education: nav.education,
    contact: nav.contact,
  };

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    function update() {
      let current = "experience";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 150) current = section.id;
      }
      if (
        path === "/" &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      )
        current = window.location.hash === "#education" ? "education" : "contact";
      setActive(current);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);

  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <BrandLink />
        <nav id="main-nav" className={open ? "expanded" : ""} aria-label="Main">
          {Object.entries(items).map(([id, label]) => (
            <Link
              key={id}
              href={"/#" + id}
              onClick={() => setActive(id)}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="tools">
          <LanguageSwitcher />
          <ThemeSwitcher />
          <a
            className="btn resume"
            id="resume"
            href={hasResume ? "/resume.pdf" : "mailto:" + email + "?subject=Resume%20request"}
            target={hasResume ? "_blank" : undefined}
            rel="noreferrer"
          >
            {nav.resume} <ArrowUpRight size={16} />
          </a>
          <button
            className="mobile-toggle"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
