import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";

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
          <p>Framework Engineer Intern @ Quantiphi | Software Engineer | Generative AI &amp; AI Agents | Full-Stack Development | Google Cloud ACE &amp; Claude CCDV-F Certified</p>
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
        <p>I&apos;m a Software Engineer and Framework Engineer Intern at Quantiphi, focused on building scalable applications, backend systems, and AI-powered solutions. At Quantiphi, I&apos;ve contributed to enterprise projects involving Node.js backend integrations, conversational AI migration, Vertex AI, BigQuery analytics, and scalable notification services. My technical expertise includes React.js, Next.js, Node.js, Express.js, TypeScript, Python, PostgreSQL, and MongoDB, along with hands-on experience in Generative AI, Google ADK, RAG pipelines, and Google Cloud Platform. I&apos;m a Google Cloud Certified Associate Cloud Engineer and Claude CCDV-F certified developer.</p>
      </div>
    </section>
  );
}
