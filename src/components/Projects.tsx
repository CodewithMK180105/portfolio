"use client";

import Link from "next/link";
import { Play, FileText } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { motion } from "framer-motion";
import ImageCarousel from "@/components/ImageCarousel";

export default function Projects() {
  const projects = [
    {
      title: "Seekr",
      duration: "December 2026",
      image: [
        "/images/seekr-1.png",
        "/images/seekr-2.png",
        "/images/seekr-3.png",
      ],
      description:
        "An autonomous AI hybrid search and research engine combining PostgreSQL full-text and pgvector semantic retrieval via Reciprocal Rank Fusion (92.5% Recall@10, 49ms P95), SSRF-hardened on-demand BullMQ web discovery, prompt-injection-guarded RAG synthesis with verified citations, Redis and pgvector semantic caching, Lua sliding-window rate limiting, and Prometheus telemetry.",
      techStack: [
        "Next.js",
        "TypeScript",
        "Express.js",
        "PostgreSQL",
        "pgvector",
        "Redis",
        "BullMQ",
        "Prisma",
        "Gemini API",
        "Tailwind CSS",
      ],
      links: {
        github: "https://github.com/CodewithMK180105/seekr",
        demo: "https://seekr.mkgupta.in/",
        presentation: "",
      },
    },
    {
      title: "MailPilot",
      duration: "December 2026",
      image: [
        "/images/mailpilot-1.png",
        "/images/mailpilot-2.png",
        "/images/mailpilot-3.png",
      ],
      description:
        "MailPilot is a full-stack bulk email automation platform that enables users to create personalized email campaigns, import recipients from CSV and Excel files, manage dynamic templates, schedule email delivery, and monitor real-time campaign progress and delivery reports.",
      techStack: [
        "Next.js",
        "TypeScript",
        "NestJS",
        "PostgreSQL",
        "Prisma ORM",
        "Redis & BullMQ",
        "SendGrid API",
        "Tailwind CSS",
      ],
      links: {
        github: "https://github.com/CodewithMK180105/mailpilot",
        demo: "https://mailpilot.mkgupta.in/",
        presentation: "",
      },
    },
    {
      title: "KeepMyNotes",
      duration: "December 2026",
      image: [
        "/images/keepmynotes-1.png",
        "/images/keepmynotes-2.png",
        "/images/keepmynotes-3.png",
      ],
      description:
        "KeepMyNotes is a real-time collaborative whiteboard that combines freehand drawing, flowcharts, rich text, Markdown, Mermaid diagrams, and code editing. It supports Google authentication, role-based sharing, comments, version history, and cloud-based storage.",
      techStack: [
        "Next.js & React",
        "Node.js",
        "TypeScript & JavaScript",
        "PostgreSQL (Neon)",
        "Socket.IO",
        "Cloudinary",
        "Google OAuth 2.0 & JWT",
      ],
      links: {
        github: "https://github.com/CodewithMK180105/keepmynotes",
        demo: "https://keepmynotes.mkgupta.in/",
        presentation: "",
      },
    },
    {
      title: "EduTrace AI",
      duration: "March 2026",
      image: [
        "/images/edutrace-transcript.jpeg",
        "/images/edutrace-transcript-log.jpeg",
        "/images/edutrace-mcq.jpeg",
        "/images/edutrace-mcq-result.jpeg",
      ],
      description:
        "An AI-powered learning platform that transforms YouTube lectures into interactive study experiences through transcript generation, AI-powered summaries, quizzes, contextual doubt resolution, classroom collaboration, multilingual PDF generation, and gamified learning.",
      techStack: [
        "Next.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "n8n",
        "Tailwind CSS",
        "SERP API",
      ],
      links: {
        github: "https://github.com/CodewithMK180105/EduTrace-Ai",
        demo: "https://youtu.be/W2O-F-VXsIA?si=UsG8lUt15M3vpcGH",
        presentation: "",
      },
    },
    {
      title: "DevSprint",
      duration: "July 2026",
      image: [
        "/images/devsprint-dashboard.png",
        "/images/devsprint-graphs.png",
        "/images/devsprint-calendars.png",
        "/images/devsprint-settings.png",
      ],
      description:
        "A collaborative project management platform with workspaces, task tracking, role-based collaboration, event-driven automations, email notifications, and real-time workflow management.",
      techStack: [
        "React.js",
        "Redux Toolkit",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Prisma",
        "Clerk",
        "Inngest",
      ],
      links: {
        github: "https://github.com/CodewithMK180105/DevSprint",
        demo: "dev-sprints.netlify.app/",
        presentation: "",
      },
    },
  ];

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="scroll-mt-24"
    >
      <h2 className="heading">My Projects</h2>

      <div className="showcase">
        {projects.map((project) => (
          <div
            key={project.title}
            className="project group"
          >
            <div className="screen">
              <ImageCarousel images={project.image} contain={true} />
            </div>

            <div className="summary">
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 transition-colors group-hover:text-orange-600 dark:text-slate-100 dark:group-hover:text-sky-400">
                {project.title}
              </h3>

              <p className="mt-1 text-xs sm:text-sm text-zinc-500 dark:text-slate-400">
                {project.duration}
              </p>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-slate-300">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="technology"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-6 flex flex-wrap gap-2.5 sm:gap-3">
                {project.links.github && (
                  <Link
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-zinc-700 shadow-xs transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 hover:scale-[1.03] active:scale-95 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    <FaGithub size={15} />
                    GitHub
                  </Link>
                )}

                {project.links.demo && (
                  <Link
                    href={project.links.demo.startsWith("http") ? project.links.demo : `https://${project.links.demo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-zinc-700 shadow-xs transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 hover:scale-[1.03] active:scale-95 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    <Play size={14} className="fill-current" />
                    Demo
                  </Link>
                )}

                {project.links.presentation && (
                  <Link
                    href={project.links.presentation}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-zinc-700 shadow-xs transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 hover:scale-[1.03] active:scale-95 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    <FileText size={15} />
                    Presentation
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
