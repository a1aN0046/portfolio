"use client";

import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  CarFront,
  ChevronDown,
  Cpu,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Monitor,
  Bot,
  CodeXml,
  CircuitBoard,
  BriefcaseBusiness,
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "./language-provider";
import { translations } from "@/data/translations";
import { experiences } from "@/data/experiences";
import { copy, email, github, linkedin, repo } from "@/data/portfolio";
import { ProjectDeck } from "./project-deck";
import { VisitCounter } from "./visit-counter";

const clients = ["openai", "apple", "meta", "franklinwh", "juul-labs"].map(
  (slug) => experiences.find((job) => job.slug === slug)!,
);

function Socials() {
  return (
    <div className="socials">
      <a href={linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
        <Linkedin />
      </a>
      <a href={github} aria-label="GitHub" target="_blank" rel="noreferrer">
        <Github />
      </a>
      <a href={"mailto:" + email} aria-label="Email">
        <Mail />
      </a>
    </div>
  );
}

function Board() {
  return (
    <div className="diagram" aria-hidden="true">
      <img src="/devboard.webp" width="1536" height="1024" alt="" fetchPriority="high" />
      <svg viewBox="0 0 580 402" fill="none">
        <g stroke="currentColor" strokeWidth="1.1">
          <path d="M299 195 188 84H78 M390 244l76 76h78 M126 275l-66 66H12" />
          {[
            [299, 195],
            [390, 244],
            [126, 275],
          ].map(([x, y]) => (
            <g key={x}>
              <circle cx={x} cy={y} r="7" fill="white" stroke="none" />
              <circle cx={x} cy={y} r="4" fill="currentColor" stroke="none" />
            </g>
          ))}
        </g>
        <g fill="currentColor">
          <text x="78" y="74">
            MCU
          </text>
          <text x="544" y="310" textAnchor="end">
            GPIO
          </text>
          <text x="12" y="331">
            USB-C
          </text>
        </g>
      </svg>
    </div>
  );
}

export function HomeContent({ showVisits }: { showVisits: boolean }) {
  const { language: lang } = useLanguage();
  const t = copy(lang);
  const { projects, education, visits } = translations[lang];

  return (
    <main>
      <section className="hero" id="about" data-nav>
        <div className="wrap hero-inner">
          <div className="identity">
            <div className="place">
              <MapPin size={16} />
              Los Angeles, CA
            </div>
            <h1>
              Alan Liu<span>.</span>
            </h1>
            <div className="major">
              {t.study} <a href="#education">UCLA</a>
            </div>
            <p>{t.intro}</p>
            <div className="actions">
              <a href="#projects" className="btn primary">
                {t.view}
                <ArrowDown size={17} />
              </a>
              <Socials />
            </div>
          </div>
          <Board />
        </div>
      </section>
      <div className="wrap">
        <section id="projects" className="block-section projects" data-nav>
          <h2>{t.projects}</h2>
          <ProjectDeck />
          <div className="mini-grid">
            <a className="mini" href={repo} target="_blank" rel="noreferrer">
              <span className="tile">
                <CodeXml />
              </span>
              <div>
                <h3>
                  {projects.portfolioTitle} <ArrowUpRight size={17} />
                </h3>
                <p>{projects.portfolioBody}</p>
              </div>
            </a>
            <div className="mini">
              <span className="tile">
                <Monitor />
              </span>
              <div>
                <h3>{projects.pcTitle}</h3>
                <p>{projects.pcBody}</p>
              </div>
            </div>
          </div>
        </section>
        <section id="research" className="block-section reveal" data-nav>
          <h2>{t.research}</h2>
          <article className="entry">
            <span className="tile university">UCLA</span>
            <div>
              <div className="row">
                <h3>{t.labRole}</h3>
                <time>Oct 2026 – {t.now}</time>
              </div>
              <div className="byline">UCLA I²BL · Samueli School of Engineering</div>
              <p>{t.lab}</p>
              <div className="tags">
                <span>PCB Rework</span>
                <span>Altium Designer</span>
                <span>UART</span>
                <span>J-Link</span>
              </div>
              <details>
                <summary className="inline-link">
                  <BookOpen size={17} />
                  {t.labMore}
                  <ChevronDown size={16} />
                </summary>
                <ul>
                  {t.labSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </details>
            </div>
          </article>
        </section>
        <section id="experience" className="block-section reveal" data-nav>
          <h2>{t.work}</h2>
          <article className="entry">
            <span className="tile">
              <BriefcaseBusiness />
            </span>
            <div>
              <div className="row">
                <h3>{clients[0].role[lang]}</h3>
                <time>Jun 2024 – {t.now}</time>
              </div>
              <div className="byline">
                Domorn LLC · {t.seasonal} · {t.vendor}
              </div>
              <p>{t.vendorIntro}</p>
              <div className="clients">
                {clients.map((job) => (
                  <Link key={job.slug} className="client" href={"/experience/" + job.slug}>
                    <div>
                      <h4>{job.company}</h4>
                      <time>
                        {t.seasonal} · {job.date[lang]}
                      </time>
                    </div>
                    <p>{job.summary[lang]}</p>
                    <ArrowUpRight size={18} />
                  </Link>
                ))}
              </div>
            </div>
          </article>
        </section>
        <section id="teams" className="block-section reveal" data-nav>
          <h2>{t.teamsHeading}</h2>
          <article className="entry">
            <span className="tile">
              <CarFront />
            </span>
            <div>
              <div className="row">
                <h3>Bruin Formula Racing</h3>
                <time>Fall 2026 – {t.now}</time>
              </div>
              <div className="byline">{t.racing} · UCLA</div>
              <p>{t.racingBody}</p>
            </div>
          </article>
          <article className="entry">
            <span className="tile">
              <Bot />
            </span>
            <div>
              <div className="row">
                <h3>FTC Robotics</h3>
                <time>2024 – 2026</time>
              </div>
              <div className="byline">{t.robot}</div>
              <p>{t.robotBody}</p>
            </div>
          </article>
          <a className="entry" href="#projects">
            <span className="tile">
              <Cpu />
            </span>
            <div>
              <div className="row">
                <h3>
                  Elemental Quest: The Six Trials <ArrowUpRight size={18} />
                </h3>
                <time>Fall 2026</time>
              </div>
              <div className="byline">Embedded Motion Recognition · UCLA ENGR 1IT</div>
            </div>
          </a>
        </section>
        <div className="block-section background reveal">
          <section id="education">
            <h2>{education.heading}</h2>
            <h3>University of California, Los Angeles</h3>
            <p>
              Samueli School of Engineering
              <br />
              {t.degree}
            </p>
            <h3>Contra Costa Christian School</h3>
            <p>{education.highSchoolDetail}</p>
          </section>
          <section id="skills">
            <h2>{t.skills}</h2>
            <div className="skill-line">
              <CircuitBoard />
              <p>PCB assembly & rework, soldering, bench testing, sensor calibration, UART, STM32</p>
            </div>
            <div className="skill-line">
              <CodeXml />
              <p>
                C, C++, Python, Altium Designer, SolidWorks, Onshape, Keil µVision, J-Link, SSCOM,
                EmbeddedML, GitHub
              </p>
            </div>
          </section>
        </div>
      </div>
      <footer id="contact" data-nav>
        <div className="wrap">
          <h2>{t.contact}</h2>
          <div className="row">
            <a className="address" href={"mailto:" + email}>
              {email}
              <ArrowUpRight />
            </a>
            <Socials />
          </div>
          <div className="copyright">
            © 2026 Alan Liu {showVisits && <VisitCounter label={visits} locale={lang} />}
            <a href="#about" aria-label="Back to top">
              <ArrowUp size={20} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
