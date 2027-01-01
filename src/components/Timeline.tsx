// src/components/Timeline.tsx

import React from "react";
import Chip from "@mui/material/Chip";
import HomeIcon from "@mui/icons-material/HomeOutlined";
import CalendarIcon from "@mui/icons-material/CalendarMonthOutlined";

import teslaLogo from "../assets/images/tab-tesla.png";
import owensLogo from "../assets/images/tab-owens.png";
import almagLogo from "../assets/images/almagLogo.webp";
import visionLogo from "../assets/images/tab-vision.jpg";

import SectionTitle from "./SectionTitle";
import "../assets/styles/Timeline.scss";

interface TimelineProps {
  mode: "light" | "dark";
}

const labelsTesla = [
  "CATIA V6",
  "GD&T",
  "RCA",
];

const labelsOwens = [
  "SolidWorks",
  "AutoCAD",
  "DFM",
  "GD&T",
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
    <div id="history" className="page-section">
      <div>

        <SectionTitle>Experience</SectionTitle>

        <div className={`vt-container panel ${mode}`}>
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
                  Mechanical Design Engineering Intern
                </h1>

                <p className="term-text">
                  <span className="term-gradient">
                    TESLA
                  </span>
                  {" "}<span className="term-place"><HomeIcon className="meta-icon" />Austin, TX</span>
                </p>

                <p className="date-text">
                  <CalendarIcon className="meta-icon" />
                  <span><strong>Date:</strong> September 2026 – December 2026</span>
                </p>

                <p>
                • Reviewed 3D CAD models to determine structural collision repair feasibility
                </p>
                <p>
                • Developed and presented structural collision repair procedures for approval
                </p>
                <p>
                • Designed service parts in CAD and produced detailed 2D drawings
                </p>
                <p>
                • Performed hands-on testing, validation, and root cause investigations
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
                  Mechanical Design Engineering Intern
                </h1>

                <p className="term-text">
                  <span className="term-gradient">
                    Owens Corning
                  </span>
                  {" "}<span className="term-place"><HomeIcon className="meta-icon" />Toronto, ON</span>
                </p>

                <p className="date-text">
                  <CalendarIcon className="meta-icon" />
                  <span><strong>Date:</strong> January 2026 – April 2026</span>
                </p>

                <p>
                  • Designed 4 production jigs in Autodesk Inventor using GD&T
                </p>

                <p>
                  • Drove aluminum fabrication of the jigs and verified fit-up
                </p>

                <p>
                  • Added a cut-guiding fixture, raising Cpk from 1.02 to 1.38 and cutting scrap by 18%
                </p>

                <p>
                  • Produced 40+ AutoCAD Electrical schematics with PLCs, I/O, E-stops, and relays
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
                  {" "}<span className="term-place"><HomeIcon className="meta-icon" />Brampton, ON</span>
                </p>

                <p className="date-text">
                  <CalendarIcon className="meta-icon" />
                  <span><strong>Date:</strong> May 2025 – August 2025</span>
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
                  Mechanical Design Engineering Intern
                </h1>

                <p className="term-text">
                  <span className="term-gradient">
                    Vision Extrusions
                  </span>
                  {" "}<span className="term-place"><HomeIcon className="meta-icon" />Toronto, ON</span>
                </p>

                <p className="date-text">
                  <CalendarIcon className="meta-icon" />
                  <span><strong>Date:</strong> January 2024 – April 2024</span>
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