import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Github, Send, CheckCircle2, History, Trash2 } from 'lucide-react';

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export default function ContactScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [messagesHistory, setMessagesHistory] = useState<Message[]>([]);

  // Load history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('swaraj_portfolio_messages');
    if (saved) {
      try {
        setMessagesHistory(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      name,
      email,
      subject: subject || 'General Inquiry',
      message,
      timestamp: new Date().toLocaleString(),
    };

    const updated = [newMessage, ...messagesHistory];
    setMessagesHistory(updated);
    localStorage.setItem('swaraj_portfolio_messages', JSON.stringify(updated));

    // Reset Form
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setIsSuccess(true);

    setTimeout(() => {
      setIsSuccess(false);
    }, 5000);
  };

  const clearHistory = () => {
    localStorage.removeItem('swaraj_portfolio_messages');
    setMessagesHistory([]);
  };

  return (
    <motion.div
      id="contact-screen"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-4xl mx-auto px-6 py-20 md:py-32"
    >
      {/* Header */}
      <div className="mb-12 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <span className="font-mono text-xs uppercase tracking-widest text-zinc-500 block mb-2">04 / Connect</span>
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-zinc-950 dark:text-white tracking-tight">
          Get in Touch
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        {/* Sidebar Info columns */}
        <div className="md:col-span-5 space-y-8">
          <div>
            <h3 className="font-display font-extrabold text-xl text-zinc-950 dark:text-white mb-3">
              Reach Out Directly
            </h3>
            <p className="font-sans text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-6">
              I am open to full-stack internships, development roles, or simple feedback. Do not hesitate to initiate contact.
            </p>
          </div>

          <div className="space-y-4">
            {/* Email link */}
            <a
              href="mailto:pilly2702@gmail.com"
              className="flex items-center gap-4 p-4 rounded-xl border border-zinc-200/60 dark:border-zinc-850/60 bg-white/20 dark:bg-zinc-900/10 hover:border-zinc-950 dark:hover:border-white transition-all group"
            >
              <div className="p-3 rounded-lg bg-zinc-100 dark:bg-zinc-850 text-zinc-700 dark:text-zinc-300 group-hover:scale-105 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div className="overflow-hidden">
                <span className="text-[10px] font-mono text-zinc-400 uppercase block">Email Address</span>
                <span className="text-sm font-sans font-semibold text-zinc-950 dark:text-white truncate block">
                  pilly2702@gmail.com
                </span>
              </div>
            </a>

            {/* Phone link */}
            <a
              href="tel:+917058650218"
              className="flex items-center gap-4 p-4 rounded-xl border border-zinc-200/60 dark:border-zinc-850/60 bg-white/20 dark:bg-zinc-900/10 hover:border-zinc-950 dark:hover:border-white transition-all group"
            >
              <div className="p-3 rounded-lg bg-zinc-100 dark:bg-zinc-850 text-zinc-700 dark:text-zinc-300 group-hover:scale-105 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase block">Phone Number</span>
                <span className="text-sm font-sans font-semibold text-zinc-950 dark:text-white block">
                  +91 7058650218
                </span>
              </div>
            </a>

            {/* GitHub link */}
            <a
              href="https://github.com/Swarajp-ops"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl border border-zinc-200/60 dark:border-zinc-850/60 bg-white/20 dark:bg-zinc-900/10 hover:border-zinc-950 dark:hover:border-white transition-all group cursor-pointer"
            >
              <div className="p-3 rounded-lg bg-zinc-100 dark:bg-zinc-850 text-zinc-700 dark:text-zinc-300 group-hover:scale-105 transition-transform">
                <Github className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase block">GitHub Workspace</span>
                <span className="text-sm font-sans font-semibold text-zinc-950 dark:text-white block">
                  github.com/Swarajp-ops
                </span>
              </div>
            </a>
          </div>
        </div>

        {/* Contact Form Box matches Monochromatic Shapes rule */}
        <div className="md:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-5 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 md:p-8 bg-white/40 dark:bg-zinc-950/20 backdrop-blur-md">
            <h3 className="font-display font-bold text-lg text-zinc-950 dark:text-white mb-2">
              Send a Message
            </h3>

            <div>
              <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="eg. Swaraj Patil"
                className="w-full px-4 py-3 bg-zinc-100/70 dark:bg-zinc-900/60 border border-transparent rounded-lg text-sm text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:border-zinc-950 dark:focus:border-white focus:bg-transparent dark:focus:bg-transparent transition-all"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="eg. mail@example.com"
                  className="w-full px-4 py-3 bg-zinc-100/70 dark:bg-zinc-900/60 border border-transparent rounded-lg text-sm text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:border-zinc-950 dark:focus:border-white focus:bg-transparent dark:focus:bg-transparent transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="eg. Interview Request"
                  className="w-full px-4 py-3 bg-zinc-100/70 dark:bg-zinc-900/60 border border-transparent rounded-lg text-sm text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:border-zinc-950 dark:focus:border-white focus:bg-transparent dark:focus:bg-transparent transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-1.5">
                Message Body *
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can Swaraj help you?"
                className="w-full px-4 py-3 bg-zinc-100/70 dark:bg-zinc-900/60 border border-transparent rounded-lg text-sm text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:border-zinc-950 dark:focus:border-white focus:bg-transparent dark:focus:bg-transparent transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-sans font-bold text-sm tracking-wider uppercase rounded-xl hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>

            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-center gap-2 p-3 bg-emerald-100/90 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 rounded-lg text-xs font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Success! Your test message was recorded in your local browser storage.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>

      {/* Local Storage Message Review Console matches "Architectural Honesty" rules (no mock telemetry, but real functional logging) */}
      {messagesHistory.length > 0 && (
        <div className="border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 bg-zinc-50/50 dark:bg-zinc-900/30">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-zinc-200 dark:border-zinc-800">
            <span className="font-mono text-xs font-bold text-zinc-500 flex items-center gap-1.5 uppercase">
              <History className="w-4 h-4" /> Sent Message History ({messagesHistory.length})
            </span>
            <button
              onClick={clearHistory}
              className="text-xs font-mono text-red-500 hover:text-red-700 flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear History
            </button>
          </div>

          <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
            {messagesHistory.map((msg) => (
              <div
                key={msg.id}
                className="p-4 bg-white/50 dark:bg-zinc-900/40 rounded-lg border border-zinc-200/50 dark:border-zinc-800/50 text-xs text-zinc-650 dark:text-zinc-350"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="font-bold text-zinc-900 dark:text-white mr-2">{msg.name}</span>
                    <span className="text-zinc-450 font-mono">({msg.email})</span>
                  </div>
                  <span className="text-zinc-400 font-mono">{msg.timestamp}</span>
                </div>
                <div className="font-semibold text-zinc-850 dark:text-zinc-150 mb-1">Sub: {msg.subject}</div>
                <p className="bg-zinc-50/50 dark:bg-zinc-950/20 p-2.5 rounded border border-zinc-100 dark:border-zinc-900 leading-relaxed font-sans mt-2 whitespace-pre-wrap">
                  {msg.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
