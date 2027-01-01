import React, { useState, useEffect } from "react";
import Chip from '@mui/material/Chip';
import ArrowIcon from '@mui/icons-material/ArrowOutward';
import thumb1 from '../assets/images/piano.png';
import thumb2 from '../assets/images/engLogo.png';
import thumb3 from '../assets/images/Screenshot 2025-08-14 at 9.13.47 PM.png';
import thumb5 from '../assets/images/IMG_3745.png';
import pic1 from '../assets/images/pianoproject.jpg';
import pic2 from '../assets/images/IMG_3756 3.jpg';
import pic3 from '../assets/images/Screenshot 2025-08-14 at 7.08.50 PM.png';
import pic4 from '../assets/images/Screenshot 2025-08-14 at 7.14.11 PM.png';
import pic5 from '../assets/images/Screenshot 2025-08-14 at 7.49.54 PM.png';
import pic6 from '../assets/images/Screenshot 2025-08-14 at 7.59.43 PM.png';
import pic7 from '../assets/images/IMG_3785.jpg';
import pic8 from '../assets/images/IMG_3788.jpg';
import pic9 from '../assets/images/IMG_3760.jpg';
import pic10 from '../assets/images/IMG_3799.jpg';
import pic11 from '../assets/images/IMG_3803.jpg';
import pic12 from '../assets/images/IMG_3804.jpg';
import pic13 from '../assets/images/IMG_3805.jpg';
import pic14 from '../assets/images/Screenshot 2025-08-20 at 2.14.14 PM.png';
import pic15 from '../assets/images/Screenshot 2025-08-20 at 10.48.29 AM.png';
import pic16 from '../assets/images/Screenshot 2025-08-20 at 10.49.22 AM.png';
import pic17 from '../assets/images/base.jpg';
import pic18 from '../assets/images/Screenshot 2025-08-21 at 10.35.32 AM.png';
import pic19 from '../assets/images/Screenshot 2025-08-20 at 12.03.13 PM.png';
import pic20 from '../assets/images/colour.jpg';
import pic21 from '../assets/images/Screenshot 2025-08-20 at 1.38.47 PM.png';
import pic22 from '../assets/images/Screenshot 2025-08-20 at 2.05.06 PM.png';
import pic23 from '../assets/images/Screenshot 2025-08-20 at 2.16.09 PM.png';
import pic24 from '../assets/images/Screenshot 2025-08-20 at 2.41.36 PM.png';
import pic25 from '../assets/images/Screenshot 2025-08-20 at 4.37.06 PM.png';
import pic26 from '../assets/images/Screenshot 2025-08-20 at 11.57.29 PM.png';
import pic27 from '../assets/images/Screenshot 2025-08-23 at 4.29.09 PM.png';
import pic28 from '../assets/images/Screenshot 2025-08-23 at 4.33.49 PM.png';
import pic29 from '../assets/images/IMG_3981.jpg';
import pic30 from '../assets/images/Screenshot 2025-08-23 at 5.03.51 PM.png';
import pic31 from '../assets/images/IMG_3987.jpg';
import pic32 from '../assets/images/slipring.jpeg';
import pic33 from '../assets/images/Screenshot 2025-08-23 at 6.17.20 PM.png';
import pic34 from '../assets/images/2r.jpeg';
import pic35 from '../assets/images/IPHONE front.png';
import pic36 from '../assets/images/Real Model.png';
import pic37 from '../assets/images/Real Model-2.png';
import pic38 from '../assets/images/Real Model-3.png';
import pic39 from '../assets/images/Real Model-4.png';
import pic40 from '../assets/images/Real Model-5.png';
import pic41 from '../assets/images/CleanShot 2025-09-23 at 22.11.42@2x.png';
import '../assets/styles/Project.scss';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

interface ProjectSection {
  img?: string;
  text?: string;
  custom?: JSX.Element;
}

interface ProjectData {
  title: string;
  href: string;
  thumb: string;
  desc: string;
  tags: string[];
  role: string;
  skills: string[];
  date: string;
  content: ProjectSection[];
}

const projects: ProjectData[] = [
  {
    title: "🎹 PianoBot",
    href: "https://www.filmate.club/",
    thumb: thumb1,
    desc: "PianoBot is an autonomous, LEGO-based robot capable of playing piano keys by interpreting color-coded sheet music. The robot combines precise mechanical design and sensor integration to achieve smooth and accurate performance.",
    tags: ["SolidWorks", "AutoCAD", "C++"],
    role: "Mechanical Designer, Programmer",
    skills: ["SolidWorks, ","AutoCAD, ", "C++, ", "3D Printing"],
    date: "Summer 2024",
    content: [
      {
        img: pic1
      },
      {
        custom: (
          <>
            <br />
            <h2>🧠 How It Works</h2>
            <div style={{ marginLeft: '20px' }}>
              <p>1. Start-Up & Arm Calibration</p>
              <p>2. Color Sheet Music Detection</p>
              <p>3. Matching Notes to Angles & Timing</p>
              <p>4. Arm Movement & Key Press Execution</p>
              <p>5. Repeat Until End of Song Detected</p>
            </div>
          </>
        )
      },
      {
        custom: (
          <>
            <details className="subsection">
              <summary><strong>⚙️ Mechanical Components</strong></summary>
              <p><strong>1. Finger Mechanism Design</strong></p>
              <p>
              Each robotic finger uses a 4-bar linkage with a geared motor to strike the keys accurately. The design ensures downward motion is linear and force is evenly distributed onto the piano keys.              </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic18} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
              <p>
              This image shows a custom arm component that was first designed in AutoCAD and then precisely laser cut from acrylic. The part includes cross-shaped holes compatible with LEGO axles for motor mounting.             </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic26} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
              <p>
              The fingers are powered by a gear system optimized for torque, converting high-speed motor output into controlled, powerful keystrokes. This protects the keys while allowing for consistent impact.              </p>
              <br />
              <p><strong> 2. Frame & Platform Structure </strong></p>
              <p>
              The entire system is supported by a LEGO Technic frame that provides structural stability. It includes built-in mounts and connectors for motors and sensors, ensuring proper alignment across all piano keys.              </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic17} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto'}} />
              </div>
              <p>
              The gears in the center synchronize finger movements, transferring torque from the motors to ensure precise and coordinated key presses based on programmed timing.         </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic31} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto'}} />
              </div>
              <br />
              <p><strong> 3. 3D Printed Components</strong></p>
              <p>
              Only the motor mounts and the left/right rollers used to feed the color-coded sheet music were 3D printed. These components were modeled in SolidWorks and printed in PLA.  </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic15} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
              <p>
              The motor box houses the motor body, while pegs align and anchor it in place. The holes allow for easy attachment to the main chassis. A gusset is integrated to prevent flexing during rotation.  </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic16} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
              <p>
              This cylindrical roller includes a central slot to securely hold the color-coded sheet music during rotation. It features peg connections and a LEGO axle-compatible hole.  </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic25} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
              <p>
              With everything in place, the colour-coded sheet music is gradually rolled in as the motor spins to ensure each colour combination is read and stored in the database.</p>
            </details>
            <details className="subsection">
              <summary><strong>💻 Software Programming</strong></summary>
              <p><strong>1. Color Sensor Decoding</strong></p>
              <p>
              To interpret the sheet music, sensor readings are stored in two arrays (colour1 and colour2) and compared to predefined color combinations that correspond to specific notes.              </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic14} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
              <br />
              <p>
              This function matches the current color sensor readings to a predefined color combination in colour1 and colour2. When a match is found, it stores the corresponding note value in the tempStoredValues array at the specified noteIndex. </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic23} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
              <br />
              <p>
              This section defines arrays that map specific color sensor combinations to musical notes. Each colour1 and colour2 pair represents a unique note.       </p>
              <br />
              <p><strong>2. Finger Calibration & Control Logic</strong></p>
                <div style={{ textAlign: 'center' }}>
                <img src= {pic22} alt="Tesla G-code Preview" style={{ maxWidth: '80%', height: 'auto' }} />
              </div>
              <br />
              <p>
              The rotateArmAndPlay() function determines which arm (left or right) to move based on the note value. It then calculates the direction and distance to rotate from its current angle to the target, ensuring accuracy before playing the key.        </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic24} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
              <br />
              <p>
              This function calibrates the left arm by lifting the finger, moving forward until the touch sensor is pressed, and setting that point as home. The right arm is manually calibrated due to limited ports.</p>
            </details>
          </>
        )
      },
      {
        custom: (
          <>
            <br />
            <h2>✅ Finished Product</h2>
            <p>
              With all components working in harmony, the piano bot delivered a 92% note accuracy across 10 trials of 70 notes each, bringing the project to life through precision and rhythm. </p>
              <video controls style={{ textAlign: 'center', maxWidth: '90%', marginTop: '10px' }}>
                <source src="/Piano.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            <br />
            <br />
            <br />
            <br />
          </>
        )
      }
    ]
  },
  {
    title: "🎯 Spin N' Shoot",
    href: "https://eng-careers.weebly.com",
    thumb: thumb3,
    desc: "Engineered a motorized toy that detects Nerf bullet impacts and responds with rotational motion. I contributed to the CAD design in SolidWorks and developed a gear system. I also leveraged 3D printing to produce custom components, assisted in Arduino-based motor control and impact detection, and integrated a slip ring to prevent wire twisting from continuous rotation. ",
    tags: ["SolidWorks", "Arduino"],
    role: "Mechanical Designer, Programmer",
    skills: ["SolidWorks, ", "Laser Cutting, ", "Arduino"],
    date: "Fall 2023",
    content: [
      {
        img: pic10,
      },
      {
        custom: (
          <>
            <br />
            <h2>🧠 How It Works</h2>
            <div style={{ marginLeft: '20px' }}>
              <strong><p>1. Power & Initialization</p></strong>
              <p>	•	Switch ON; Arduino powers up, sets 30s timer, and activates the Nema stepper motor</p>
              <strong><p>2. Wheel Rotation  </p></strong>
              <p>	•	Motor drives small gear → large gear → target wheel; wheel spins on a bearing for smooth motion</p>
              <strong><p>3. Sensor Detection </p></strong>
              <p>	•	Button sensors behind targets detect hits and send signals via a slip ring to the Arduino</p>
              <strong><p>4. Software Control</p></strong>
              <p>	•	Arduino tracks hits, adjusts speed randomly, and stops when either all 5 targets are hit or 30s expires
              </p>
              <strong><p>5.  Game Feedback</p></strong>
              <p>		•	Arduino processes data to manage speed changes; planned upgrades include lights, sounds, and countdown display
              </p>
            </div>
          </>
        )
      },
      {
        custom: (
          <>
            <details className="subsection">
            <summary><strong>⚙️ Mechanical Components</strong></summary>
              <p><strong>1. 3D Fabrication </strong></p>
              <p>
              The gear system and the target wheel were both designed in SolidWorks and fabricated using laser cutting and 3D printing.              </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic27} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
              <p>
              The gears were designed in SolidWorks and 3D printed with precise tooth profiles to ensure smooth, accurate and consistent motion transfer.  </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic28} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
              <p>
              The target holder wheel was designed in SolidWorks with five evenly spaced holes to mount the targets securely. It was laser cut from acrylic.             </p>
              <br />
              <p><strong> 2. Main Structure  </strong></p>
              <p>
              The toy’s structure features a sturdy wooden base designed to provide stability and support for the rotating wheel, ensuring it remains balanced and resistant to impacts during gameplay.       </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic33} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto'}} />
              </div>
              <br />
              <p><strong> 3. Cable Management  </strong></p>
              <p>
              A slip ring was integrated behind the wheel to allow the wires from the five target sensors to rotate freely without tangling. Combined with the bearing supporting the wheel, this design ensures smooth rotation and prevents wire damage during operation.         </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic32} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto'}} />
              </div>
            </details>
            <details className="subsection">
              <summary><strong>💻 Software Programming</strong></summary>
              <p><strong>1. UNO R4 WiFi Board  </strong></p>
              <p>
              The Arduino Uno R4 WiFi board was used to control the toy’s motor, sensors, and game logic. It was connected to a breadboard, with the five target sensors wired to individual digital pins.       </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic29} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
              <br />
              <p><strong> 2. Main Loop </strong></p>
              <p>
              The code (C/C++) continuously runs the motor while randomly changing its speed and direction every few seconds. It registers hits and stops the game if either all targets are hit or the timer expires.           </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic30} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto'}} />
              </div>
            </details>
            <br />
            <br />
            <br />
            <br />
          </>
        )
      }
    ]
  },
  {
    title: "📱 iPhone 13 Pro Max",
    href: "https://eng-careers.weebly.com",
    thumb: pic34,
    desc: "This project involved designing a precise 1:1 replica of the iPhone 13 Pro Max in SolidWorks. I chose this project to improve my CAD modeling skills and gain hands-on experience with advanced tools and rendering techniques.",
    tags: ["SolidWorks"],
    role: "Mechanical Designer",
    skills: ["SolidWorks"],
    date: "Fall 2023",
    content: [
      {
        img: pic35,
      },
      {
        custom: (
          <>
            <br />
            <h2>✏️ Dimensions </h2>
            <p>	This comparison highlights how the SolidWorks model dimensions were matched exactly to the real iPhone 13 Pro Max specifications. The recreated design mirrors the actual device with precise measurements. </p>
            <div style={{ textAlign: 'center' }}>
                <img src= {pic39} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>

            <h2>🍎 Aesthetics </h2>
            <div style={{ marginLeft: '0px' }}>
            <p>	I focused heavily on the aesthetics to replicate Apple’s signature design language, ensuring the model captured the premium look that defines the iPhone.</p>
            <div style={{ textAlign: 'center' }}>
                <img src= {pic36} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
            <p>	This comparison shows how advanced surface modeling was used to accurately replicate the buttons and frame curvature of the real iPhone 13 Pro Max.</p>
            <div style={{ textAlign: 'center' }}>
                <img src= {pic37} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto' }} />
            </div>
            <p>	This view showcases the left side of the iPhone, where the SolidWorks model perfectly replicates details like the volume buttons and SIM tray.</p>
            <div style={{ textAlign: 'center' }}>
                <img src= {pic38} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto' }} />
            </div>
            <p>	This image highlights how the camera module was precisely replicated in SolidWorks by using accurate dimensioning.</p>
            </div>
            <div style={{ textAlign: 'center' }}>
                <img src= {pic40} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto' }} />
            </div>
            <p>	This view highlights how the exact number of speaker and microphone ports, along with spacing, was accurately replicated in SolidWorks.</p>
          </>
        )
      },
      {
        custom: (
          <>
            <br />
            <h2>✅ Final Product</h2>
            <p>
            The finished product seamlessly integrates all design elements and precise detailing, resulting in a 1:1 replica of the iPhone 13 Pro Max with an exact match in dimensions, proportions, and aesthetics.</p>
              <video controls style={{ textAlign: 'center', maxWidth: '90%', marginTop: '10px' }}>
                <source src="/IPHONE2.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <br />
              <br />
              <br />
              <br />
          </>
        )
      }
    ]
  },
  {
    title: "⚙️ ENG-Careers",
    href: "https://eng-careers.weebly.com",
    thumb: thumb2,
    desc: "Developed a website to guide Ontario students pursuing mechanical or civil engineering by outlining a clear educational path through the University of Toronto. The site featured interactive tree diagrams, detailed high school course requirements, and tips on applying to engineering programs and graduate studies. (Link at the bottom)",
    tags: ["Weebly"],
    role: "Website Designer",
    skills: ["Weebly"],
    date: "Summer 2023",
    content: [
      {
        img: pic3,
        text: "The website features intuitive tree diagrams that visually guide students from required high school courses all the way through to university graduation, outlining each academic step along the engineering pathway."
      },
      {
        img: pic4,
      },{
        custom: (
          <a
            href="https://eng-careers.weebly.com"
            target="_blank"
            rel="noreferrer"
          >
            Link
          </a>
        )
      }

    ]
  },
  {
    title: "⚡ CNC Tesla Logo",
    href: "https://eng-careers.weebly.com",
    thumb: thumb5,
    desc: "Using my home CNC router and Mach3 control software, I successfully carved the iconic Tesla logo onto a piece of wood. I fine-tuned G-code, spindle speeds, and step-down settings to achieve a clean, professional finish—showcasing hands-on CNC skills and digital fabrication precision.",
    tags: ["CNC Milling", "Mach3"],
    role: "CNC Operator & Programmer",
    skills: ["CNC Milling, ", "Mach3"],
    date: "Summer 2023",
    content: [
      {
        img: pic2,
      },
      {
        custom: <h3>🧠 Build Process</h3>
      },
      {
        custom: (
          <>
            <details className="subsection">
              <summary><strong>1. Design & G-code</strong></summary>
              <p>
                Imported the Tesla logo in SVG format in Kiri:Moto to produce G-code and set contour pathways for the bit to properly cut.
              </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic5} alt="Tesla G-code Preview" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
              <br />
              <p>
                I set the Step Down to 2mm to ensure the bit removes material gradually in small layers. For the Cut Thru, I chose 4mm to guarantee the tool fully penetrates the workpiece.</p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic6} alt="Tesla G-code Preview2" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
            </details>
      
            <details className="subsection">
              <summary><strong>2. CNC Setup</strong></summary>
              <p>
                I loaded Mach3 and jogged the router using the keyboard to align the tool with the workpiece origin, ensuring all axes were zeroed for an accurate cut.
              </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic11} alt="Tesla G-code Preview2" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
              <br />
              <p>
              However, I didn’t realize my origin crossed the Y-axis limits on the board, so my initial practice run resulted in a misaligned and incorrect logo.
              </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic12} alt="Tesla G-code Preview2" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
              <br />
              <p>
              After realizing the mistake, I repositioned the spindle and router to the correct origin point on the wood, ensuring it was properly aligned and ready to begin the cut.              </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic13} alt="Tesla G-code Preview2" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
            </details>
      
            <details className="subsection">
              <summary><strong>3. Machining</strong></summary>
              <p>
                I used a V-bit to achieve cleaner and sharper engraving for the logo, as its pointed tip allowed for finer detail and smoother edges compared to a standard 1/8” flat end mill.              </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic8} alt="Tesla G-code Preview2" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
              <br />
              <p>
                Once everything was zeroed, I hit “START” and watched the bit carve out the logo. I also placed a mass at the end of the wood to ensure stabilization.
              </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic7} alt="Tesla G-code Preview2" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
            </details>
          </>
        )
      },
      {
        custom: (
          <>
            <br />
            <h2>✅ Finished Product</h2>
            <p>
                When the program ended, I cleaned the sawdust, sanded the part for a smooth surface and enhanced visual contrast for a clean, professional look!               </p>
              <div style={{ textAlign: 'center' }}>
                <img src= {pic9} alt="Tesla G-code Preview2" style={{ maxWidth: '70%', height: 'auto' }} />
              </div>
              <br />
              <br />
              <br />
              <br />
          </>
        )
      }
    ]
  }
];

export default function Project({ mode }: { mode: 'light' | 'dark' }) {
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (selected !== null) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.overflowY = "hidden";
      document.body.setAttribute("data-scroll", scrollY.toString());
    } else {
      const scrollY = document.body.getAttribute("data-scroll");
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflowY = "";
  
      if (scrollY) {
        setTimeout(() => {
          window.scrollTo(0, parseInt(scrollY));
        }, 0);
      }
  
      document.body.removeAttribute("data-scroll");
    }
  }, [selected]);

  useEffect(() => {
    if (selected === null) return;
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selected]);

  return (
    <div className="page-section" id="projects">
      <h1 className="section-title">Projects</h1>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <div
            key={i}
            className="project panel"
            role="button"
            tabIndex={0}
            onClick={() => setSelected(i)}
            onMouseMove={e => {
              const box = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty('--light-x', `${e.clientX - box.left}px`);
              e.currentTarget.style.setProperty('--light-y', `${e.clientY - box.top}px`);
            }}
            onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected(i);
              }
            }}
          >
            <div className="project-image">
              <img src={p.thumb} alt={p.title} />
            </div>
            <div className="project-body">
              <div className="project-heading">
                <h2>{p.title}</h2>
                <ArrowIcon className="project-arrow" />
              </div>
              <div className="chip-container">
                {p.tags.map((tag, idx) => (
                  <Chip key={idx} className="chip" label={tag} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selected !== null && (
        <div className="project-modal" onClick={() => setSelected(null)}>
          <div className="modal-backdrop" />
          <div className={`modal-card ${mode}`} onClick={e => e.stopPropagation()}>
            <div className="modal-section modal-title">
              <h2>{projects[selected].title}</h2>
              <button className="modal-close" aria-label="Close" onClick={() => setSelected(null)}>
                &times;
              </button>
            </div>

            {/* ✅ New Meta Section */}
            <div className="modal-section project-meta">
              <div><strong>👤 Role:</strong> {projects[selected].role}</div>
              <div><strong>🗓️ Date:</strong> {projects[selected].date}</div>
              <div><strong>🔧 Skills:</strong> {projects[selected].skills}</div>
            </div>

            <div className="modal-section">
              <h3>Overview</h3>
              <p>{projects[selected].desc}</p>
              {projects[selected].content.map((section, idx) => (
                <div key={idx} className="gallery-item">
                {section.img && <img src={section.img} alt={`Screenshot ${idx + 1}`} />}
                {section.text && <p>{section.text}</p>}
                {section.custom && section.custom}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}