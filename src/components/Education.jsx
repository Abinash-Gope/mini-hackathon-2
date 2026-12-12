import React from "react";

const Education = () => {
  const educationList = [
    {
      period: "2026 – Present",
      title: "Frontend & Interactive Web Development",
      institution: "Sheryians Coding School",
      description:
        "Learning modern React, Tailwind CSS, and GSAP motion design through hands-on projects.",
    },
    {
      period: "2025 – Present",
      title: "B.Tech in Computer Science Engineer",
      institution: "Centurion University",
      description:
        "Building strong fundamentals in Data Structures, Algorithms, Operating Systems, and full-stack software engineering.",
    },
    {
      period: "2021 – 2024",
      title: "Diploma",
      institution: "Mayurbhanj School of Engineering",
      description:
        "Completed foundational engineering coursework, technical problem-solving, and hands-on lab projects.",
    },
  ];

  return (
    <section id="education" className="py-20 md:py-28 border-t border-border">
      <div className="max-w-5xl mx-auto px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          04 / Education
        </p>
        <h2 className="education-heading mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Education &amp; journey
        </h2>
        <div className="mt-10 relative pl-8 space-y-8">
          <div className="absolute left-0 top-2 bottom-2 w-px bg-border" />
          <div className="education-line absolute left-0 top-2 bottom-2 w-px bg-accent origin-top" />
          {educationList.map((item) => (
            <div
              key={item.title}
              className="education-card relative rounded-2xl border border-border bg-surface p-6"
            >
              <span className="absolute -left-[37px] top-6 w-2.5 h-2.5 rounded-full bg-accent ring-4 ring-bg"></span>
              <p className="font-mono text-xs text-accent">{item.period}</p>
              <h3 className="mt-1 text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="text-sm text-muted">{item.institution}</p>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
