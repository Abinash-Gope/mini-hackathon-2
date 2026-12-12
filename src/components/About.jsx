import React from "react";

const About = () => {
  return (
    <section id="about" className="py-20 md:py-28 border-t border-border">
      <div className="max-w-5xl mx-auto px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          01 / About
        </p>
        <h2 className="about-heading mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
          A little bit about me
        </h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 about-card">
            <div className="aspect-square max-w-xs mx-auto md:mx-0 rounded-2xl border border-border bg-surface p-2 overflow-hidden">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRanqzvD0k7M4vVqKn8spqXeOM9DkBRpftr2AGsFcTIcA&s=10"
                alt="Abinash"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-5 about-text">
            <div className="text-muted leading-relaxed">
              <p>
                Who you are and your core stack (React, Tailwind CSS,
                JavaScript, GSAP).
              </p>
              <p>
                What you enjoy building and why you're doing this
                hackathon/learning challenge.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 ">
              <div className="rounded-xl border border-border bg-surface p-4">
                <p className="font-mono text-xs text-muted">Focus</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Frontend UI
                </p>
              </div>
              <div className="rounded-xl border border-border bg-surface p-4">
                <p className="font-mono text-xs text-muted">Exploring</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  GSAP Motion
                </p>
              </div>
              <div className="rounded-xl border border-border bg-surface p-4">
                <p className="font-mono text-xs text-muted">Based in</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  India
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
