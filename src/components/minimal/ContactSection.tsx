import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Check,
  Copy,
  Send,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Github,
  Linkedin,
  Instagram,
  Plus,
} from 'lucide-react';
import { MagneticButton } from '../editorial/MagneticButton';
import { BlurRevealText } from '../effects/BlurRevealText';

interface FaqItem {
  q: string;
  a: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'What internship / engineering roles are you available for?',
    a: 'Available for Summer & Fall 2026/27 AI/ML Engineering, Computer Vision, Applied GenAI, and Python/FastAPI Backend Engineering internships—both onsite and remote.',
  },
  {
    q: 'How is DocuShield AI validated beyond notebook accuracy?',
    a: 'DocuShield AI combines Error Level Analysis (ELA), ORB copy-move homography, 128D FaceNet biometrics, ICAO Doc 9303 7-3-1 check digits, and Verhoeff D5 checksums—verified by a 90-test automated suite benchmarked under 42ms latency.',
  },
  {
    q: 'Can you integrate LLMs reliably without third-party outage crashes?',
    a: 'Yes. In ATS Resume Analyzer, Groq Llama 3 generative feedback runs alongside an automatic deterministic NLP & heuristic fallback layer so users always receive instant structured analysis even under strict rate limits.',
  },
  {
    q: 'What core stack do you ship most frequently?',
    a: 'Python, PyTorch, OpenCV, Scikit-Learn, FastAPI, Docker, PostgreSQL/Supabase, React + TypeScript, and C++20 for algorithmic optimization and edge performance.',
  },
];

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const email = 'abhinavanand9996@gmail.com';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    botcheck: '',
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMsg, setStatusMsg] = useState('');

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.botcheck) {
      setFormStatus('success');
      setStatusMsg('Message sent successfully!');
      return;
    }

    const name = formData.name.trim();
    const emailInput = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !emailInput || !message) {
      setFormStatus('error');
      setStatusMsg('Please provide your name, email, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput)) {
      setFormStatus('error');
      setStatusMsg('Please enter a valid email address.');
      return;
    }

    setFormStatus('loading');
    setStatusMsg('');

    let sent = false;

    // 1. Primary Direct Dispatch: FormSubmit.co endpoint
    try {
      const fsRes = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email: emailInput,
          message,
          _subject: `New Transmission from AI Engineering Portfolio: ${name}`,
          _replyto: emailInput,
        }),
      });

      if (fsRes.ok) {
        const data = await fsRes.json().catch(() => null);
        if (data && (data.success === 'true' || data.success === true)) {
          sent = true;
        }
      }
    } catch {
      // Continue to backup
    }

    // 2. Backup & Log: Netlify Forms
    try {
      const netlifyRes = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'contact',
          name,
          email: emailInput,
          message,
        }).toString(),
      });
      if (netlifyRes.ok && !sent) {
        sent = true;
      }
    } catch {
      // Continue
    }

    // 3. Local dev fallback
    if (!sent && window.location.hostname === 'localhost') {
      try {
        const localRes = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email: emailInput, message }),
        });
        if (localRes.ok) {
          sent = true;
        }
      } catch {
        // Continue
      }
    }

    if (sent) {
      setFormStatus('success');
      setStatusMsg("Message delivered directly to Abhinav's inbox! I'll get back to you shortly.");
      setFormData({ name: '', email: '', message: '', botcheck: '' });
    } else {
      setFormStatus('error');
      setStatusMsg('Direct dispatch failed to connect. You can email abhinavanand9996@gmail.com directly.');
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 px-5 sm:px-10 max-w-7xl mx-auto border-t border-white/10">
      {/* 1. FAQ ACCORDION ("Questions, answered") */}
      <div className="mb-20 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="font-sans font-bold text-xs tracking-widest uppercase text-[#ff8a3d] block mb-2">
            — QUICK BRIEFING
          </span>
          <BlurRevealText
            text="Questions, answered."
            gradientHighlight="answered."
            className="fx-h2 text-3xl sm:text-5xl"
          />
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-sans font-bold text-base sm:text-lg text-[#f5f5f7] group-hover:text-[#ff9a45] transition-colors">
                    {item.q}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full border border-white/15 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-45 bg-white text-black border-white' : 'text-[#b9b9c0]'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm text-[#b9b9c0] pt-3 pr-10 leading-relaxed">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. KEYSTONE ARCH + CONTACT SECTION HEADER */}
      <div className="relative pt-10 mb-14 text-center">
        {/* Puzzle Arch SVG + Levitating Tri-Color Keystone */}
        <div className="max-w-xl mx-auto relative flex flex-col items-center justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl fx-grad-surface p-0.5 shadow-[0_0_40px_rgba(232,100,168,0.65)] animate-fx-bob mb-4 flex items-center justify-center">
            <div className="w-full h-full rounded-[14px] bg-black/20 flex items-center justify-center font-sans font-extrabold text-xl text-black">
              AA
            </div>
          </div>

          <svg viewBox="0 0 440 120" className="w-full max-w-[440px] h-auto opacity-80 pointer-events-none">
            <path
              d="M 20 115 A 200 200 0 0 1 420 115"
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="26"
              strokeDasharray="68 8"
            />
            <path
              d="M 20 115 A 200 200 0 0 1 420 115"
              fill="none"
              stroke="url(#archGrad)"
              strokeWidth="2"
              strokeOpacity="0.6"
            />
            <defs>
              <linearGradient id="archGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff9a45" />
                <stop offset="50%" stopColor="#e864a8" />
                <stop offset="100%" stopColor="#8f6cf0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <span className="font-sans font-bold text-xs tracking-widest uppercase text-[#ff8a3d] block mb-3">
          — INITIATE CONTACT
        </span>
        <BlurRevealText
          text="AI won't wait. Start a conversation."
          gradientHighlight="conversation."
          className="fx-h2 text-4xl sm:text-5xl lg:text-6xl mx-auto"
        />
        <p className="text-sm sm:text-base text-[#b9b9c0] max-w-2xl mx-auto mt-3 leading-relaxed">
          Available for software engineering &amp; AI/ML internships for 2026/27. Let&apos;s build production-grade intelligent systems together.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Direct Inbox & Verified Socials */}
        <div className="lg:col-span-5 space-y-6">
          <div className="fx-card rounded-2xl p-6">
            <div className="text-xs font-mono font-bold text-[#ff9a45] uppercase tracking-wider mb-2">
              DIRECT INBOX
            </div>
            <div className="font-sans font-bold text-base sm:text-lg text-white break-all">{email}</div>

            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/10">
              <button
                onClick={copyToClipboard}
                className="inline-flex items-center gap-2 bg-white text-[#0b0b0f] hover:bg-slate-200 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e864a8] hover:underline"
              >
                <span>Open Mail App</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="fx-card rounded-2xl p-6">
            <div className="text-xs font-mono font-bold text-[#ff9a45] uppercase tracking-wider mb-3">
              CONNECT &amp; FOLLOW
            </div>
            <div className="space-y-2">
              {[
                { href: 'https://www.linkedin.com/in/abhinav-anand-865926300', label: 'LinkedIn Profile', handle: '/abhinav-anand ↗', icon: <Linkedin className="w-4 h-4 text-[#8f6cf0]" />, hover: 'hover:text-[#ff9a45]', ext: true },
                { href: 'https://github.com/abhinavbuilds2005', label: 'GitHub Repositories', handle: '/abhinavbuilds2005 ↗', icon: <Github className="w-4 h-4 text-white" />, hover: 'hover:text-[#ff9a45]', ext: true },
                { href: 'https://www.instagram.com/cse.abhinav/', label: 'Instagram', handle: '/cse.abhinav ↗', icon: <Instagram className="w-4 h-4 text-[#e864a8]" />, hover: 'hover:text-[#e864a8]', ext: true },
                { href: `mailto:${email}`, label: 'Direct Email', handle: `${email} ↗`, icon: <Mail className="w-4 h-4 text-[#ff9a45]" />, hover: 'hover:text-[#ff9a45]', ext: false, truncate: true },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.ext ? '_blank' : undefined}
                  rel={s.ext ? 'noopener noreferrer' : undefined}
                  className={`flex items-center justify-between text-sm text-[#f5f5f7] ${s.hover} transition-colors p-2.5 rounded-xl hover:bg-white/[0.04]`}
                >
                  <span className="flex items-center gap-2.5 font-medium">
                    {s.icon}
                    <span>{s.label}</span>
                  </span>
                  <span className={`text-xs text-[#71717a] font-mono ${s.truncate ? 'truncate max-w-[175px]' : ''}`}>
                    {s.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Dark Glowing Direct Transmission Form */}
        <div className="lg:col-span-7 fx-card-glow rounded-3xl p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-white">
              Send a Direct Message
            </h3>
            <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 rounded-full">
              DIRECT DELIVERY
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="botcheck"
              value={formData.botcheck}
              onChange={handleChange}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-[#b9b9c0] mb-1.5 uppercase tracking-wider"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Alex Mercer"
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-[#52525b] focus:outline-none focus:border-[#e864a8] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-[#b9b9c0] mb-1.5 uppercase tracking-wider"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. alex@company.com"
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-[#52525b] focus:outline-none focus:border-[#e864a8] transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-[#b9b9c0] mb-1.5 uppercase tracking-wider"
              >
                Message / Inquiry
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                placeholder="Hi Abhinav, I'd like to discuss an AI/ML internship or project collaboration..."
                className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-[#52525b] focus:outline-none focus:border-[#e864a8] transition-colors resize-none"
              />
            </div>

            {statusMsg && (
              <div
                className={`p-3.5 rounded-xl text-xs font-medium flex items-center justify-between gap-2 ${
                  formStatus === 'success'
                    ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/40'
                    : 'bg-rose-950/60 text-rose-300 border border-rose-500/40'
                }`}
              >
                <div className="flex items-center gap-2">
                  {formStatus === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                  <span>{statusMsg}</span>
                </div>
                {formStatus === 'error' && (
                  <a
                    href={`mailto:${email}?subject=Contact%20from%20Portfolio&body=${encodeURIComponent(formData.message)}`}
                    className="font-bold underline text-white shrink-0 ml-2"
                  >
                    Draft Email ↗
                  </a>
                )}
              </div>
            )}

            <MagneticButton strength={0.25}>
              <button
                type="submit"
                disabled={formStatus === 'loading'}
                className="fx-btn-primary text-xs px-7 py-3.5 disabled:opacity-50"
              >
                {formStatus === 'loading' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Transmitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </MagneticButton>
          </form>
        </div>
      </div>
    </section>
  );
};
