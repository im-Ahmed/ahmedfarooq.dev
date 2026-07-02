import React from "react";
import useReveal from "../hooks/useReveal";

const CATEGORIES = [
  {
    id: "01",
    title: "Languages & Markup",
    items: ["HTML", "CSS", "JavaScript", "TypeScript"],
  },
  {
    id: "02",
    title: "Frontend",
    items: ["React", "Redux Toolkit", "Tailwind CSS"],
  },
  {
    id: "03",
    title: "Backend & Databases",
    items: ["Node.js", "Express", "MongoDB", "Firebase", "JWT Auth"],
  },
  {
    id: "04",
    title: "AI Integration",
    items: ["LLMs", "Gemini APIs",],
  },
  {
    id: "05",
    title: "Tools & Workflow",
    items: [
      "Postman",
      "Cloudinary",
      "Git",
      "GitHub",
      "GitHub Copilot",
      "Vercel",
      "Netlify",
    ],
  },
  {
    id: "06",
    title: "Currently Learning",
    items: ["CI/CD", "Docker", "Kubernetes", "VPS Deployment"],
    inProgress: true,
  },
];

const SkillCategory = ({ cat }) => (
  <div
    className={`p-8 rounded-xs border ${
      cat.inProgress
        ? "border-dashed border-hairline-dark"
        : "border-hairline-dark"
    }`}
  >
    <div className="flex items-center justify-between mb-6">
      <p className="text-[12px] font-bold uppercase tracking-[0.96px] text-on-primary-mute">
        {cat.id}
      </p>
      {cat.inProgress && (
        <span className="text-[11px] font-bold uppercase tracking-[0.96px] text-on-primary-mute/70">
          In Progress
        </span>
      )}
    </div>
    <h3
      className={`text-[20px] font-bold uppercase tracking-[0.5px] mb-6 ${
        cat.inProgress ? "text-on-primary-mute" : "text-on-primary"
      }`}
    >
      {cat.title}
    </h3>
    <ul className="flex flex-wrap gap-x-3 gap-y-2">
      {cat.items.map((item) => (
        <li
          key={item}
          className={`text-[14px] tracking-[0.32px] px-3 py-1.5 rounded-xs border ${
            cat.inProgress
              ? "border-hairline-dark/60 text-on-primary-mute/70"
              : "border-hairline-dark text-on-primary-mute hover:text-on-primary hover:border-on-primary transition-colors"
          }`}
        >
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const Skills = () => {
  const [ref, visible] = useReveal();

  return (
    <div name="skills" className="w-full bg-night py-24 sm:py-32">
      <div
        ref={ref}
        className={`reveal ${visible ? "is-visible" : ""} max-w-[1200px] mx-auto px-6 sm:px-10`}
      >
        <p className="text-[12px] font-bold uppercase tracking-[0.96px] text-on-primary-mute mb-4">
          02 &mdash; Capabilities
        </p>
        <h2 className="font-display font-extrabold uppercase text-on-primary text-[32px] sm:text-[40px] md:text-[48px] leading-[1.15] tracking-[0.96px] mb-16">
          Systems index
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <SkillCategory key={cat.id} cat={cat} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;