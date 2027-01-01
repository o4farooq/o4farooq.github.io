import { useEffect } from 'react';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import '../assets/styles/Main.scss';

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
  
      setTimeout(type, speed);
    };
  
    type();
  }, []);

  return (
    <div className="container">
      <div className="about-section">
        <div className="content">

          <h1>Omer Farooq</h1>
          <h2 className="typing-line fade-in">
            I'm a <span className="typing-text highlight-text"></span>
          </h2>

          {/* Action Buttons */}
          <div className="action-buttons">
            <button className="btn projects-btn" onClick={scrollToProjects}>
              My Projects
            </button>
            <a className="btn resume-btn" href="/Omer Summer 2026 Resume.pdf" target="_blank" rel="noreferrer">
              <DescriptionOutlinedIcon /> Resume
            </a>
          </div>

          {/* Scroll Down Arrow */}
          <div
            className="down-arrow-container"
            onClick={() => {
              const section = document.getElementById("expertise");
              if (section) {
                section.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            <div className="down-arrow" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;