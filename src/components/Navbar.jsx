import React from "react";

const Navbar = () => {
  let navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md">
      <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="nav-logo font-mono text-sm font-semibold tracking-tight text-white"
        >
          Abinash<span className="text-accent">.dev</span>
        </a>
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-item text-sm text-muted hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))} <a href="#" className="nav-item text-sm text-muted hover:text-white transition-colors">Resume</a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
