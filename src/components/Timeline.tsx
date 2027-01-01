// src/components/Timeline.tsx

import React from "react";
import Chip from "@mui/material/Chip";

import teslaLogo from "../assets/images/Tesla Logo.png";
import owensLogo from "../assets/images/owensLogo.png";
import almagLogo from "../assets/images/almagLogo.webp";
import visionLogo from "../assets/images/VISION_Visuel-Post-Windoor-2023_V3.jpg";

import "../assets/styles/Timeline.scss";

interface TimelineProps {
  mode: "light" | "dark";
}

const labelsTesla = [
  "AutoCAD",
  "DFM",
  "GD&T",
  "Lean Six Sigma",
];

const labelsOwens = [
  "AutoCAD",
  "DFM",
  "GD&T",
  "Lean Six Sigma",
];

const labelsAlmag = [
  "AutoCAD",
  "DFM",
  "GD&T",
  "Lean Six Sigma",
];

const labelsVision = [
  "AutoCAD",
  "3D Printing",
  "Root Cause Analysis",
];

const Timeline: React.FC<TimelineProps> = ({ mode }) => {
  return (
    <div id="history">
      <div className="items-container">

        <h1 className="timeline-header">
          Experience
        </h1>

        <div className={`vt-container ${mode}`}>
          <div className="content">

            {/* ========================= */}
            {/* RADIO BUTTONS */}
            {/* ========================= */}

            <input
              type="radio"
              name="slider"
              id="tesla"
              defaultChecked
            />

            <input
              type="radio"
              name="slider"
              id="owens"
            />

            <input
              type="radio"
              name="slider"
              id="almag"
            />

            <input
              type="radio"
              name="slider"
              id="vision"
            />


            {/* ========================= */}
            {/* COMPANY LOGOS */}
            {/* ========================= */}

            <div className="list">

              <label
                htmlFor="tesla"
                className="tesla"
              >
                <img
                  src={teslaLogo}
                  alt="Tesla"
                  className="tab-logo"
                />
              </label>


              <label
                htmlFor="owens"
                className="owens"
              >
                <img
                  src={owensLogo}
                  alt="Owens Corning"
                  className="tab-logo"
                />
              </label>


              <label
                htmlFor="almag"
                className="almag"
              >
                <img
                  src={almagLogo}
                  alt="ALMAG Aluminum"
                  className="tab-logo"
                />
              </label>


              <label
                htmlFor="vision"
                className="vision"
              >
                <img
                  src={visionLogo}
                  alt="Vision Extrusions"
                  className="tab-logo"
                />
              </label>

            </div>


            {/* ========================= */}
            {/* EXPERIENCE TEXT */}
            {/* ========================= */}

            <div className="text-content">


              {/* TESLA */}
              <div className="tesla text">

                <h1 className="tab-heading">
                  Mechanical Engineering Intern
                </h1>

                <p className="term-text">
                  <span className="term-gradient">
                    TESLA
                  </span>
                  {" "}• Austin, TX
                </p>

                <p className="date-text">
                  <strong>Date:</strong> August 2026 – December 2026
                </p>

                {/* Temporary filler text */}
                <p>
                • Review 3D CAD models to determine structural collision repair feasibility
                </p>
                <p>
                • Develop and present structural collision repair procedures for approval
                </p>
                <p>
                • Design service parts in CAD and produce detailed 2D drawings
                </p>
                <p>
                • Perform hands-on testing, validation, and root cause investigations
                </p>

                <div className="flex-chips">

                  <span className="chip-title">
                    <strong>Skills:</strong>
                  </span>

                  {labelsTesla.map((label, index) => (
                    <Chip
                      key={index}
                      className="chip"
                      label={label}
                    />
                  ))}

                </div>
              </div>


              {/* OWENS CORNING */}
              <div className="owens text">

                <h1 className="tab-heading">
                  Mechanical Engineering Intern
                </h1>

                <p className="term-text">
                  <span className="term-gradient">
                    Owens Corning
                  </span>
                  {" "}• Toronto, ON
                </p>

                <p className="date-text">
                  <strong>Date:</strong> January 2026 – April 2026
                </p>

                <p>
                  • Expected to support mechanical design projects by designing
                  various components
                </p>

                <p>
                  • Producing CAD models, and assisting engineering with RCA and
                  PFMEA methodologies
                </p>

                <p>
                  • Used a Bambu Lab Carbon X1 printer to fabricate prototypes
                  for testing purposes
                </p>

                <p>
                  • Produced 3D models in AutoDesk Inventor while integrating
                  DFM practices
                </p>

                <div className="flex-chips">

                  <span className="chip-title">
                    <strong>Skills:</strong>
                  </span>

                  {labelsOwens.map((label, index) => (
                    <Chip
                      key={index}
                      className="chip"
                      label={label}
                    />
                  ))}

                </div>
              </div>


              {/* ALMAG */}
              <div className="almag text">

                <h1 className="tab-heading">
                  Manufacturing Engineering Intern
                </h1>

                <p className="term-text">
                  <span className="term-gradient">
                    ALMAG Aluminum
                  </span>
                  {" "}• Brampton, ON
                </p>

                <p className="date-text">
                  <strong>Date:</strong> May 2025 – August 2025
                </p>

                <p>
                  • Led equipment layout optimization for Tesla's automotive
                  manufacturing project
                </p>

                <p>
                  • Produced detailed plant layouts in AutoCAD for two facilities
                  totaling 140,000 sq ft
                </p>

                <p>
                  • Reduced internal travel distance by 37% to boost part flow
                  and efficiency
                </p>

                <p>
                  • Designed a CNC fixture in SolidWorks applying GD&T and
                  tolerance stack-up analysis
                </p>

                <div className="flex-chips">

                  <span className="chip-title">
                    <strong>Skills:</strong>
                  </span>

                  {labelsAlmag.map((label, index) => (
                    <Chip
                      key={index}
                      className="chip"
                      label={label}
                    />
                  ))}

                </div>
              </div>


              {/* VISION EXTRUSIONS - MECHANICAL ONLY */}
              <div className="vision text">

                <h1 className="tab-heading">
                  Mechanical Engineering Intern
                </h1>

                <p className="term-text">
                  <span className="term-gradient">
                    Vision Extrusions
                  </span>
                  {" "}• Toronto, ON
                </p>

                <p className="date-text">
                  <strong>Date:</strong> January 2024 – April 2024
                </p>

                <p>
                  • Created 8+ GD&T-compliant 3D window profile designs for
                  3D printing and testing
                </p>

                <p>
                  • Prototyped and tested window components for strength,
                  waterproofing, and presentation
                </p>

                <p>
                  • Boosted waterproofing by 22% through RCA testing under
                  wind and rain simulations
                </p>

                <p>
                  • Applied DFA principles in AutoCAD to redesign window
                  profiles for easier assembly
                </p>

                <div className="flex-chips">

                  <span className="chip-title">
                    <strong>Skills:</strong>
                  </span>

                  {labelsVision.map((label, index) => (
                    <Chip
                      key={index}
                      className="chip"
                      label={label}
                    />
                  ))}

                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timeline;