import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MailIcon from '@mui/icons-material/Mail';
import ResumeIcon from '@mui/icons-material/DescriptionOutlined';
import SectionTitle from "./SectionTitle";
import '../assets/styles/Footer.scss';

function Footer() {
  return (
    <footer id="contact" className="page-section">
      <SectionTitle>Contact Me</SectionTitle>
      <div className="contact-buttons">
        <a className="contact-btn" href="https://www.linkedin.com/in/o4farooq/" target="_blank" rel="noreferrer">
          <LinkedInIcon />
          LinkedIn
        </a>
        <a className="contact-btn" href="mailto:o4farooq@uwaterloo.ca" target="_blank" rel="noreferrer">
          <MailIcon />
          Email
        </a>
        <a className="contact-btn" href="/Omer Fall 2027 Resume.pdf" target="_blank" rel="noreferrer">
          <ResumeIcon />
          Resume
        </a>
      </div>
    </footer>
  );
}

export default Footer;