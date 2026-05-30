import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Sun, Moon, Home } from 'lucide-react';
import CornerNavigation from './components/CornerNavigation';
import AboutScreen from './components/AboutScreen';
import ProjectsScreen from './components/ProjectsScreen';
import ExperienceScreen from './components/ExperienceScreen';
import ContactScreen from './components/ContactScreen';
import { ScreenType } from './types';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenType>('home');
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Initialize and synchronize Dark Mode
  useEffect(() => {
    const isDark = localStorage.getItem('swaraj_portfolio_theme') === 'dark';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('swaraj_portfolio_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('swaraj_portfolio_theme', 'light');
    }
  };

  return (
    <div className={`min-h-screen relative flex flex-col justify-between transition-colors duration-500 overflow-hidden ${darkMode ? 'dark text-zinc-100 bg-zinc-950' : 'text-zinc-900 bg-zinc-50'}`}>
      
      {/* Viewport-Anchored Curvature Corner Navigation Buttons (Always visible as a HUD layer) */}
      <CornerNavigation 
        activeScreen={activeScreen} 
        onNavigate={setActiveScreen} 
      />

      {/* Primary Transition Screen Panel Canvas */}
      <div className="flex-1 w-full relative z-10 flex flex-col items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {activeScreen === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-center flex flex-col items-center justify-center max-w-lg mx-auto"
            >
              {/* HELLO I'M Heading */}
              <span className="font-display font-medium text-xs sm:text-sm tracking-[0.25em] text-zinc-400 dark:text-zinc-500 uppercase mb-3 select-none">
                Hello I'm
              </span>

              {/* Swaraj Patil Display Header */}
              <h1 className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl text-zinc-950 dark:text-white tracking-tight leading-none mb-3">
                Swaraj Patil
              </h1>

              {/* Subheading Title */}
              <p className="font-sans font-semibold text-lg sm:text-xl text-zinc-600 dark:text-zinc-300 select-none">
                Fullstack Developer
              </p>
            </motion.div>
          )}

          {activeScreen === 'about' && (
            <AboutScreen key="about" />
          )}

          {activeScreen === 'projects' && (
            <ProjectsScreen key="projects" />
          )}

          {activeScreen === 'experience' && (
            <ExperienceScreen key="experience" />
          )}

          {activeScreen === 'contact' && (
            <ContactScreen key="contact" />
          )}
        </AnimatePresence>
      </div>

      {/* Sticky Bottom Segment (Contains Switcher, Float Controls & Core Branding Indicators) */}
      <footer className="w-full py-8 px-6 text-center z-20 flex flex-col items-center justify-center gap-4 select-none">
        
        {/* Floating Custom Close Home button appears when subpanel is selected */}
        {activeScreen !== 'home' && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={() => setActiveScreen('home')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 shadow-md border border-zinc-200 dark:border-zinc-800 hover:border-zinc-950 dark:hover:border-zinc-100 transition-all font-mono text-xs font-bold uppercase tracking-wider cursor-pointer mb-2"
          >
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </motion.button>
        )}

        {/* Elegant Mode Toggle Pills Capsule Slider */}
        <div className="flex justify-center">
          <button
            id="theme-toggler"
            onClick={toggleTheme}
            className="w-20 h-10 rounded-full border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-zinc-900/50 p-1 flex items-center justify-between cursor-pointer relative group transition-colors shadow-xs"
            aria-label="Toggle Monochrome Theme"
          >
            {/* Animated Pill Slide Slider Thumb Backplate */}
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              className="absolute top-1 bottom-1 w-8 h-8 rounded-full bg-zinc-950 dark:bg-white"
              style={{
                left: darkMode ? 'calc(50% + 2px)' : '4px',
              }}
            />

            {/* Sun Icon element */}
            <div className={`w-8 h-8 flex items-center justify-center z-10 transition-colors ${darkMode ? 'text-zinc-500' : 'text-zinc-50'}`}>
              <Sun className="w-4 h-4" />
            </div>

            {/* Moon Icon element */}
            <div className={`w-8 h-8 flex items-center justify-center z-10 transition-colors ${darkMode ? 'text-zinc-950' : 'text-zinc-400'}`}>
              <Moon className="w-4 h-4" />
            </div>
          </button>
        </div>

        {/* Mini Copy Statement (exactly matches footer credits in user spec) */}
        <span className="font-sans text-[10px] md:text-xs text-zinc-450 dark:text-zinc-500">
          © 2024 Swaraj Patil. Built with precision.
        </span>
      </footer>
    </div>
  );
}
