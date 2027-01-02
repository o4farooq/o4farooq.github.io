import React, { useState } from "react";
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MailIcon from '@mui/icons-material/Mail';
import ResumeIcon from '@mui/icons-material/DescriptionOutlined';
import SectionTitle from "./SectionTitle";
import { RESUME } from "./resume";
import '../assets/styles/Footer.scss';

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/o4farooq/", Icon: LinkedInIcon },
  { label: "Email", href: "mailto:o4farooq@uwaterloo.ca", Icon: MailIcon },
  { label: "Resume", href: RESUME, Icon: ResumeIcon },
];

function Footer() {
  /* The link the gold block sits on. */
  const [picked, setPicked] = useState(0);

  return (
    <footer id="contact" className="page-section">
      <SectionTitle>Contact Me</SectionTitle>
      <div className="contact-bar" style={{ "--picked": picked } as React.CSSProperties}>
        {links.map(({ label, href, Icon }, i) => (
          <a
            key={label}
            className={`contact-link${i === picked ? " picked" : ""}`}
            href={href}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={() => setPicked(i)}
            onFocus={() => setPicked(i)}
          >
            <Icon />
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
}

export default Footer;
