import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, Filter, FileSpreadsheet, Layers, Sparkles, FolderGit2 } from 'lucide-react';
import { Project } from '../types';

export default function ProjectsScreen() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Featured' | 'Intermediate'>('All');

  const projects: Project[] = [
    {
      id: 'ats-resume',
      title: 'AI ATS Resume Checker',
      type: 'Featured',
      description: 'An AI-powered SaaS application which parses resumes, generates ATS scores, and provides custom recommendations.',
      bullets: [
        'Engineered a full-stack AI-SaaS enabling users to upload resumes for automated ATS scores & enhancement tips.',
        'Designed modular Express.js backend routes for PDF/DOCX parsing, scoring logic, and AI integrations.',
        'Deployed production-ready codebase to Railway with self-cleaning transient file buffers and high availability.'
      ],
      techStack: ['ReactJS', 'Node.js', 'Express.js', 'MongoDB', 'Gemini API', 'Tailwind CSS'],
      liveUrl: 'https://saas-atsresume-production.up.railway.app'
    },
    {
      id: 'job-portal',
      title: 'MERN Job Portal',
      type: 'Featured',
      description: 'Production-grade recruiter & applicant portal with role-based privileges, tracking workflows and live filters.',
      bullets: [
        'Developed full-stack platform supporting candidate & recruiter roles with secure password encryption.',
        'Implemented secure JWT session tokens, owner-locked custom controls, and responsive query parameters.',
        'Created optimized MongoDB aggregates for index-based filter queries and instant status tracker panels.'
      ],
      techStack: ['ReactJS', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'Vite', 'Bcrypt'],
      liveUrl: 'https://job-portal-production-4fa5.up.railway.app'
    },
    {
      id: 'job-search-automation',
      title: 'AI Job Search Platform',
      type: 'Featured',
      description: 'Multi-agent orchestration platform that crawls vacancies, adjusts CVs, and auto-composes cover letters.',
      bullets: [
        'Architected automation steps for MERN developers integrating smart crawls, resume tuning and email campaigns.',
        'Built scalable concurrent processing routines to route prompts safely and bypass API limit ceilings.',
        'Constructed custom JSON parsers for reliable parsing into neat structured application files.'
      ],
      techStack: ['ReactJS', 'Node.js', 'ExpressJS', 'MongoDB', 'LangChain', 'AI Workflows']
    },
    {
      id: 'password-manager',
      title: 'Password Manager',
      type: 'Intermediate',
      description: 'Secure client-side credential manager featuring local storage bindings and cryptographic key generation.',
      bullets: [
        'Built beautiful, lightweight storage vaults with search and custom categorization categories.',
        'Created automated key generators with configurable strength variables and copy clipboard modules.',
        'Integrated standard client web storage API with immediate input sanitization bounds.'
      ],
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage API', 'Tailwind', 'Crypto'],
      githubUrl: 'https://github.com/Swarajp-ops/Password-Manager.git'
    },
    {
      id: 'movie-search',
      title: 'Movie Search Web App',
      type: 'Intermediate',
      description: 'Dynamic search index interface pulling live ratings, cast logs, and trailers from OMDB server nodes.',
      bullets: [
        'Engineered rapid asynchronous autocomplete queries matching query inputs against REST server hubs.',
        'Designed lightweight image fallback grids for absent posters and responsive responsive container cells.',
        'Implemented query debounce techniques to preserve server network overhead bounds.'
      ],
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'REST API Integration', 'Fetch API'],
      githubUrl: 'https://github.com/Swarajp-ops/Movie-search.git'
    }
  ];

  const filteredProjects = projects.filter(
    (p) => activeFilter === 'All' || p.type === activeFilter
  );

  const handleDownloadResume = () => {
    // Print the page of Swaraj Patil Resume
    window.print();
  };

  return (
    <motion.div
      id="projects-screen"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-5xl mx-auto px-6 py-20 md:py-32"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500 block mb-2">02 / Portfolio</span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-zinc-950 dark:text-white tracking-tight">
            Selected Work
          </h2>
        </div>

        {/* Big Action Button (Download Resume) */}
        <motion.button
          onClick={handleDownloadResume}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2 px-5 py-3 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-sans font-medium text-sm border border-zinc-950 dark:border-white hover:bg-transparent dark:hover:bg-transparent hover:text-zinc-950 dark:hover:text-white transition-all cursor-pointer shadow-xs self-start md:self-auto"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Download PDF Resume</span>
        </motion.button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-10">
        <span className="text-xs font-mono font-bold uppercase text-zinc-400 mr-2 flex items-center gap-1">
          <Filter className="w-3.5 h-3.5" /> Filter:
        </span>
        {(['All', 'Featured', 'Intermediate'] as const).map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-all cursor-pointer ${
              activeFilter === filter
                ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 border border-transparent'
                : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 border border-transparent'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Active Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col justify-between border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 md:p-8 bg-white/40 dark:bg-zinc-950/20 backdrop-blur-md hover:border-zinc-950 dark:hover:border-white transition-all duration-300 relative group"
            >
              {/* Type tag icon background indicator */}
              <div className="absolute top-6 right-6">
                {project.type === 'Featured' ? (
                  <span className="flex items-center gap-1 text-[10px] font-mono font-semibold uppercase px-2.5 py-1 rounded bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 tracking-wider">
                    <Sparkles className="w-3 h-3 text-amber-400" /> Featured
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-[10px] font-mono font-semibold uppercase px-2.5 py-1 rounded bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 tracking-wider border border-zinc-200 dark:border-zinc-700">
                    <Layers className="w-3 h-3" /> Practice
                  </span>
                )}
              </div>

              <div>
                {/* Title */}
                <h3 className="font-display font-extrabold text-xl md:text-2xl text-zinc-950 dark:text-white mb-2 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
                  {project.title}
                </h3>

                {/* Subtitle / intro */}
                <p className="font-sans text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-6">
                  {project.description}
                </p>

                {/* Features Bullets list */}
                <ul className="space-y-3 mb-8">
                  {project.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="font-sans text-xs md:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom footer bar of project card */}
              <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6 mt-auto">
                {/* Tech chips list */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/80 px-2 py-0.5 rounded border border-zinc-200/40 dark:border-zinc-700/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Direct Action URLs Links */}
                <div className="flex gap-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-950 dark:text-white hover:underline uppercase tracking-wide group/link cursor-pointer"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/link:-translate-y-0.5" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-950 dark:text-white hover:underline uppercase tracking-wide group/link cursor-pointer"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Source Code</span>
                      <FolderGit2 className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
