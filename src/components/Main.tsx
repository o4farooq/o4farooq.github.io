import { useEffect } from 'react';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import '../assets/styles/Main.scss';
import GearIcon from './GearIcon';
import { RESUME } from './resume';

function Main() {
  const scrollToProjects = () => {
    const section = document.getElementById("projects");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const words = ["Mechanical Engineer.", "Problem Solver.", "Designer.", "Innovator."];
    let i = 0;
    let j = 0;
    let isDeleting = false;
    let currentWord = '';
    let timer: ReturnType<typeof setTimeout>;
    const typingElement = document.querySelector(".typing-text");
  
    const type = () => {
      if (!typingElement) return;
  
      const word = words[i];
  
      if (isDeleting) {
        j--;
        currentWord = word.substring(0, j);
      } else {
        j++;
        currentWord = word.substring(0, j);
      }
  
      typingElement.textContent = currentWord;
  
      let speed = isDeleting ? 50 : 100;
  
      if (!isDeleting && j === word.length) {
        isDeleting = true;
        speed = 1000; // pause before deleting
      } else if (isDeleting && j === 0) {
        isDeleting = false;
        i = (i + 1) % words.length;
        speed = 500; // pause before typing new word
      }
  
      timer = setTimeout(type, speed);
    };
  
    type();

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="hero">
      <div className="about-section">
        <div className="content">
          {/* Section line A-A: wireframe on one side, solid on the other. */}
          <h1>
            <span className="wireframe">
              Omer
              <span className="section-line" aria-hidden="true"><i /><i /></span>
            </span>{" "}
            <span className="solid">Farooq</span>
          </h1>

          <div className="hero-row">
            <h2 className="typing-line">
              I'm a <span className="typing-text"></span>
            </h2>

            <div className="action-buttons">
              <button className="btn projects-btn" onClick={scrollToProjects}>
                <GearIcon className="btn-gear" />
                Projects
              </button>
              <a className="btn resume-btn" href={RESUME} target="_blank" rel="noreferrer">
                <DescriptionOutlinedIcon /> Resume
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Down Arrow */}
        <button
          type="button"
          className="down-arrow-container"
          aria-label="Scroll to About"
          onClick={() => {
            const section = document.getElementById("expertise");
            if (section) {
              section.scrollIntoView({ behavior: "smooth" });
            }
          }}
        >
          <span className="down-arrow" />
        </button>
      </div>
    </div>
  );
}

export default Main;