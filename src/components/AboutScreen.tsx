import { motion } from 'motion/react';
import { Award, BookOpen, ChevronRight, Code, Cpu, Database, Eye, Terminal } from 'lucide-react';

export default function AboutScreen() {
  const skillGroups = [
    {
      category: 'Languages',
      icon: <Terminal className="w-5 h-5" />,
      skills: ['JavaScript (ES6+)', 'TypeScript', 'Java', 'SQL', 'C++'],
    },
    {
      category: 'Frontend',
      icon: <Code className="w-5 h-5" />,
      skills: ['ReactJS', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    {
      category: 'Backend',
      icon: <Cpu className="w-5 h-5" />,
      skills: ['Node.js', 'Express.js', 'REST API Development', 'JWT Auth'],
    },
    {
      category: 'Database',
      icon: <Database className="w-5 h-5" />,
      skills: ['MongoDB', 'Mongoose ODM', 'Query Optimization', 'JSON/BSON'],
    },
    {
      category: 'Tools & Platforms',
      icon: <Award className="w-5 h-5" />,
      skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel', 'Railway'],
    },
    {
      category: 'Core Concepts',
      icon: <Eye className="w-5 h-5" />,
      skills: [
        'JWT Authentication',
        'CRUD Operations',
        'Third-Party API Integration',
        'Responsive Web Design',
        'Real-Time Features',
        'MVC Architecture',
      ],
    },
  ];

  return (
    <motion.div
      id="about-screen"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-4xl mx-auto px-6 py-20 md:py-32"
    >
      {/* Page Title */}
      <div className="mb-12 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <span className="font-mono text-xs uppercase tracking-widest text-zinc-500 block mb-2">01 / Swaraj Patil</span>
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-zinc-950 dark:text-white tracking-tight">
          About Swaraj
        </h2>
      </div>

      {/* Intro Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        <div className="md:col-span-2 space-y-6">
          <p className="font-sans text-lg md:text-xl text-zinc-800 dark:text-zinc-200 leading-relaxed font-light">
            I am a <strong className="font-semibold text-zinc-950 dark:text-white">Full-Stack MERN Developer</strong> with hands-on experience designing, developing, and deploying scalable web applications using ReactJS, Node.js, ExpressJS, and MongoDB.
          </p>
          <p className="font-sans text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            I am highly proficient in REST API development, JWT authentication, and AI-integrated product workflows. Currently seeking a full-stack development internship to apply my expertise in end-to-end application development, responsive UI design, and cloud deployment.
          </p>
        </div>
        
        {/* Detail Sidebar Card */}
        <div className="border border-zinc-900/10 dark:border-white/10 rounded-2xl p-6 bg-zinc-50 dark:bg-zinc-900/50 flex flex-col justify-between">
          <div>
            <h3 className="font-display font-bold text-lg text-zinc-900 dark:text-zinc-100 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-zinc-500" /> Education
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-sans font-semibold text-sm text-zinc-950 dark:text-white">
                  Sant Gajanan Maharaj College of Engineering
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  B.Tech – Electronics Engineering
                </p>
                <div className="flex justify-between items-center mt-2 text-xs font-mono font-medium text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-800 px-2 py-1 rounded border border-zinc-200/50 dark:border-zinc-700/50 w-fit">
                  CGPA: 8.2 / 10
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4 mt-6">
            <span className="text-xs font-mono text-zinc-500 block">Location</span>
            <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">Maharashtra, India</span>
          </div>
        </div>
      </div>

      {/* Skill Grid */}
      <div className="space-y-8">
        <h3 className="font-display font-bold text-2xl text-zinc-950 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-2">
          Technical Skills
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {skillGroups.map((group, groupIdx) => (
            <motion.div
              key={groupIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: groupIdx * 0.05, duration: 0.4 }}
              className="border border-zinc-200 dark:border-zinc-800/80 rounded-xl p-5 hover:border-zinc-950 dark:hover:border-white transition-all duration-300 bg-white/20 dark:bg-zinc-900/10 hover:shadow-2xs"
            >
              <div className="flex items-center gap-2 mb-3 text-zinc-950 dark:text-white">
                <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                  {group.icon}
                </div>
                <h4 className="font-display font-bold text-base">{group.category}</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, skillIdx) => (
                  <span
                    key={skillIdx}
                    className="font-space text-xs font-medium px-3 py-1 rounded bg-zinc-100/80 dark:bg-zinc-800/80 text-zinc-800 dark:text-zinc-200 border border-zinc-200/50 dark:border-zinc-700/50 flex items-center gap-1"
                  >
                    <ChevronRight className="w-3 h-3 text-zinc-400" />
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
