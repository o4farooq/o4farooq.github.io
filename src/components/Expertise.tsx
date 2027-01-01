import React from "react";
import waterlooDark from '../assets/images/UniversityOfWaterloo_logo_horiz_rgb.png';
import waterlooLight from '../assets/images/waterloo.png';

import cyberDark from '../assets/images/1200px-Cybertrucklogo.svg.png';
import cyberLight from '../assets/images/cyberLogo.png.webp';

import cadLogo    from '../assets/images/autoLogo.svg.png';
import swLogo     from '../assets/images/SolidWorks-Logo.png';
import matLogo    from '../assets/images/MatlabLogo.png';
import plusLogo   from '../assets/images/IC++Logo.svg.png';
import ansysLight from '../assets/images/ANSLogo.png';
import ansysDark  from '../assets/images/ANSYSLogo.png';
import fusionLogo from '../assets/images/fusionLogo.png';
import visualLogo from '../assets/images/Visual-Studio-Logo-2019.png';

import MedalIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
  "Dynamics II",
  "Circuits II",
  "Thermodynamics"
];

function Expertise({ mode }: { mode: string }) {
  const waterlooLogo = mode === "dark" ? waterlooLight : waterlooDark;
  const ansysLogo    = mode === "dark" ? ansysLight    : ansysDark;

  return (
    <div className="page-section" id="expertise">
      <div className="skills-grid">
        {/* Education */}
        <div className="skill panel education">
          <h1>EDUCATION</h1>

          <img
            className="waterloo-logo"
            src={waterlooLogo}
            alt="Waterloo Logo"
            draggable={false}
            onDragStart={e => e.preventDefault()}
          />

          <h3>BASc in Mechanical Engineering</h3>

          <div className="details">
            <p className="detail-text">
              <span className="detail-value">Mechatronics Specialization</span>
            </p>
            <p className="detail-text">
              Current:
              <span className="detail-value">Term 3A</span>
            </p>
          </div>
        </div>

        {/* Awards */}
        <div className="skill panel awards">
          <MedalIcon className="medal" />
          <h1>AWARDS</h1>
          <p className="award">President's Scholarship</p>
        </div>

        {/* Skills */}
        <div className="skill panel skills">
          <h1>SKILLS</h1>

          <div className="logo-slider">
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