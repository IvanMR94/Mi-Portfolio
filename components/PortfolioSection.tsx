"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import SmartImage from "./SmartImage";
import TestimonialsSection from "./TestimonialsSection";
import { ExternalLinkIcon, EyeIcon, GithubIcon } from "./icons";

type Category = "Frontend" | "Backend" | "Full Stack" | "Mobile";

type Project = {
  title: string;
  category: Category;
  description: string;
  tags: string[];
  deploy?: string;
  repo?: string;
  monogram: string;
  images: string[];
  portrait?: boolean;
};

const projects: Project[] = [
  {
    title: "PhysaFlow",
    category: "Backend",
    description:
      "Aplicación web orientada al análisis de capacidad en centros de datos de IA. Proyecto colaborativo en el que desarrollé e integré funcionalidades de IA conversacional con RAG, respuestas en streaming e integración con APIs.",
    tags: ["Next.js", "TypeScript", "Vercel AI SDK", "Groq", "Git", "GitHub"],
    deploy: "https://physaflow-report.vercel.app/reports/stranded-capacity-index",
    repo: "https://github.com/IvanMR94/Physaflow-report",
    monogram: "PF",
    images: ["/PhysaFlow.jpg", "/PhysaFlow2.jpg", "/PhysaFlow3.jpg"],
  },
  {
    title: "NautiFlow",
    category: "Full Stack",
    description:
      "Sistema de gestión para una agencia de transporte privado de lanchas en el Delta del Tigre: flota, documentación, solicitudes de lancheros, viajes, reservas y reputación en una plataforma. Simulación laboral de NoCountry con roles ADMIN/OWNER, JWT, API REST documentada con Swagger y CI en cada PR.",
    tags: ["React 19", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Docker"],
    deploy: "https://proyecto-nautiflow-nocountry.vercel.app/",
    repo: "https://github.com/IvanMR94/G10-Latam-Equipo22-NautiFlow",
    monogram: "NF",
    images: ["/NautiFlow.jpg", "/NautiFlow2.jpg", "/NautiFlow3.jpg"],
  },
  {
    title: "JGO Technology",
    category: "Frontend",
    description:
      "Renovación y optimización del sitio web institucional de JGO Technology (tecnología médica, impresión 3D y ortopedia): estructura, contenido y UX/UI con WordPress, Elementor y Blocksy, diseño responsive y auditorías de rendimiento, accesibilidad y SEO con Google Lighthouse.",
    tags: ["WordPress", "Elementor", "Blocksy", "Responsive", "Lighthouse", "SEO"],
    deploy: "https://jgotechnology.com/",
    monogram: "JG",
    images: ["/JGO.jpg", "/JGO2.jpg", "/JGO3.jpg"],
  },
  {
    title: "ConsorcioApp",
    category: "Full Stack",
    description:
      "Plataforma integral para centralizar la administración y comunicación de consorcios: reclamos, expensas, avisos y bitácora digital con seguimiento de estados. Proyecto académico del ISPC con panel de administrador e inquilinos, backend en Django y frontend en Angular.",
    tags: ["Django", "Angular", "MySQL", "Node.js", "Git", "GitHub"],
    repo: "https://github.com/Fenix-Software-2026/ConsorcioApp",
    monogram: "CA",
    images: ["/ConsorcioApp1.jpg", "/ConsorcioApp2.jpg", "/ConsorcioApp3.jpg"],
  },
  {
    title: "ConsorcioMobile",
    category: "Mobile",
    description:
      "Versión Android de ConsorcioApp para llevar la gestión del consorcio al móvil: inicio de sesión con autenticación, panel de administrador para publicar, editar y borrar comunicados, y vista de residente con los avisos oficiales, integrada por API con el backend de la plataforma. Proyecto académico del ISPC desarrollado en Android Studio con Java y XML.",
    tags: ["Android Studio", "Java", "XML", "Android SDK", "Git", "GitHub"],
    repo: "https://github.com/Fenix-Software-2026/consorcioMobile",
    monogram: "CM",
    portrait: true,
    images: [
      "/ConsorcioMobile1.png",
      "/ConsorcioMobile2.png",
      "/ConsorcioMobile3.png",
    ],
  },
];

const ROTATE_MS = 5000;

function ProjectCarousel({
  title,
  images,
  paused,
  portrait = false,
}: {
  title: string;
  images: string[];
  paused: boolean;
  portrait?: boolean;
}) {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(true);
  const [hidden, setHidden] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [images]);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView || hidden || images.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(
      () => setActive((i) => (i + 1) % images.length),
      ROTATE_MS,
    );
    return () => clearInterval(id);
  }, [paused, inView, hidden, images.length]);

  return (
    <div
      ref={wrapRef}
      className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-950 to-blue-950 ${
        portrait
          ? "transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          : ""
      }`}
    >
      {images.map((src, index) => (
        <div
          key={src}
          aria-hidden={index !== active}
          className={`absolute inset-0 transition-opacity duration-[600ms] ease-in-out ${
            index === active ? "opacity-100" : "opacity-0"
          }`}
        >
          {portrait && (
            <SmartImage
              src={src}
              alt=""
              fill
              sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="scale-110 object-cover blur-xl"
            />
          )}
          <SmartImage
            src={src}
            alt={title}
            fill
            sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
            className={portrait ? "object-contain" : "object-cover"}
          />
        </div>
      ))}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false);
  const href = project.deploy ?? project.repo ?? "#";

  return (
    <article>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative block overflow-hidden rounded-xl border border-zinc-800"
      >
        <ProjectCarousel
          title={project.title}
          images={project.images}
          paused={hovered}
          portrait={project.portrait}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/0 transition-colors duration-300 group-hover:bg-zinc-950/75">
          <span className="flex h-14 w-14 scale-90 items-center justify-center rounded-2xl border border-zinc-700/70 bg-zinc-900/90 text-blue-400 opacity-0 shadow-xl transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
            <EyeIcon className="h-6 w-6" />
          </span>
        </div>
      </a>

      <h3 className="mt-4 text-base font-bold text-zinc-50">
        {project.title} <span className="text-zinc-300">• {project.category}</span>
      </h3>
      <p className="mt-2 text-xs uppercase tracking-wide text-zinc-500">
        {project.tags.map((tag) => (
          <span key={tag}>| {tag} </span>
        ))}
      </p>
      <p className="mt-3 text-sm leading-6 text-zinc-400">
        {project.description}
      </p>
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
        >
          <GithubIcon className="h-4 w-4" />
          Ver código en GitHub
          <ExternalLinkIcon className="h-3.5 w-3.5" />
        </a>
      )}
    </article>
  );
}

export default function PortfolioSection() {
  return (
    <div className="space-y-7">
      <SectionHeader title="Portfolio" />

      <p className="text-sm text-zinc-400">🚀 ¿Te gustan los proyectos?</p>

      <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 0.12}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      <div className="pt-12">
        <TestimonialsSection />
      </div>
    </div>
  );
}
