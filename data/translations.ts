export const languages = ["en", "zh", "es", "ja"] as const;

export type Language = (typeof languages)[number];
export type LocalizedText = Record<Language, string>;

export const languageOptions: Array<{
  code: Language;
  label: string;
  htmlLang: string;
}> = [
  { code: "en", label: "English", htmlLang: "en" },
  { code: "zh", label: "中文", htmlLang: "zh-CN" },
  { code: "es", label: "Español", htmlLang: "es" },
  { code: "ja", label: "日本語", htmlLang: "ja" }
];

export const translations = {
  en: {
    nav: {
      about: "About",
      education: "Education",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      resume: "Resume",
      contact: "Contact"
    },
    education: {
      heading: "Education",
      highSchoolDetail: "Graduated June 2026 | GPA: 4.0",
      highSchoolMeta: "AP courses include AP Calculus AB, AP Physics 1, AP Macroeconomics, AP English Language & Composition, and AP Literature & Composition"
    },
    projects: {
      heading: "Projects",
      roboticsTitle: "FTC Robotics",
      roboticsBody: "Robotics hardware design, CAD, drivetrain systems, and mechanical troubleshooting.",
      portfolioTitle: "Portfolio Website",
      portfolioBody: "Personal website built with Next.js, TypeScript, Tailwind CSS, GitHub, and Vercel.",
      pcTitle: "PC Building",
      pcBody: "Custom PC building with attention to performance, airflow, cable management, and reliable hardware setup."
    },
    detail: {
      backHome: "Back to Home",
      location: "Location",
      date: "Date",
      engagement: "Engagement",
      overview: "Overview",
      responsibilities: "Responsibilities",
      technicalSkills: "Technical Skills / Tools",
      learned: "What I Learned"
    },
    visits: "Visits",
    footer: "All rights reserved."
  },
  zh: {
    nav: {
      about: "关于我",
      education: "教育背景",
      experience: "工作经历",
      projects: "项目",
      skills: "技能",
      resume: "简历",
      contact: "联系方式"
    },
    education: {
      heading: "教育背景",
      highSchoolDetail: "2026 年 6 月毕业 | GPA：4.0",
      highSchoolMeta: "AP 课程包括 AP 微积分 AB、AP 物理 1、AP 宏观经济学、AP 英语语言与写作及 AP 英语文学与写作"
    },
    projects: {
      heading: "项目",
      roboticsTitle: "FTC 机器人",
      roboticsBody: "机器人硬件设计、CAD、传动系统和机械故障排查。",
      portfolioTitle: "个人作品集网站",
      portfolioBody: "使用 Next.js、TypeScript、Tailwind CSS、GitHub 和 Vercel 构建的个人网站。",
      pcTitle: "电脑组装",
      pcBody: "注重性能、散热、理线和硬件可靠性的定制电脑组装。"
    },
    detail: {
      backHome: "返回主页",
      location: "地点",
      date: "时间",
      engagement: "合作身份",
      overview: "概述",
      responsibilities: "主要职责",
      technicalSkills: "技术技能 / 工具",
      learned: "实践收获"
    },
    visits: "访问次数",
    footer: "保留所有权利。"
  },
  es: {
    nav: {
      about: "Sobre mí",
      education: "Educación",
      experience: "Experiencia",
      projects: "Proyectos",
      skills: "Habilidades",
      resume: "Currículum",
      contact: "Contacto"
    },
    education: {
      heading: "Educación",
      highSchoolDetail: "Graduado en junio de 2026 | GPA: 4.0",
      highSchoolMeta: "Cursos AP: Cálculo AB, Física 1, Macroeconomía, Lengua y Composición Inglesa, y Literatura y Composición Inglesa"
    },
    projects: {
      heading: "Proyectos",
      roboticsTitle: "Robótica FTC",
      roboticsBody: "Diseño de hardware robótico, CAD, sistemas de transmisión y diagnóstico mecánico.",
      portfolioTitle: "Sitio web de portafolio",
      portfolioBody: "Sitio personal creado con Next.js, TypeScript, Tailwind CSS, GitHub y Vercel.",
      pcTitle: "Armado de computadoras",
      pcBody: "Armado de computadoras personalizadas con atención al rendimiento, flujo de aire, cableado y confiabilidad del hardware."
    },
    detail: {
      backHome: "Volver al inicio",
      location: "Ubicación",
      date: "Fecha",
      engagement: "Tipo de colaboración",
      overview: "Resumen",
      responsibilities: "Responsabilidades",
      technicalSkills: "Habilidades técnicas / Herramientas",
      learned: "Lo que aprendí"
    },
    visits: "Visitas",
    footer: "Todos los derechos reservados."
  },
  ja: {
    nav: {
      about: "自己紹介",
      education: "学歴",
      experience: "経験",
      projects: "プロジェクト",
      skills: "スキル",
      resume: "履歴書",
      contact: "連絡先"
    },
    education: {
      heading: "学歴",
      highSchoolDetail: "2026 年 6 月卒業 | GPA：4.0",
      highSchoolMeta: "AP Calculus AB、AP Physics 1、AP Macroeconomics、AP English Language & Composition、AP Literature & Composition を履修"
    },
    projects: {
      heading: "プロジェクト",
      roboticsTitle: "FTC ロボティクス",
      roboticsBody: "ロボットのハードウェア設計、CAD、駆動系、機械的なトラブルシューティング。",
      portfolioTitle: "ポートフォリオサイト",
      portfolioBody: "Next.js、TypeScript、Tailwind CSS、GitHub、Vercel で構築した個人サイト。",
      pcTitle: "PC 組み立て",
      pcBody: "性能、エアフロー、配線、ハードウェアの信頼性を重視したカスタム PC の組み立て。"
    },
    detail: {
      backHome: "ホームに戻る",
      location: "所在地",
      date: "期間",
      engagement: "契約形態",
      overview: "概要",
      responsibilities: "担当業務",
      technicalSkills: "技術スキル / ツール",
      learned: "学んだこと"
    },
    visits: "訪問回数",
    footer: "All rights reserved."
  }
} as const;
