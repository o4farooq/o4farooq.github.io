// src/components/Timeline.tsx

import React from "react";
import Chip from "@mui/material/Chip";
import HomeIcon from "@mui/icons-material/HomeOutlined";
import CalendarIcon from "@mui/icons-material/CalendarMonthOutlined";
import ModelIcon from "@mui/icons-material/ViewInArOutlined";
import ProcedureIcon from "@mui/icons-material/AssignmentOutlined";
import DraftIcon from "@mui/icons-material/ArchitectureOutlined";
import TestIcon from "@mui/icons-material/ScienceOutlined";
import JigIcon from "@mui/icons-material/PrecisionManufacturingOutlined";
import BuildIcon from "@mui/icons-material/HandymanOutlined";
import ImproveIcon from "@mui/icons-material/TrendingUpOutlined";
import WiringIcon from "@mui/icons-material/ElectricalServicesOutlined";
import LayoutIcon from "@mui/icons-material/DashboardOutlined";
import PlanIcon from "@mui/icons-material/MapOutlined";
import RouteIcon from "@mui/icons-material/RouteOutlined";
import MeasureIcon from "@mui/icons-material/StraightenOutlined";
import WindowIcon from "@mui/icons-material/WindowOutlined";
import WaterIcon from "@mui/icons-material/WaterDropOutlined";
import AssemblyIcon from "@mui/icons-material/ExtensionOutlined";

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
  "RCA",
];

interface Note {
  Icon: React.ElementType;
  /* The bold start of the note, then the rest of the sentence. */
  lead: string;
  rest: string;
}

const notesTesla: Note[] = [
  { Icon: ModelIcon, lead: "Reviewed 3D CAD models", rest: "to determine structural collision repair feasibility" },
  { Icon: ProcedureIcon, lead: "Developed and presented", rest: "structural collision repair procedures for approval" },
  { Icon: DraftIcon, lead: "Designed service parts", rest: "in CAD and produced detailed 2D drawings" },
  { Icon: TestIcon, lead: "Performed hands-on testing,", rest: "validation, and root cause investigations" },
];

const notesOwens: Note[] = [
  { Icon: JigIcon, lead: "Designed 4 production jigs", rest: "in Autodesk Inventor using GD&T" },
  { Icon: BuildIcon, lead: "Drove aluminum fabrication", rest: "of the jigs and verified fit-up" },
  { Icon: ImproveIcon, lead: "Added a cut-guiding fixture,", rest: "raising Cpk from 1.02 to 1.38 and cutting scrap by 18%" },
  { Icon: WiringIcon, lead: "Produced 40+ AutoCAD Electrical schematics", rest: "with PLCs, I/O, E-stops, and relays" },
];

const notesAlmag: Note[] = [
  { Icon: LayoutIcon, lead: "Led equipment layout optimization", rest: "for Tesla's automotive manufacturing project" },
  { Icon: PlanIcon, lead: "Produced detailed plant layouts", rest: "in AutoCAD for two facilities totaling 140,000 sq ft" },
  { Icon: RouteIcon, lead: "Reduced internal travel distance by 37%", rest: "to boost part flow and efficiency" },
  { Icon: MeasureIcon, lead: "Designed a CNC fixture", rest: "in SolidWorks applying GD&T and tolerance stack-up analysis" },
];

const notesVision: Note[] = [
  { Icon: WindowIcon, lead: "Created 8+ GD&T-compliant 3D window profile designs", rest: "for 3D printing and testing" },
  { Icon: TestIcon, lead: "Prototyped and tested window components", rest: "for strength, waterproofing, and presentation" },
  { Icon: WaterIcon, lead: "Boosted waterproofing by 22%", rest: "through RCA testing under wind and rain simulations" },
  { Icon: AssemblyIcon, lead: "Applied DFA principles", rest: "in AutoCAD to redesign window profiles for easier assembly" },
];

const Notes = ({ notes }: { notes: Note[] }) => (
  <ul className="notes">
    {notes.map(({ Icon, lead, rest }) => (
      <li key={lead}>
        <Icon />
        <span><b>{lead}</b> {rest}</span>
      </li>
    ))}
  </ul>
);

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
                  Mechanical Engineering Intern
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
                <Notes notes={notesTesla} />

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
                  {" "}<span className="term-place"><HomeIcon className="meta-icon" />Toronto, ON</span>
                </p>

                <p className="date-text">
                  <CalendarIcon className="meta-icon" />
                  <span><strong>Date:</strong> January 2026 – April 2026</span>
                </p>
                <Notes notes={notesOwens} />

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
                <Notes notes={notesAlmag} />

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
                  {" "}<span className="term-place"><HomeIcon className="meta-icon" />Toronto, ON</span>
                </p>

                <p className="date-text">
                  <CalendarIcon className="meta-icon" />
                  <span><strong>Date:</strong> January 2024 – April 2024</span>
                </p>
                <Notes notes={notesVision} />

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