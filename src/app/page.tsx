import Certifications from "@/components/Certifications";
import ContactSection from "@/components/Contact";
import Experience from "@/components/Experience";
import Hackathons from "@/components/Hackathons";
import Hero from "@/components/Hero";
import Navbar from "@/components/navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <div className="landscape" aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 19 }, (_, i) => (
            <path key={i} transform={`translate(${i * 10} ${i * 9})`}
              d="M-300 410 C80 420 -120 750 320 820 S730 1030 870 1190 M620 -340 C680 270 1150 -180 1240 220 S1520 470 1700 400" />
          ))}
        </svg>
      </div>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Certifications />
        <Skills />
        <Hackathons />
        <ContactSection />
      </main>
    </>
  );
}