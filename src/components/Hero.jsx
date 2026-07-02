import { HiArrowNarrowRight } from "react-icons/hi";
import { Link } from "react-scroll";

const Hero = () => {
  return (
    <div
      name="hero"
      className="relative w-full min-h-screen flex items-end bg-night overflow-hidden"
    >
      {/* signature engineering-blueprint texture — the only decorative layer */}
      <div className="absolute inset-0 blueprint-grid" />
      <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-transparent" />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 sm:px-10 pb-20 sm:pb-28">
        <p className="animate-rise-in text-[12px] font-bold uppercase tracking-[0.96px] text-on-primary-mute mb-6">
          Full-Stack Web Developer &mdash; Based in Pakistan
        </p>

        <h1
          className="animate-rise-in font-display font-extrabold uppercase text-on-primary
            text-[40px] leading-[0.98] tracking-[0.9px]
            sm:text-[48px] sm:leading-[1.0] sm:tracking-[0.96px]
            md:text-[60px] md:leading-[1.05] md:tracking-[1.2px]
            lg:text-[80px] lg:leading-[0.95] lg:tracking-[1.6px]"
          style={{ animationDelay: "0.1s" }}
        >
          Ahmed Farooq
        </h1>

        <p
          className="animate-rise-in mt-6 max-w-[560px] text-[16px] leading-[1.7] tracking-[0.32px] text-on-primary-mute"
          style={{ animationDelay: "0.2s" }}
        >
          I design and build responsive, production-ready web applications
          &mdash; from storefronts to AI-Powered internal tools &mdash; with React.js,
          Node.js, and clean, maintainable JavaScript.
        </p>

        <div
          className="animate-rise-in mt-10"
          style={{ animationDelay: "0.3s" }}
        >
          <Link to="work" smooth duration={500}>
            <button className="group inline-flex items-center gap-3 rounded-pill border border-on-primary bg-night px-6 py-[18px] text-[13px] font-bold uppercase tracking-[1.17px] text-on-primary hover:bg-on-primary hover:text-night transition-colors duration-300">
              View Work
              <HiArrowNarrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
