"use client";

import { useEffect, type ReactNode } from "react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { AwardIcon, BriefcaseIcon, GraduationCapIcon } from "./icons";

type ExperienceRole = {
  period: string;
  role: string;
  intro?: string;
  bullets: string[];
  highlight?: string;
  tags?: string[];
};

type Experience = {
  company: string;
  period: string;
  location?: string;
  summary?: string;
  roles: ExperienceRole[];
};

const experiences: Experience[] = [
  {
    company: "JGO Technology",
    period: "Ago. 2026 — Nov. 2026 · Remoto",
    location: "Córdoba, Argentina · Contrato de formación · 4 meses",
    roles: [
      {
        period: "Ago. 2026 — Nov. 2026 · Remoto",
        role: "Desarrollador Web",
        intro:
          "Durante mi paso por JGO Technology participé en el desarrollo y mejora de su sitio web institucional, colaborando en la evolución de su presencia digital y en la comunicación de sus soluciones tecnológicas aplicadas al ámbito médico:",
        bullets: [
          "Colaboré en la renovación y optimización del sitio web corporativo utilizando WordPress, Elementor y Blocksy.",
          "Trabajé en la estructura, diseño y organización de contenidos para mejorar la navegación y la experiencia de usuario (UX/UI).",
          "Contribuí a mejorar la presentación digital de productos, servicios y soluciones de tecnología médica, impresión 3D y ortopedia.",
          "Participé en la actualización de secciones institucionales, contenidos comerciales y recursos visuales para fortalecer la identidad de marca.",
          "Implementé ajustes orientados al diseño responsive y la adaptación a dispositivos móviles.",
          "Realicé auditorías con Google Lighthouse para evaluar rendimiento, accesibilidad, buenas prácticas y SEO, identificando oportunidades de mejora.",
          "Colaboré en la optimización de contenidos y recursos para fortalecer la comunicación digital de la empresa.",
        ],
        tags: [
          "WordPress",
          "Elementor",
          "Blocksy",
          "UX/UI",
          "Responsive",
          "Lighthouse",
          "SEO",
        ],
      },
    ],
  },
  {
    company: "Policía de la Provincia de Córdoba",
    period: "Mar. 2023 — Actualidad · Presencial",
    roles: [
      {
        period: "Mar. 2023 — Actualidad · Presencial",
        role: "Personal Civil",
        bullets: [
          "Experiencia en el Centro de Comunicaciones y Videovigilancia, realizando monitoreo en tiempo real, gestión de incidentes y análisis de información mediante sistemas tecnológicos de seguridad.",
          "Desarrollo de habilidades transferibles al ámbito IT: resolución de problemas, análisis de información, atención al detalle, trabajo bajo presión, comunicación efectiva y adaptación a nuevas tecnologías.",
        ],
      },
    ],
  },
  {
    company: "No Country",
    period: "Jul. 2026 — Nov. 2026 · Remoto",
    roles: [
      {
        period: "Jul. 2026 · Remoto",
        role: "Backend Developer",
        bullets: [
          "Participación en un proyecto de desarrollo colaborativo como Backend Developer, trabajando en la evolución de PhysaFlow, una aplicación web orientada al análisis de capacidad en centros de datos de IA.",
          "Desarrollo e integración de funcionalidades de IA conversacional, implementando lógica de contexto y búsqueda por relevancia (RAG), procesamiento de respuestas en streaming e integración con APIs.",
          "Participación en pruebas, corrección de bugs, revisiones técnicas y trabajo colaborativo mediante Git y GitHub.",
        ],
        tags: ["Next.js", "TypeScript", "Vercel AI SDK", "Groq", "Git", "GitHub"],
      },
      {
        period: "Oct. 2026 — Nov. 2026 · Remoto",
        role: "Full Stack Developer",
        bullets: [
          "Desarrollé e integré API REST utilizando NestJS.",
          "Modelé datos y gestioné la persistencia con Prisma ORM y PostgreSQL.",
          "Implementé mecanismos de autenticación, autorización y roles de usuario.",
          "Desarrollé reglas de negocio para reservas, disponibilidad, cupos y gestión de viajes.",
          "Desarrollé interfaces y dashboards utilizando React y TypeScript.",
          "Integré funcionalidades de gestión, reseñas y comunicación mediante WhatsApp.",
          "Implementé y mantuve más de 230 pruebas automatizadas con Vitest.",
          "Participé en procesos de CI/CD y despliegues en Vercel y Render.",
          "Elaboré documentación técnica y realicé seguimiento del backlog.",
        ],
        tags: [
          "NestJS",
          "Prisma",
          "PostgreSQL",
          "React",
          "TypeScript",
          "Vitest",
        ],
      },
    ],
  },
  {
    company: "Santex",
    period: "May. 2025 — Jul. 2025 · Remoto",
    roles: [
      {
        period: "May. 2025 — Jul. 2025 · Remoto",
        role: "QA Manual",
        bullets: [
          "Participación en un proyecto real de QA y Testing para una billetera virtual llamada TALER, realizando pruebas funcionales, exploratorias, de usabilidad y validaciones de seguridad.",
          "Diseño y ejecución de casos de prueba, documentación de resultados, reporte y seguimiento de bugs, además de trabajo colaborativo bajo metodología Scrum, dailys y presentaciones técnicas.",
        ],
        tags: [
          "Testing funcional",
          "Trello",
          "Scrum",
          "Documentación de bugs",
        ],
      },
    ],
  },
];

const education = [
  {
    school: "Instituto Superior Politécnico Córdoba (ISPC)",
    period: "En curso",
    degree:
      "Tecnicatura Superior en Desarrollo Web y Aplicaciones Digitales",
  },
];

const courses = [
  { title: "QA Manual", institution: "Santex", date: "Jul. 2025" },
  {
    title: "Ciberseguridad de Google",
    institution: "Coursera",
    date: "Jun. 2025",
  },
  {
    title: "Desarrollador Full Stack Junior",
    institution: "ISPC",
    date: "Ago. 2023",
  },
  { title: "Programador", institution: "ISPC", date: "Ago. 2023" },
  {
    title: "ONE – Oracle Next Education",
    institution: "Alura Latam",
    date: "Dic. 2022",
  },
];

function SectionHeading({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <Reveal>
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-zinc-800 bg-zinc-900 text-blue-400">
          {icon}
        </span>
        <h3 className="flow-title text-xl font-bold text-zinc-50">
          {children}
        </h3>
      </div>
    </Reveal>
  );
}

export default function ResumeSection() {
  useEffect(() => {
    const blocks = Array.from(
      document.querySelectorAll<HTMLElement>("[data-resume-block]"),
    );
    const timelines = Array.from(
      document.querySelectorAll<HTMLElement>("[data-timeline]"),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            blocks.forEach((b) => b.removeAttribute("data-active"));
            entry.target.setAttribute("data-active", "");
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    blocks.forEach((b) => observer.observe(b));

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const scrollY = window.scrollY;
      const docH = document.documentElement.scrollHeight;
      const start = vh * 0.6;
      for (let i = 0; i < timelines.length; i++) {
        const tl = timelines[i];
        const fill = tl.querySelector<HTMLElement>("[data-timeline-fill]");
        if (!fill) continue;
        const rect = tl.getBoundingClientRect();
        if (rect.height === 0) continue;

        const tail = docH - (rect.bottom + scrollY);
        const end =
          i === timelines.length - 1 ? vh - tail : start;
        const denom = start - end + rect.height;
        const raw =
          denom > 0
            ? (start - rect.top) / denom
            : (vh - rect.top) / rect.height;
        const p = Math.min(1, Math.max(0, raw));
        fill.style.height = `${(p * 100).toFixed(2)}%`;

        const fillPx = p * rect.height;
        for (const dot of tl.querySelectorAll<HTMLElement>(".dot")) {
          const dRect = dot.getBoundingClientRect();
          const reach = dRect.top - rect.top + dRect.height / 2;
          if (fillPx >= reach) dot.setAttribute("data-lit", "");
          else dot.removeAttribute("data-lit");
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="space-y-10">
      <SectionHeader title="Resume" />

      <div data-resume-block>
        <SectionHeading icon={<BriefcaseIcon className="h-5 w-5" />}>
          Experiencia
        </SectionHeading>

        <ol
          data-timeline
          className="relative ml-5 mt-7 list-none space-y-9 border-l border-zinc-800"
        >
          <span
            aria-hidden
            data-timeline-fill
            className="pointer-events-none absolute -left-px top-0 w-px bg-gradient-to-b from-blue-500/60 via-blue-400/50 to-blue-300/40"
            style={{ height: "0%" }}
          />
          {experiences.map((exp) => (
            <li key={exp.company}>
              <Reveal subtle className="relative pl-6">
                <span className="dot absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-blue-500 ring-4 ring-blue-500/20" />
                <h4 className="text-base font-bold text-zinc-50">
                  {exp.company}
                </h4>
                <p className="mt-1 text-sm font-medium text-blue-500">
                  {exp.period}
                </p>
                {exp.location && (
                  <p className="mt-0.5 text-xs text-zinc-500">{exp.location}</p>
                )}
                {exp.summary && (
                  <p className="mt-2 text-sm italic leading-6 text-zinc-500">
                    {exp.summary}
                  </p>
                )}
                <div className="mt-3 space-y-5">
                  {exp.roles.map((r) => (
                    <div key={r.role}>
                      <p className="text-sm text-zinc-300">
                        {exp.roles.length > 1 && (
                          <span className="mr-2 inline-block rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-xs font-medium text-blue-400">
                            {r.period}
                          </span>
                        )}
                        {r.role}
                      </p>
                      {r.intro && (
                        <p className="mt-2 text-sm leading-6 text-zinc-400">
                          {r.intro}
                        </p>
                      )}
                      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-zinc-400 marker:text-blue-500">
                        {r.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                      {r.highlight && (
                        <p className="mt-3 border-l-2 border-blue-500 bg-blue-500/5 py-2 pl-3 text-sm leading-6 text-zinc-300">
                          <span className="font-semibold text-blue-400">
                            Logro y aporte:{" "}
                          </span>
                          {r.highlight}
                        </p>
                      )}
                      {r.tags && r.tags.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {r.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-1 text-xs text-zinc-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <div data-resume-block>
        <SectionHeading icon={<GraduationCapIcon className="h-5 w-5" />}>
          Educación
        </SectionHeading>

        <ol
          data-timeline
          className="relative ml-5 mt-7 list-none space-y-9 border-l border-zinc-800"
        >
          <span
            aria-hidden
            data-timeline-fill
            className="pointer-events-none absolute -left-px top-0 w-px bg-gradient-to-b from-blue-500/60 via-blue-400/50 to-blue-300/40"
            style={{ height: "0%" }}
          />
          {education.map((edu) => (
            <li key={edu.school}>
              <Reveal subtle className="relative pl-6">
                <span className="dot absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-blue-500 ring-4 ring-blue-500/20" />
                <h4 className="text-base font-bold text-zinc-50">
                  {edu.school}
                </h4>
                <p className="mt-1 text-sm font-medium text-blue-500">
                  {edu.period}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-zinc-300">
                  {edu.degree}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <div data-resume-block>
        <SectionHeading icon={<AwardIcon className="h-5 w-5" />}>
          Cursos y Certificaciones
        </SectionHeading>

        <ol
          data-timeline
          className="relative ml-5 mt-7 list-none space-y-9 border-l border-zinc-800"
        >
          <span
            aria-hidden
            data-timeline-fill
            className="pointer-events-none absolute -left-px top-0 w-px bg-gradient-to-b from-blue-500/60 via-blue-400/50 to-blue-300/40"
            style={{ height: "0%" }}
          />
          {courses.map((course) => (
            <li key={course.title}>
              <Reveal subtle className="relative pl-6">
                <span className="dot absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-blue-500 ring-4 ring-blue-500/20" />
                <h4 className="text-base font-bold text-zinc-50">
                  {course.title}
                </h4>
                <p className="mt-1 text-sm font-medium text-blue-500">
                  {course.date}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-zinc-300">
                  {course.institution}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}