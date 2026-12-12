import React from "react";

const Skills = () => {
  const skillGroups = [
    {
      category: "Frontend",
      items: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      category: "Animation & UI",
      items: ["GSAP", "ScrollTrigger", "Responsive Design", "Figma"],
    },
    {
      category: "Tools & Deploy",
      items: ["Git & GitHub", "Vite", "VS Code", "Vercel"],
    },
  ];

  return (
    <section id="skills" className="py-20 md:py-28 border-t border-border">
      <div className="max-w-5xl mx-auto px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          02 / Skills
        </p>
        <h2 className="skills-heading mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Tools &amp; technologies
        </h2>
      </div>
      <div className="max-w-5xl mx-auto px-6">
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="skill-card rounded-2xl border border-border bg-surface p-6 hover:border-accent/50 transition-colors"
            >
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-border bg-bg px-3 py-1.5 text-sm text-zinc-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
