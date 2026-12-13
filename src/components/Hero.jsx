import React from "react";

const Hero = () => {
  return (
    <section className="min-h-[calc(100vh-4rem)] flex items-center">
      <div className="max-w-5xl mx-auto px-6 py-20 w-full space-y-6">
        <div className="hero-eyebrow inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
          <span className="w-2 h-2 rounded-full bg-accent"></span>Frontend
          Developer
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.1]">
          <div className="overflow-hidden">
            <span className="hero-line block">
              Hi, I'm <span>Abinash</span>.
            </span>
          </div>
          <div className="overflow-hidden">
            <span className="hero-line block">
              I build fast, interactive web apps.
            </span>
          </div>
        </h1>
        <p className="hero-subtext max-w-xl text-base sm:text-lg text-muted leading-relaxed">
          Building responsive React interfaces, clean design, and smooth GSAP
          motion.
        </p>
        <div className="hero-cta flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#projects"
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-bg hover:opacity-90 transition-opacity"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-white hover:border-accent transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
