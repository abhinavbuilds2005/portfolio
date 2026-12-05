import React from 'react';

export const TechStrip: React.FC = () => {
  const technologies = [
    { name: 'Python', color: '#3776AB' },
    { name: 'PyTorch', color: '#EE4C2C' },
    { name: 'OpenCV', color: '#34A853' },
    { name: 'FastAPI', color: '#10B981' },
    { name: 'Scikit-Learn', color: '#F7931E' },
    { name: 'Docker', color: '#2496ED' },
    { name: 'Groq Llama 3', color: '#FF9A45' },
    { name: 'LangChain', color: '#00A67E' },
    { name: 'Sentence Transformers', color: '#8F6CF0' },
    { name: 'PostgreSQL', color: '#60A5FA' },
    { name: 'React & TypeScript', color: '#61DAFB' },
    { name: 'ONNX Runtime', color: '#E864A8' },
  ];

  // Duplicate list for seamless infinite CSS marquee (`fx-mq`)
  const items = [...technologies, ...technologies];

  return (
    <div className="relative w-full border-y border-white/10 bg-[#050507] py-4 overflow-hidden">
      {/* Side black gradient fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent z-10" />

      <div className="animate-fx-mq flex items-center gap-8">
        {items.map((tech, idx) => (
          <div
            key={`${tech.name}-${idx}`}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0e0e12] border border-white/10 hover:border-white/25 transition-colors shrink-0"
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: tech.color, boxShadow: `0 0 10px ${tech.color}` }}
            />
            <span className="font-sans font-semibold text-xs sm:text-sm text-[#f5f5f7] whitespace-nowrap">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
