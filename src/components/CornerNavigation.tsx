import { motion } from 'motion/react';
import { ScreenType } from '../types';

interface CornerNavigationProps {
  activeScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  onHoverCorner?: (screen: ScreenType | null) => void;
}

export default function CornerNavigation({ activeScreen, onNavigate, onHoverCorner }: CornerNavigationProps) {
  const corners = [
    {
      id: 'about' as ScreenType,
      label: 'About',
      className: 'top-0 left-0 border-r border-b rounded-br-full origin-top-left',
      textPos: 'top-7 left-7 md:top-10 md:left-10',
      rotation: -45,
      angleClass: '-rotate-45',
    },
    {
      id: 'experience' as ScreenType,
      label: 'Experience',
      className: 'top-0 right-0 border-l border-b rounded-bl-full origin-top-right',
      textPos: 'top-7 right-7 md:top-10 md:right-10',
      rotation: 45,
      angleClass: 'rotate-45',
    },
    {
      id: 'projects' as ScreenType,
      label: 'Projects',
      className: 'bottom-0 left-0 border-r border-t rounded-tr-full origin-bottom-left',
      textPos: 'bottom-7 left-7 md:bottom-10 md:left-10',
      rotation: 45,
      angleClass: 'rotate-45 hover:bottom-12 hover:left-12',
    },
    {
      id: 'contact' as ScreenType,
      label: 'Contact',
      className: 'bottom-0 right-0 border-l border-t rounded-tl-full origin-bottom-right',
      textPos: 'bottom-7 right-7 md:bottom-10 md:right-10',
      rotation: -45,
      angleClass: '-rotate-45',
    },
  ];

  return (
    <>
      {corners.map((corner) => {
        const isActive = activeScreen === corner.id;
        
        return (
          <motion.button
            key={corner.id}
            id={`nav-corner-${corner.id}`}
            onClick={() => onNavigate(isActive ? 'home' : corner.id)}
            onMouseEnter={() => onHoverCorner?.(corner.id)}
            onMouseLeave={() => onHoverCorner?.(null)}
            className={`fixed z-50 pointer-events-auto cursor-pointer
              w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-52 lg:h-52
              flex items-center justify-center
              border-zinc-950/20 dark:border-white/20
              bg-transparent backdrop-blur-xs
              transition-colors duration-300
              ${corner.className}
              ${isActive ? 'bg-zinc-950/15 dark:bg-white/10 border-zinc-950 dark:border-white' : 'hover:bg-zinc-950/5 dark:hover:bg-white/5'}
            `}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            {/* The Text along the curved angle */}
            <span
              className={`absolute select-none font-display font-extrabold text-sm sm:text-base md:text-lg lg:text-xl tracking-widest text-zinc-900 dark:text-zinc-100 uppercase transition-all duration-300 ${corner.angleClass} ${corner.textPos}`}
              style={{
                transform: `rotate(${corner.rotation}deg)`,
              }}
            >
              {isActive ? 'Close ×' : corner.label}
            </span>
          </motion.button>
        );
      })}
    </>
  );
}
