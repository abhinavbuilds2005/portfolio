import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye, X, CheckCircle2, Download, ShieldCheck } from 'lucide-react';
import { BlurRevealText } from '../effects/BlurRevealText';

interface CertificateItem {
  id: string;
  badge: string;
  year: string;
  title: string;
  issuer: string;
  credentialId?: string;
  description: string;
  tags: string[];
  pdfUrl?: string;
  imageUrl?: string;
  verifyUrl?: string;
}

export const CertificatesSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedCert) setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  const certificates: CertificateItem[] = [
    {
      id: 'sih-gateway',
      badge: 'SMART INDIA HACKATHON',
      year: '2026',
      title: 'Gear UP Season 5: Gateway to Smart India Hackathon',
      issuer: 'Dept. of Student Research & Project – Student Welfare Wing, LPU',
      credentialId: 'Certificate No. 510168 (Issued 03-11-2026)',
      description:
        'Competed in the intensive Smart India Hackathon gateway sprint (10–11 Sep 2026), engineering DocuShield AI for automated forensic document verification and tamper detection.',
      tags: ['SIH 2026', 'DocuShield AI', 'Hackathon', 'LPU NAAC A++'],
      pdfUrl: '/certificates/sih_gateway_certificate.pdf',
      imageUrl: '/certificates/sih_gateway_certificate.png',
    },
    {
      id: 'hackerrank-sql',
      badge: '5★ GOLD BADGE',
      year: '2026',
      title: 'HackerRank SQL (Advanced)',
      issuer: 'HackerRank Certified Professional',
      credentialId: 'HackerRank Certified 5-Star Gold Badge',
      description:
        'Demonstrated mastery of advanced relational database architecture, recursive CTEs, analytical window functions (RANK, DENSE_RANK, LEAD, LAG), and query optimization.',
      tags: ['SQL (Advanced)', 'Window Functions', 'Query Optimization', 'Relational Schemas'],
      verifyUrl: 'https://www.hackerrank.com/certificates/3e7a4b934211',
      imageUrl: '/certificates/hackerrank_sql_advanced.png',
      pdfUrl: '/certificates/hackerrank_sql_advanced.png',
    },
    {
      id: 'infosys-python',
      badge: 'PROFESSIONAL ACCREDITED',
      year: '2026',
      title: 'Infosys Springboard Python Certification',
      issuer: 'Infosys Springboard',
      credentialId: 'Infosys Springboard Accredited',
      description:
        'Certified in Python language internals, algorithmic complexity, object-oriented architecture, exception hierarchies, and modular package organization.',
      tags: ['Python Internals', 'OOP Design', 'Data Structures', 'Infosys Accredited'],
      verifyUrl: 'https://infyspringboard.onwingspan.com/',
      imageUrl: '/certificates/infosys_python_certification.png',
      pdfUrl: '/certificates/infosys_python_certification.png',
    },
    {
      id: 'ibm-python',
      badge: 'IBM VERIFIED',
      year: '2026',
      title: 'Python 101 for Data Science',
      issuer: 'Cognitive Class · Powered by IBM Developer Skills Network',
      credentialId: 'ebedc993179f41149ed2a7fb0c83b612',
      description:
        'Rigorous computational evaluation in Python programming for Data Science. Certified in data structures, functions, exception handling, and data processing with Pandas and NumPy.',
      tags: ['Python', 'Data Science', 'IBM Network', 'Pandas', 'NumPy'],
      verifyUrl: 'https://courses.cognitiveclass.ai/certificates/ebedc993179f41149ed2a7fb0c83b612',
      pdfUrl: '/certificates/ibm_python_data_science.pdf',
      imageUrl: '/certificates/ibm_python_data_science.png',
    },
    {
      id: 'c-programming',
      badge: '150-HOUR SPECIALIZATION',
      year: '2026',
      title: 'Computer Programming in C Language',
      issuer: 'Lovely Professional University & iamneo (An NIIT Venture)',
      credentialId: '23dK7aL4bM5Dj3Dk3BIl',
      description:
        '150 hours of intensive coursework covering memory architecture, pointers, dynamic memory allocation, procedural recursion, and custom data structures.',
      tags: ['C Language', 'Memory Management', 'Pointers', 'LPU Academics'],
      verifyUrl: 'https://lpucolab438.examly.io/certificate/U2FsdGVkX1%2B%2FuDSBq1oWD2CCNJq0i3IvFc%2F92Re%2F%2F6I%3D',
      pdfUrl: '/certificates/c_programming_certificate.pdf',
      imageUrl: '/certificates/c_programming_certificate.png',
    },
    {
      id: 'nptel-llm',
      badge: 'IIT MADRAS',
      year: '2026',
      title: 'Introduction to Large Language Models (LLMs)',
      issuer: 'Indian Institute of Technology Madras · NPTEL',
      credentialId: 'NPTEL26CS171MANUAL0000154',
      description:
        '12-week rigorous academic specialization covering Transformer architectures, self-attention mechanics, tokenization, pre-training objectives, and fine-tuning.',
      tags: ['Transformers', 'Attention', 'LLM Architectures', 'IIT Madras'],
      pdfUrl: '/certificates/nptel_llm_certificate.pdf',
      imageUrl: '/certificates/nptel_llm_certificate.png',
    },
  ];

  return (
    <section id="certificates" className="py-20 sm:py-24 px-5 sm:px-10 max-w-7xl mx-auto border-t border-white/10 relative overflow-hidden">
      {/* Subtle Dot-Grid Certification Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="mb-12">
          <span className="font-sans font-bold text-xs tracking-widest uppercase text-[#ff8a3d] flex items-center gap-1.5 mb-3">
            <ShieldCheck className="w-4 h-4" />
            <span>— PROOF YOU BUILT IT</span>
          </span>
          <BlurRevealText
            text="Verified Accreditations."
            gradientHighlight="Accreditations."
            className="fx-h2 text-4xl sm:text-5xl lg:text-6xl"
          />
          <p className="text-sm sm:text-base text-[#b9b9c0] max-w-2xl mt-3 leading-relaxed">
            Click any credential card to inspect the official certificate preview and verification ID.
          </p>
        </div>

        {/* Grid of Certificates */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              className="fx-card rounded-2xl p-6 hover:border-[#e864a8]/55 hover:shadow-[0_20px_50px_-15px_rgba(232,100,168,0.35)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-[#ff9a45]/15 text-[#ff9a45] border border-[#ff9a45]/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {cert.badge}
                  </span>
                  <span className="text-xs font-mono text-[#71717a] font-semibold">{cert.year}</span>
                </div>

                <h3 className="font-sans font-bold text-lg text-white group-hover:text-[#ff9a45] transition-colors leading-snug">
                  {cert.title}
                </h3>

                <div className="text-xs font-medium text-[#b9b9c0] mt-1">{cert.issuer}</div>

                <p className="text-xs text-[#71717a] mt-3 line-clamp-2 leading-relaxed">{cert.description}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#e864a8] transition-colors">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect Credential</span>
                </span>
                <span className="text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Verified</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certificate Modal Viewer */}
      <AnimatePresence>
        {selectedCert && (
          <div
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              onClick={(e) => e.stopPropagation()}
              className="fx-card-glow rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative text-white"
            >
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-colors"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-4">
                <span className="bg-[#ff9a45]/15 text-[#ff9a45] border border-[#ff9a45]/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {selectedCert.badge}
                </span>
                <h3 className="text-2xl font-extrabold text-white mt-2 font-sans">
                  {selectedCert.title}
                </h3>
                <p className="text-sm text-[#b9b9c0] mt-0.5">{selectedCert.issuer}</p>
              </div>

              <div className="bg-black/60 border border-white/10 rounded-xl overflow-hidden my-4 relative flex items-center justify-center min-h-[260px]">
                {selectedCert.imageUrl ? (
                  <img
                    src={selectedCert.imageUrl}
                    alt={selectedCert.title}
                    className="w-full h-auto max-h-[460px] object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                ) : null}

                <div className="absolute bottom-3 right-3 bg-[#0B0F19]/90 backdrop-blur-md border border-emerald-500/35 text-white px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Officially Verified Credential</span>
                </div>
              </div>

              <p className="text-sm text-[#b9b9c0] leading-relaxed my-4">{selectedCert.description}</p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div className="text-xs font-mono text-[#71717a]">
                  Credential ID: {selectedCert.credentialId || 'Verified Record'}
                </div>

                <div className="flex items-center gap-3">
                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="fx-btn-primary text-xs px-4 py-2"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Verify Online</span>
                    </a>
                  )}

                  {selectedCert.pdfUrl && (
                    <a
                      href={selectedCert.pdfUrl}
                      download
                      className="fx-btn-gradient text-xs px-4 py-2"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
