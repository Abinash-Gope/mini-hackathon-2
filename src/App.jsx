import { useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const App = () => {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".nav-logo", { y: -20, opacity: 0, duration: 0.5 })
        .from(
          ".nav-item",
          { y: -20, opacity: 0, duration: 0.4, stagger: 0.08 },
          "-=0.3",
        )
        .from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.5 }, "-=0.2")
        .from(
          ".hero-line",
          { yPercent: 100, opacity: 0, duration: 0.7, stagger: 0.12 },
          "-=0.3",
        )
        .from(
          ".hero-subtext, .hero-cta",
          { y: 20, opacity: 0, duration: 0.5, stagger: 0.1 },
          "-=0.4",
        );

      gsap.from(".about-card, .about-text", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#about",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".skill-card", {
        y: 35,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#skills",
          start: "top 80%",
          once: true,
        },
      });
      gsap.from(".project-card", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#projects",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".education-line", {
        scaleY: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "#education",
          start: "top 75%",
          end: "bottom 75%",
          scrub: true,
        },
      });

      gsap.from(".education-card", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: "#education", start: "top 80%", once: true },
      });
      gsap.from(".footer-cta", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: "#contact", start: "top 85%", once: true },
      });
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
      </main>
      <Footer />
    </div>
  );
};

export default App;
