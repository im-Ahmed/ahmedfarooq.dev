import { Link } from "react-scroll";

const COLUMNS = [
  {
    title: "Site",
    links: [
      { label: "Home", to: "hero" },
      { label: "About", to: "about" },
      { label: "Capabilities", to: "skills" },
      { to: "experience", label: "Experience" },
      { label: "Work", to: "work" },
      { label: "Contact", to: "contact" },
    ],
  },
];

const SOCIAL = [
  { label: "GitHub", href: "https://github.com/im-Ahmed" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ahmed-farooq-09a6b2304/",
  },
  { label: "Email", href: "mailto:ahmedfarooqim3@gmail.com" },
];

const Footer = () => {
  return (
    <div className="w-full bg-night border-t border-hairline-dark px-6 sm:px-10 py-12">
      <div className="max-w-[1200px] mx-auto grid sm:grid-cols-2 gap-10">
        <div>
          <p className="text-[15px] font-extrabold uppercase tracking-[2px] text-on-primary mb-6">
            Ahmed Farooq
          </p>
          {COLUMNS.map((col) => (
            <ul key={col.title} className="flex flex-wrap gap-x-6 gap-y-2">
              {col.links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    smooth
                    duration={500}
                    className="cursor-pointer text-[12px] font-normal uppercase tracking-[0.96px] text-on-primary-mute hover:text-on-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>

        <div className="sm:text-right">
          <ul className="flex sm:justify-end flex-wrap gap-x-6 gap-y-2 mb-6">
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] font-normal uppercase tracking-[0.96px] text-on-primary-mute hover:text-on-primary transition-colors"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-[13.008px] text-on-primary-mute">
            &copy; {new Date().getFullYear()} Ahmed Farooq. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
