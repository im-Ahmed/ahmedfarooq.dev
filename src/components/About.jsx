import React from "react";
import useReveal from "../hooks/useReveal";

const SPEC_ROWS = [
  { label: "Role", value: "Full-Stack Engineer" },
  { label: "Stack", value: "React.js · Redux · Node.js · MongoDB" },
  { label: "Focus", value: "Responsive UI, clean architecture" },
  { label: "Based in", value: "Faisalabad, Pakistan" },
  { label: "Status", value: "Open to freelance & full-time roles" },
];

const About = () => {
  const [ref, visible] = useReveal();

  return (
    <div
      name="about"
      className="w-full bg-night-soft border-t border-hairline-dark py-24 sm:py-32"
    >
      <div
        ref={ref}
        className={`reveal ${visible ? "is-visible" : ""} max-w-[1200px] mx-auto px-6 sm:px-10 grid md:grid-cols-2 gap-16`}
      >
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.96px] text-on-primary-mute mb-4">
            01 &mdash; About
          </p>
          <h2 className="font-display font-extrabold uppercase text-on-primary text-[32px] sm:text-[40px] md:text-[48px] leading-[1.15] tracking-[0.96px]">
            Building systems that hold up under real use.
          </h2>
          <p className="mt-8 text-[16px] leading-[1.7] tracking-[0.32px] text-on-primary-mute max-w-[480px]">
            I'm a full-stack developer who builds complete, production-ready web
            applications &mdash; from responsive React interfaces styled with
            Tailwind CSS, to REST APIs and databases powered by Node.js,
            MongoDB, and Firebase. I bring designs to life with clean, scalable
            code across the stack, and I integrate AI tools into my workflow to
            ship faster and build smarter features &mdash; from automated
            content generation to intelligent user-facing tools.
          </p>
        </div>

        <div className="flex flex-col justify-center">
          {SPEC_ROWS.map((row, i) => (
            <div
              key={row.label}
              className={`flex items-center justify-between py-5 ${
                i !== 0 ? "border-t border-hairline-dark" : ""
              }`}
            >
              <span className="text-[12px] font-bold uppercase tracking-[0.96px] text-on-primary-mute">
                {row.label}
              </span>
              <span className="text-[16px] tracking-[0.32px] text-on-primary text-right">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
