"use client";

import { useEffect, useState } from "react";

const sections = [
  ["introduction", "معرفی پروژه"],
  ["objectives", "اهداف"],
  ["features", "امکانات"],
  ["design", "هویت بصری"],
  ["components", "طراحی رابط کاربری"],
  ["principles", "اصول تجربه کاربری"],
  ["technology", "فناوری‌ها"],
  ["conclusion", "جمع‌بندی"],
] as const;

export function ProjectOverviewNav() {
  const [active, setActive] = useState("introduction");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.05, 0.25, 0.5] },
    );
    sections.forEach(([id]) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="project-toc" aria-label="فهرست مطالب معرفی پروژه">
      {sections.map(([id, label]) => (
        <a key={id} href={`#${id}`} className={active === id ? "project-toc-active" : ""}>
          {label}
        </a>
      ))}
    </nav>
  );
}
