import Image from "next/image";
import { Kalam } from "next/font/google";
import { ArrowUpRight, Mail } from "lucide-react";

const handwriting = Kalam({ subsets: ["latin"], weight: "400" });

export default function Hero() {
  return (
    <section id="home">
      <div className="intro">
        <div className="bio">
          <span className="status">Available for work</span>
          <h1>
            Hi, I&apos;m <span className="wave">👋</span>{" "}
            <span className="name">
              Manishkumar
              <svg aria-hidden="true" viewBox="0 0 400 24">
                <path d="M4 20Q144 -5 395 10Q309 8 150 20" />
              </svg>
            </span>
          </h1>
          <p>Framework Engineer @Quantiphi (Intern) | Backend & Full-Stack Development | Generative AI, AI Agents & RAG | 2x Google Cloud Certified – Professional Cloud Developer & ACE</p>
          <a className="cta" href="#contact">
            <Mail size={18} /> Get In Touch <ArrowUpRight size={19} />
          </a>
        </div>
        <div className="portrait">
          <div className="print">
            <Image src="/images/manish.jpeg" alt="Manishkumar Gupta" fill
              sizes="(max-width: 760px) 65vw, 340px" priority />
          </div>
          <svg className="sketch" aria-hidden="true" viewBox="0 0 400 400">
            <path d="M5 120Q50 109 51 64Q54 109 93 115Q53 124 51 168Q45 123 5 120Z" fill="var(--accent)" />
            <path d="M6 60Q25 57 26 33Q29 55 45 58Q27 61 26 80Q24 62 6 60Z" fill="var(--paper)" />
            <path d="M350 72l17 -27m-3 37 29 -15m-24 29 23 1" />
            <path className="arrow" d="M-65 308C-14 351 42 329 21 303C-3 277 -16 356 88 355M67 336L91 355L65 370" />
          </svg>
        </div>
      </div>
      <div id="about">
        <h2>About</h2>
        <article className={`notebook ${handwriting.className}`}>
          <p>I&apos;m a Software Engineer focused on backend engineering, full-stack development, and AI-powered applications.</p>
          <p>As a Framework Engineer Intern at Quantiphi, I contribute to enterprise projects involving backend integrations, conversational AI migrations, Google Cloud services, BigQuery analytics, and automated notification systems. My previous experience includes developing EdTech platforms, interview management systems, CRM applications, and corporate websites.</p>
          <p>I work with TypeScript, Python, React.js, Next.js, Node.js, NestJS, PostgreSQL, MongoDB, and Redis, with hands-on experience in API design, caching, asynchronous processing, Generative AI, AI Agents, and RAG. I apply object-oriented programming, design patterns, and low-level design principles to build efficient and maintainable software.</p>
          <p><span>Certifications:</span> Google Cloud Professional Cloud Developer (PCD), Associate Cloud Engineer (ACE), Google Enterprise Agent Development (GEAD), and Claude Certified Developer – Foundations (CCDV-F).</p>
        </article>
      </div>
    </section>
  );
}
