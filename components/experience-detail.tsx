"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "./language-provider";
import { PhotoGallery } from "./photo-gallery";
import type { Experience } from "@/data/experiences";
import { translations } from "@/data/translations";
import { copy } from "@/data/portfolio";

export function ExperienceDetail({ experience: job }: { experience: Experience }) {
  const { language: lang } = useLanguage();
  const text = translations[lang].detail;
  const t = copy(lang);
  const back = (
    <Link href="/#experience" className="inline-link">
      <ArrowLeft size={17} />
      {t.work}
    </Link>
  );
  return (
    <main className="wrap detail">
      {back}
      <article>
        <div className="overline">
          {t.client} · {job.company}
        </div>
        <h1>{job.role[lang]}</h1>
        <p className="byline">
          Domorn LLC · {t.seasonal} · {t.vendor}
        </p>
        <p>
          {job.location[lang]} · {job.date[lang]}
        </p>
        <section>
          <h2>{text.overview}</h2>
          <p>{t.vendorIntro}</p>
          <p>{job.overview[lang]}</p>
          {job.photos && job.photos.length > 0 && (
            <div className="experience-gallery" data-client={job.slug}>
              <PhotoGallery
                variant="experience"
                photos={job.photos.map((photo) => ({ ...photo, caption: photo.caption[lang] }))}
              />
            </div>
          )}
        </section>
        <section>
          <h2>{text.responsibilities}</h2>
          <ul>
            {job.responsibilities[lang].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>{text.technicalSkills}</h2>
          <div className="tags">
            {job.tools[lang].map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </section>
        <section>
          <h2>{text.learned}</h2>
          <ul>
            {job.learned[lang].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </article>
      {back}
    </main>
  );
}
