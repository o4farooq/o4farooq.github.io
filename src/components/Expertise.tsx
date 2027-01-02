import React, { useEffect, useRef } from "react";
import waterlooDark from '../assets/images/UniversityOfWaterloo_logo_horiz_rgb.png';
import waterlooLight from '../assets/images/waterloo.png';

import cyberDark from '../assets/images/1200px-Cybertrucklogo.svg.png';
import cyberLight from '../assets/images/cyberLogo.png.webp';

import cadLogo    from '../assets/images/autoLogo.svg.png';
import swLogo     from '../assets/images/SolidWorks-Logo.png';
import matLogo    from '../assets/images/web/matlablogo.webp';
import plusLogo   from '../assets/images/web/ic-logo.webp';
import ansysLight from '../assets/images/ANSLogo.png';
import ansysDark  from '../assets/images/ANSYSLogo.png';
import fusionLogo from '../assets/images/fusionLogo.png';
import visualLogo from '../assets/images/web/visual-studio-logo-2019.webp';

import SchoolIcon from '@mui/icons-material/SchoolOutlined';
import MedalIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import ToolsIcon from '@mui/icons-material/ConstructionOutlined';
import Chip from '@mui/material/Chip';
import SectionTitle from './SectionTitle';
import '../assets/styles/Expertise.scss';

/* Moved up a term? Change CURRENT_TERM and the whole Education card follows. */
const CURRENT_TERM = "3A";
const TERMS = ["1A", "1B", "2A", "2B", "3A", "3B", "4A", "4B"];

const termState = (term: string) => {
  const ahead = TERMS.indexOf(term) - TERMS.indexOf(CURRENT_TERM);
  return ahead < 0 ? "done" : ahead === 0 ? "now" : "next";
};

const labelsFirst = [
  "Dynamics II",
  "Circuits II",
  "Thermodynamics"
];

/* Lights up whichever logo is under the mouse. The logos keep moving, so this
   checks every frame instead of relying on :hover, which can lag behind when
   the mouse is still. */
function useLogoHighlight() {
  const slider = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = slider.current;
    if (!el) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    let lit: Element | null = null;

    const light = (tile: Element | null) => {
      if (tile === lit) return;
      lit?.classList.remove("lit");
      tile?.classList.add("lit");
      lit = tile;
    };
    const follow = () => {
      const tile = document.elementFromPoint(x, y)?.closest(".logo-tile") ?? null;
      light(tile && el.contains(tile) ? tile : null);
      frame = requestAnimationFrame(follow);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      x = e.clientX;
      y = e.clientY;
      if (!frame) follow();
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      light(null);
    };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", stop);
    return () => {
      stop();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", stop);
    };
  }, []);

  return slider;
}

/* The boxes rise together the first time any of them scrolls into view. On
   phones they are stacked, so each one rises when it is reached. */
function useRise() {
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!grid.current) return;
    const boxes = Array.from(grid.current.children);
    const stacked = window.matchMedia("(max-width: 768px)");
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        (stacked.matches ? [entry.target] : boxes).forEach(box => {
          box.classList.add("shown");
          observer.unobserve(box);
        });
      }),
      { threshold: 0.2 }
    );
    boxes.forEach(box => observer.observe(box));
    return () => observer.disconnect();
  }, []);

  return grid;
}

function Expertise({ mode }: { mode: string }) {
  const logoSlider = useLogoHighlight();
  const grid = useRise();
  const waterlooLogo = mode === "dark" ? waterlooLight : waterlooDark;
  const ansysLogo    = mode === "dark" ? ansysLight    : ansysDark;

  return (
    <div className="page-section" id="expertise">
      <SectionTitle>About Me</SectionTitle>
      <p className="about-line">
        Waterloo Mechanical Engineering.{" "}
        <span className="aside">
          Fluent in CAD, GD&amp;T and <span className="quote">“it worked in SolidWorks.”</span>
        </span>
      </p>
      <div className="skills-grid" ref={grid}>
        {/* Education */}
        <div className="skill panel education">
          <div className="tile-head">
            <SchoolIcon className="meta-icon" />
            <h1>EDUCATION</h1>
          </div>

          <img
            className="waterloo-logo"
            src={waterlooLogo}
            alt="Waterloo Logo"
            draggable={false}
            onDragStart={e => e.preventDefault()}
          />

          <h3><span className="degree-type">BASc in</span> <span className="underlined">Mechanical Engineering</span></h3>

          <div className="details">
            <div className="detail-row">
              <p className="detail-value">Mechatronics Specialization</p>
              <p className="detail-value term">Term {CURRENT_TERM}</p>
            </div>
            <ol className="term-track" aria-label="Progress through the degree">
              {TERMS.map(term => (
                <li key={term} className={termState(term)} aria-current={term === CURRENT_TERM ? "step" : undefined}>
                  {term}
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Awards */}
        <div className="skill panel awards">
          <div className="tile-head">
            <MedalIcon className="meta-icon" />
            <h1>AWARDS</h1>
          </div>
          <p className="award">President's Scholarship</p>
        </div>

        {/* Skills */}
        <div className="skill panel skills">
          <div className="tile-head">
            <ToolsIcon className="meta-icon" />
            <h1>SKILLS</h1>
          </div>

          <div className="logo-slider" ref={logoSlider}>
            <div className="logo-track">
              {[...Array(4)].map((_, i) => (
                <React.Fragment key={i}>
                  <div className="logo-tile">
                    <img src={cadLogo} alt={i === 0 ? "CAD" : ""} draggable={false} onDragStart={e => e.preventDefault()} />
                  </div>
                  <div className="logo-tile">
                    <img src={visualLogo} alt={i === 0 ? "Visual Studio" : ""} draggable={false} onDragStart={e => e.preventDefault()} />
                  </div>
                  <div className="logo-tile wide">
                    <img src={swLogo} alt={i === 0 ? "SolidWorks" : ""} draggable={false} onDragStart={e => e.preventDefault()} />
                  </div>
                  <div className="logo-tile">
                    <img src={matLogo} alt={i === 0 ? "MATLAB" : ""} draggable={false} onDragStart={e => e.preventDefault()} />
                  </div>
                  <div className="logo-tile">
                    <img src={plusLogo} alt={i === 0 ? "C++" : ""} draggable={false} onDragStart={e => e.preventDefault()} />
                  </div>
                  <div className="logo-tile wide">
                    <img src={ansysLogo} alt={i === 0 ? "Ansys" : ""} draggable={false} onDragStart={e => e.preventDefault()} />
                  </div>
                  <div className="logo-tile">
                    <img src={fusionLogo} alt={i === 0 ? "Fusion 360" : ""} draggable={false} onDragStart={e => e.preventDefault()} />
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Expertise;