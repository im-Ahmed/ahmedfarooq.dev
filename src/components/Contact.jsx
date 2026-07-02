import React from "react";
import useReveal from "../hooks/useReveal";

const Contact = () => {
  const [ref, visible] = useReveal();
  const handleSubmit = ()=>{
    form.reset();
  } 
  return (
    <div
      name="contact"
      className="w-full bg-night-soft border-t border-hairline-dark py-24 sm:py-32"
    >
      <div
        ref={ref}
        className={`reveal ${visible ? "is-visible" : ""} max-w-[1200px] mx-auto px-6 sm:px-10 grid md:grid-cols-2 gap-16`}
      >
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.96px] text-on-primary-mute mb-4">
            05 &mdash; Contact
          </p>
          <h2 className="font-display font-extrabold uppercase text-on-primary text-[32px] sm:text-[40px] md:text-[48px] leading-[1.1] tracking-[0.96px]">
            Let&apos;s build something.
          </h2>
          <p className="mt-6 max-w-[440px] text-[16px] leading-[1.7] tracking-[0.32px] text-on-primary-mute">
            Have a project in mind, or just want to talk shop? My inbox is
            open.
          </p>

          <a
            href="mailto:ahmedfarooqim3@gmail.com"
            className="mt-10 inline-flex items-center gap-3 rounded-pill border border-on-primary bg-night px-6 py-[18px] text-[13px] font-bold uppercase tracking-[1.17px] text-on-primary hover:bg-on-primary hover:text-night transition-colors duration-300"
          >
            Email Me
          </a>

          <div className="flex flex-wrap gap-x-8 gap-y-3 mt-10">
            <a
              href="https://github.com/im-Ahmed"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[16px] tracking-[0.32px] text-on-primary underline underline-offset-4 decoration-hairline-dark hover:decoration-on-primary transition-colors"
            >
              GitHub &#8599;
            </a>
            <a
              href="https://www.linkedin.com/in/ahmed-farooq-09a6b2304/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[16px] tracking-[0.32px] text-on-primary underline underline-offset-4 decoration-hairline-dark hover:decoration-on-primary transition-colors"
            >
              LinkedIn &#8599;
            </a>
            <a
              href="/Ahmed_Farooq_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[16px] tracking-[0.32px] text-on-primary underline underline-offset-4 decoration-hairline-dark hover:decoration-on-primary transition-colors"
            >
              Resume &#8599;
            </a>
          </div>
        </div>

        <form
          action="https://getform.io/f/bkkgzrxb"
          method="POST"
          className="flex flex-col gap-4"
        >
          <input
            className="bg-light text-ink placeholder:text-ink-mute text-[16px] tracking-[0.32px] rounded-xs border border-hairline-light px-4 py-3 focus:outline-none focus:border-ink"
            type="text"
            placeholder="Name"
            name="name"
            required
          />
          <input
            className="bg-light text-ink placeholder:text-ink-mute text-[16px] tracking-[0.32px] rounded-xs border border-hairline-light px-4 py-3 focus:outline-none focus:border-ink"
            type="email"
            placeholder="Email"
            name="email"
            required
          />
          <textarea
            className="bg-light text-ink placeholder:text-ink-mute text-[16px] tracking-[0.32px] rounded-xs border border-hairline-light px-4 py-3 focus:outline-none focus:border-ink resize-none"
            name="message"
            rows="5"
            placeholder="Message"
            required
          />
          <button
          onClick={handleSubmit}
            type="submit"
            className="mt-2 self-start inline-flex items-center gap-3 rounded-pill border border-on-primary bg-night px-6 py-[18px] text-[13px] font-bold uppercase tracking-[1.17px] text-on-primary hover:bg-on-primary hover:text-night transition-colors duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
