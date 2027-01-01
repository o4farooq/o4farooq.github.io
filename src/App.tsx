import React, { useState, useEffect } from "react";
import {
  Main,
  Timeline,
  Expertise,
  Project,
  Contact,
  Navigation,
  Footer,
} from "./components";
import { flushSync } from 'react-dom';
import FadeIn from './components/FadeIn';
import ScrollGear from './components/ScrollGear';
import './index.scss';

function App() {
  // ← tighten the type here
  const [mode, setMode] = useState<'light' | 'dark'>('dark');

  // The new theme spreads out in a circle from the button. Browsers without
  // view transitions, or with motion turned off, just switch.
  const handleModeChange = (button: HTMLElement) => {
    const change = () => setMode(prev => prev === 'dark' ? 'light' : 'dark');
    const page = document as Document & {
      startViewTransition?: (update: () => void) => { ready: Promise<void> };
    };
    if (!page.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      change();
      return;
    }

    const box = button.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    page.startViewTransition(() => flushSync(change)).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
        {
          duration: 650,
          easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    }).catch(() => { /* Skipped by a quick second click; the theme still changes. */ });
  };

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className={`main-container ${mode === 'dark' ? 'dark-mode' : 'light-mode'}`}>
      <Navigation parentToChild={{ mode }} modeChange={handleModeChange} />
      <FadeIn transitionDuration={700}>
        <Main />
        <Expertise mode={mode} />
        <Timeline mode={mode} />
        <Project mode={mode}/>
        <Contact />
      </FadeIn>
      <Footer />
      <ScrollGear />
    </div>
  );
}

export default App;