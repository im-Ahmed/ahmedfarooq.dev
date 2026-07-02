import { HiArrowNarrowRight } from "react-icons/hi";
import { data } from "../data/data.js";
import useReveal from "../hooks/useReveal";

const ProjectBand = ({ item, index }) => {
  const [ref, visible] = useReveal();
  const num = String(index + 1).padStart(2, "0");

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} relative w-full min-h-[85vh] flex items-end border-t border-hairline-dark overflow-hidden`}
    >
      {/* full-bleed screenshot, graded dark so type lands cleanly */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${item.image})` }}
      />
      <div className="absolute inset-0 bg-night/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent" />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 sm:px-10 pb-16 sm:pb-20">
        <p className="text-[12px] font-bold uppercase tracking-[0.96px] text-on-primary-mute mb-4">
          {num} &mdash; Selected Work
        </p>
        <h3 className="font-display font-extrabold uppercase text-on-primary text-[32px] sm:text-[40px] md:text-[48px] leading-[1.1] tracking-[0.96px] max-w-[700px]">
          {item.name}
        </h3>
        <p className="mt-5 max-w-[520px] text-[16px] leading-[1.7] tracking-[0.32px] text-on-primary-mute">
          {item.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href={item.live} target="_blank" rel="noopener noreferrer">
            <button className="group inline-flex items-center gap-3 rounded-pill border border-on-primary bg-night px-6 py-[18px] text-[13px] font-bold uppercase tracking-[1.17px] text-on-primary hover:bg-on-primary hover:text-night transition-colors duration-300">
              View Live
              <HiArrowNarrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </a>
          <a
            href={item.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[16px] tracking-[0.32px] text-on-primary underline underline-offset-4 decoration-hairline-dark hover:decoration-on-primary transition-colors"
          >
            Source Code &#8599;
          </a>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <div name="work" className="w-full bg-night">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 pt-24 sm:pt-32 pb-4">
        <p className="text-[12px] font-bold uppercase tracking-[0.96px] text-on-primary-mute mb-4">
          04 &mdash; Work
        </p>
        <h2 className="font-display font-extrabold uppercase text-on-primary text-[32px] sm:text-[40px] md:text-[48px] leading-[1.15] tracking-[0.96px]">
          Selected projects
        </h2>
      </div>

      <div>
        {data.map((item, i) => (
          <ProjectBand key={item.id} item={item} index={i} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
