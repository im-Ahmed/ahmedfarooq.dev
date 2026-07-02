import useReveal from "../hooks/useReveal";

const EXPERIENCE = [
  {
    id: "01",
    role: "Full-Stack Developer",
    company: "Company Name",
    dates: "2024 — Present",
    description:
      "Built and maintained full-stack features using React, Node.js, and MongoDB. Integrated JWT authentication and Cloudinary media handling, and used AI tools (OpenAI API, GitHub Copilot) to speed up development and ship intelligent features.",
  },
  {
    id: "02",
    role: "Frontend Developer",
    company: "Company Name",
    dates: "2023 — 2024",
    description:
      "Developed responsive, accessible interfaces with React and Tailwind CSS. Collaborated on API integration and used Postman for endpoint testing across the team's backend services.",
  },
  {
    id: "03",
    role: "Freelance Web Developer",
    company: "Self-Employed",
    dates: "2022 — 2023",
    description:
      "Designed and shipped client websites end-to-end — from UI to deployment on Vercel and Netlify — handling everything from scoping to delivery independently.",
  },
];

const ExperienceRow = ({ item, isFirst }) => (
  <div
    className={`py-10 grid md:grid-cols-[200px_1fr] gap-4 md:gap-12 ${
      !isFirst ? "border-t border-hairline-dark" : ""
    }`}
  >
    <div>
      <p className="text-[12px] font-bold uppercase tracking-[0.96px] text-on-primary-mute mb-2">
        {item.id}
      </p>
      <p className="text-[13.008px] tracking-[0.32px] text-on-primary-mute">
        {item.dates}
      </p>
    </div>

    <div>
      <h3 className="text-[20px] sm:text-[24px] font-bold uppercase tracking-[0.5px] text-on-primary">
        {item.role}
      </h3>
      <p className="text-[14px] font-bold uppercase tracking-[0.96px] text-on-primary-mute mt-1 mb-4">
        {item.company}
      </p>
      <p className="text-[16px] leading-[1.7] tracking-[0.32px] text-on-primary-mute max-w-[620px]">
        {item.description}
      </p>
    </div>
  </div>
);

const Experience = () => {
  const [ref, visible] = useReveal();

  return (
    <div
      name="experience"
      className="w-full bg-night-soft border-t border-hairline-dark py-24 sm:py-32"
    >
      <div
        ref={ref}
        className={`reveal ${visible ? "is-visible" : ""} max-w-[1200px] mx-auto px-6 sm:px-10`}
      >
        <p className="text-[12px] font-bold uppercase tracking-[0.96px] text-on-primary-mute mb-4">
          03 &mdash; Experience
        </p>
        <h2 className="font-display font-extrabold uppercase text-on-primary text-[32px] sm:text-[40px] md:text-[48px] leading-[1.15] tracking-[0.96px] mb-16">
          Career log
        </h2>

        <div>
          {EXPERIENCE.map((item, i) => (
            <ExperienceRow key={item.id} item={item} isFirst={i === 0} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;