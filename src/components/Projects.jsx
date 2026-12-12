import React from "react";

const Projects = () => {
  const projects = [
    {
      title: "Project One",
      description:
        "Short 1–2 sentence summary of what it does and the problem it solves.",
      tags: ["React", "Tailwind", "GSAP"],
      liveUrl: "https://...",
      githubUrl: "https://github.com/...",
    },
    {
      title: "Project Two",
      description:
        "Short 1–2 sentence summary of what it does and the problem it solves.",
      tags: ["React", "Tailwind", "GSAP"],
      liveUrl: "https://...",
      githubUrl: "https://github.com/...",
    },
    {
      title: "Project Three",
      description:
        "Short 1–2 sentence summary of what it does and the problem it solves.",
      tags: ["React", "Tailwind", "GSAP"],
      liveUrl: "https://...",
      githubUrl: "https://github.com/...",
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-28 border-t border-border">
      <div className="max-w-5xl mx-auto px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          03 / Projects
        </p>
        <h2 className="projects-heading mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Selected work
        </h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="project-card flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 hover:border-accent/50 transition-colors"
            >
              <div>
                <div className="h-40 rounded-xl border border-border bg-bg mb-5 flex items-center justify-center font-mono text-xs text-muted">
                  {project.title}
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-bg px-2.5 py-1 font-mono text-xs text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-border flex items-center gap-5 text-sm">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-accent hover:underline"
                >
                  Live Demo ↗
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted hover:text-white transition-colors"
                >
                  GitHub →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
