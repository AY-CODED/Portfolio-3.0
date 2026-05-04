"use client";

import { useEffect, useState } from "react";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Beyond Code", href: "#beyond-code" },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -80% 0px", // Trigger earlier when scrolling down
        threshold: 0,
      }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <nav className="nav hidden lg:block">
      <ul className="mt-16 w-max">
        {navItems.map((item) => (
          <li key={item.name}>
            <a
              href={item.href}
              className={`group flex items-center py-3 ${
                activeSection === item.href.substring(1)
                  ? "active"
                  : ""
              }`}
            >
              <span
                className={`nav-indicator mr-4 h-px transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 ${
                  activeSection === item.href.substring(1)
                    ? "w-16 bg-slate-200"
                    : "w-8 bg-slate-600"
                }`}
              ></span>
              <span
                className={`nav-text text-xs font-bold uppercase tracking-widest transition-all group-hover:text-slate-200 group-focus-visible:text-slate-200 ${
                  activeSection === item.href.substring(1)
                    ? "text-slate-200"
                    : "text-slate-500"
                }`}
              >
                {item.name}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
