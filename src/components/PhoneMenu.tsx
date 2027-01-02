import React from "react";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import AboutIcon from "@mui/icons-material/PersonOutlined";
import CloseIcon from "@mui/icons-material/Close";
import ContactIcon from "@mui/icons-material/MailOutlined";
import ExperienceIcon from "@mui/icons-material/WorkOutlined";
import ResumeIcon from "@mui/icons-material/DescriptionOutlined";
import GearIcon from "./GearIcon";
import { RESUME } from "./resume";
import "../assets/styles/PhoneMenu.scss";

const icons: Record<string, React.ElementType> = {
  expertise: AboutIcon,
  history: ExperienceIcon,
  projects: GearIcon,
  contact: ContactIcon,
};

interface PhoneMenuProps {
  items: string[][];
  active: string | null;
  mode: "light" | "dark";
  open: boolean;
  onClose: () => void;
  onPick: (section: string) => void;
  /* The light/dark button, so it can be reached from the menu too. */
  modeButton: React.ReactNode;
}

/* Slides in from the left on phones, with a symbol beside each section. */
export default function PhoneMenu({ items, active, mode, open, onClose, onPick, modeButton }: PhoneMenuProps) {
  return (
    <Drawer
      className={`nav-drawer ${mode}${open ? " open" : ""}`}
      open={open}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      PaperProps={{ role: "dialog", "aria-modal": true, "aria-label": "Menu" }}
      sx={{ display: { xs: "block", sm: "none" } }}
    >
      <div className="menu-bar">
        <IconButton color="inherit" aria-label="Close menu" onClick={onClose}>
          <CloseIcon />
        </IconButton>
        {modeButton}
      </div>

      <p className="menu-name">Omer Farooq</p>

      <nav aria-label="Sections">
        {items.map(([label, id]) => {
          const Icon = icons[id];
          return (
            <button
              key={id}
              type="button"
              className="menu-link"
              aria-current={active === id || undefined}
              onClick={() => {
                onClose();
                onPick(id);
              }}
            >
              <span className="menu-icon"><Icon /></span>
              {label}
            </button>
          );
        })}
      </nav>

      <a className="menu-resume" href={RESUME} target="_blank" rel="noreferrer">
        <ResumeIcon /> Resume
      </a>
    </Drawer>
  );
}
