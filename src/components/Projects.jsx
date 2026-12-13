import React from "react";
import omnidriveImg from "../assets/ProjectPic/OmnidriveAi.png";
import playPartyImg from "../assets/ProjectPic/PlayParty.png"
import girigoImg from "../assets/ProjectPic/Girigo.png"

const Projects = () => {
  const projects = [
    {
      title: "Omnidrive Ai",
      image: omnidriveImg,
      description:
        "Cloud-native intelligent drive platform featuring AI vision tagging, adaptive video transcoding, resumable chunked uploads, and zero-knowledge encrypted vault.",
      tags: ["React", "Tailwind", "AWS"],
      liveUrl: "https://omnidriveai.com",
      githubUrl: "https://github.com/Abinash-Gope/omnidrive-ai-public",
    },
    {
      title: "PlayParty",
      image: playPartyImg,
      description:
        "A real-time collaborative video-watching application built with React, TypeScript, and Supabase. Syncs playback states (play/pause/seek) and live chat across peers using WebSockets.",
      tags: ["React.ts", "Tailwind", "Supabase"],
      liveUrl: "https://playparty.vercel.app",
      githubUrl: "https://github.com/Abinash-Gope/PlayParty",
    },
    {
      title: "Girigo",
      image: girigoImg,
      description:
        "A psychological horror app masquerading as a wish-granting ritual. Submit your desire, start the 24-hour curse, and try to survive the countdown.",
      tags: ["React Native", "Expo", "Tailwind"],
      liveUrl: "https://github.com/Abinash-Gope/Girigo/releases",
      githubUrl: "https://github.com/Abinash-Gope/Girigo",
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
                <div className="overflow-hidden h-40 rounded-xl border border-border bg-bg mb-5 flex items-center justify-center font-mono text-xs text-muted">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    project.title
                  )}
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
