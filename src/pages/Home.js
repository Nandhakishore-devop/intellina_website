import { useEffect, useRef, useState } from 'react';
import '../home_components/home.css';
import { renderLoader, initLoader } from '../home_components/Loader.js';
import { renderReadyToRoar, initReadyToRoar } from '../home_components/ReadyToRoar.js';
import { renderTransition, initTransition } from '../home_components/Transition.js';
import { renderHome, initHome } from '../home_components/Home.js';

const STATE = {
  LOADING: 'LOADING',
  READY_TO_ROAR: 'READY_TO_ROAR',
  TRANSITION: 'TRANSITION',
  HOME: 'HOME'
};

export default function Home() {
  const appRef = useRef(null);
  const [currentState, setCurrentState] = useState(STATE.LOADING);

  useEffect(() => {
    const app = appRef.current;
    if (!app) return;

    // Reset styles similar to main.js if needed
    document.body.style.backgroundColor = '#050505';
    document.body.style.color = 'white';
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.width = '100%';

    if (currentState !== STATE.HOME) {
      document.body.style.height = '100vh';
      document.body.style.overflow = 'hidden';
      app.style.height = '100vh';
    } else {
      document.body.style.overflowY = 'auto';
      document.body.style.overflowX = 'hidden';
      document.body.style.height = 'auto';
      app.style.height = 'auto';
    }

    app.style.width = '100%';
    app.style.position = 'relative';

    app.innerHTML = ''; // Clear current content

    try {
      if (currentState === STATE.LOADING) {
        app.innerHTML = renderLoader();
        initLoader(() => setCurrentState(STATE.READY_TO_ROAR));
      }
      else if (currentState === STATE.READY_TO_ROAR) {
        app.innerHTML = renderReadyToRoar();
        initReadyToRoar(() => setCurrentState(STATE.TRANSITION));
      }
      else if (currentState === STATE.TRANSITION) {
        app.innerHTML = renderTransition();
        initTransition(() => setCurrentState(STATE.HOME));
      }
      else if (currentState === STATE.HOME) {
        app.innerHTML = renderHome();
        initHome();
      }
    } catch (error) {
      console.error('Error rendering:', error);
      app.innerHTML = `<div style="color: white; padding: 20px; background: black;">Error: ${error.message}<br>${error.stack}</div>`;
    }

    // Cleanup function to reset body styles when component unmounts
    return () => {
      document.body.style.overflow = 'auto';
      document.body.style.height = 'auto';
    };
  }, [currentState]);

  return (
    <div ref={appRef} id="app"></div>
  );
}
