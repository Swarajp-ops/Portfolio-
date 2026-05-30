import { motion } from 'motion/react';
import { Award, Briefcase, FileText, Printer, Star, GitBranch, GraduationCap } from 'lucide-react';

export default function ExperienceScreen() {
  const achievements = [
    {
      title: 'Full-Stack Developer portfolio',
      description: 'Delivered 5+ production-grade MERN/Full-Stack applications showcasing robust database schemas, secure authentication, API routers, and clean interfaces.',
      icon: <Star className="w-5 h-5 text-amber-500" />,
    },
    {
      title: 'Active GitHub Contributions',
      description: 'Maintained a regular repository cycle displaying strict code separation, proper documentation, branch management, and robust version release protocols.',
      icon: <GitBranch className="w-5 h-5 text-zinc-900 dark:text-zinc-50" />,
    },
    {
      title: 'AI Engineering Workshop by NextWave',
      description: 'Completed comprehensive neural training workflows, multi-agent modeling structures, prompt workflows, and practical machine learning problems.',
      icon: <Award className="w-5 h-5 text-zinc-900 dark:text-zinc-50" />,
    },
  ];

  const resumePrints = [
    {
      section: 'Education',
      details: [
        {
          heading: 'B.Tech – Electronics Engineering',
          sub: 'Sant Gajanan Maharaj College of Engineering',
          meta: 'CGPA: 8.2 / 10 | Maharashtra, India',
        }
      ]
    },
    {
      section: 'Technical Skills Profile',
      details: [
        {
          heading: 'Languages & DB',
          sub: 'JavaScript (ES6+), TypeScript, Java, SQL, C++, MongoDB, Mongoose ODM',
          meta: 'Relational & Document structures',
        },
        {
          heading: 'Frameworks',
          sub: 'ReactJS, Next.js, Node.js, Express.js, REST API architecture',
          meta: 'Full-stack delivery tools',
        }
      ]
    }
  ];

  const triggerPrint = () => {
    window.print();
  };

  return (
    <motion.div
      id="experience-screen"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-4xl mx-auto px-6 py-20 md:py-32"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500 block mb-2">03 / Achievements</span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-zinc-950 dark:text-white tracking-tight">
            Qualifications
          </h2>
        </div>

        <button
          onClick={triggerPrint}
          className="flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold text-zinc-900 dark:text-zinc-100 hover:text-zinc-650 dark:hover:text-zinc-300 border border-zinc-300 dark:border-zinc-700 hover:border-zinc-955 dark:hover:border-white rounded-lg transition-colors cursor-pointer self-start sm:self-auto bg-white/50 dark:bg-zinc-900/50"
        >
          <Printer className="w-4 h-4" />
          <span>Interactive Print Resume</span>
        </button>
      </div>

      {/* Grid of accomplishments */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="md:col-span-2 space-y-6">
          <h3 className="font-display font-extrabold text-xl text-zinc-950 dark:text-white mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-zinc-500" /> Key Milestones & Activities
          </h3>
          
          <div className="space-y-6">
            {achievements.map((item, idx) => (
              <div
                key={idx}
                className="flex gap-4 p-5 rounded-xl border border-zinc-200/60 dark:border-zinc-800/60 bg-white/30 dark:bg-zinc-900/10 hover:border-zinc-505 dark:hover:border-zinc-400 transition-colors"
              >
                <div className="mt-1 flex items-center justify-center p-2.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 shrink-0 h-10 w-10">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-zinc-950 dark:text-white text-base">
                    {item.title}
                  </h4>
                  <p className="font-sans text-sm text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Mini Education card */}
        <div className="space-y-6">
          <h3 className="font-display font-bold text-xl text-zinc-950 dark:text-white mb-4 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-zinc-500" /> Education Info
          </h3>
          
          <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30">
            <span className="font-mono text-[10px] font-bold text-zinc-400 uppercase">2020 – 2024</span>
            <h4 className="font-sans font-bold text-sm text-zinc-950 dark:text-white mt-1">
              Bachelor of Technology
            </h4>
            <p className="font-sans text-xs text-zinc-500 dark:text-zinc-400">
              Electronics Engineering
            </p>
            <p className="font-sans text-xs text-zinc-700 dark:text-zinc-300 font-semibold mt-2">
              SGM College of Engineering
            </p>
            
            <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
              <span className="text-[10px] font-mono text-zinc-400 block uppercase">Academic score</span>
              <span className="text-sm font-bold text-zinc-950 dark:text-white font-mono">8.2 / 10 CGPA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Resume Sheet preview block */}
      <div className="border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 md:p-8 bg-white/40 dark:bg-zinc-950/20 backdrop-blur-md">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-zinc-400" />
            <h3 className="font-display font-semibold text-lg text-zinc-950 dark:text-white">
              Resume Quick Sheet
            </h3>
          </div>
          <span className="text-[10px] font-mono font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 px-2 py-0.5 rounded uppercase tracking-wider">
            Ready to print
          </span>
        </div>

        <div className="space-y-6">
          {resumePrints.map((section, sIdx) => (
            <div key={sIdx} className="border-l-2 border-zinc-300 dark:border-zinc-700 pl-4 py-1">
              <h4 className="font-mono text-xs text-zinc-500 uppercase tracking-widest mb-3">
                {section.section}
              </h4>
              <div className="space-y-4">
                {section.details.map((detail, dIdx) => (
                  <div key={dIdx}>
                    <p className="font-sans font-bold text-sm text-zinc-950 dark:text-white">
                      {detail.heading}
                    </p>
                    <p className="font-sans text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                      {detail.sub}
                    </p>
                    <p className="font-mono text-[10px] text-zinc-400 mt-1">
                      {detail.meta}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex justify-end">
          <button
            onClick={triggerPrint}
            className="w-full sm:w-auto px-5 py-2.5 bg-zinc-955 text-white dark:bg-white dark:text-zinc-955 rounded-lg text-xs font-mono font-bold uppercase tracking-wider hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            Direct Print to PDF
          </button>
        </div>
      </div>
    </motion.div>
  );
}
