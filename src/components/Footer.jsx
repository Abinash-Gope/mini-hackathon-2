import React from "react";

const Footer = () => {
  return (
    <footer id="contact" className="py-20 md:py-24 border-t border-border">
      <div className="max-w-5xl mx-auto px-6">
        <div className="footer-cta space-y-6">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            05 / Contact
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Let&apos;s build something together.
          </h2>
          <p className="max-w-xl text-muted leading-relaxed">
            Open to frontend internships, freelance work, and collaborations.
            Feel free to reach out!
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 pt-6">
          <a
            href="mailto:your.email@gmail.com"
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-bg hover:opacity-90 transition-opacity"
          >
            Say Hello ↗
          </a>
          <a
            href="/resume.pdf"
            className="rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-white hover:border-accent transition-colors"
          >
            Download Resume
          </a>
        </div>
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
          <p className="font-mono text-xs">
            © {new Date().getFullYear()} Abinash. Built with React &amp; GSAP.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >GitHub</a>
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
