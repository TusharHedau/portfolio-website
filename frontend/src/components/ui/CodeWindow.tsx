import React, { useState, useEffect } from 'react';
import { Terminal, Copy, Check } from 'lucide-react';

const codeLines = [
  { line: 1, content: [{ text: '@RestController', color: '#c586c0' }] },
  {
    line: 2,
    content: [
      { text: '@RequestMapping', color: '#dcdcaa' },
      { text: '(', color: '#d4d4d4' },
      { text: '"/api/developer"', color: '#ce9178' },
      { text: ')', color: '#d4d4d4' },
    ],
  },
  { line: 3, content: [{ text: '// Spring Boot REST Controller', color: '#6a9955' }] },
  {
    line: 4,
    content: [
      { text: 'public ', color: '#c586c0' },
      { text: 'class ', color: '#c586c0' },
      { text: 'TusharController ', color: '#4ec9b0' },
      { text: '{', color: '#d4d4d4' },
    ],
  },
  { line: 5, content: [{ text: '    @GetMapping', color: '#dcdcaa' }] },
  {
    line: 6,
    content: [
      { text: '    public ', color: '#c586c0' },
      { text: 'Developer ', color: '#4ec9b0' },
      { text: 'profile', color: '#dcdcaa' },
      { text: '() {', color: '#d4d4d4' },
    ],
  },
  {
    line: 7,
    content: [
      { text: '        return ', color: '#c586c0' },
      { text: 'Developer', color: '#4ec9b0' },
      { text: '.', color: '#d4d4d4' },
      { text: 'builder', color: '#dcdcaa' },
      { text: '()', color: '#d4d4d4' },
    ],
  },
  {
    line: 8,
    content: [
      { text: '            .name(', color: '#dcdcaa' },
      { text: '"Tushar Hedau"', color: '#ce9178' },
      { text: ')', color: '#d4d4d4' },
    ],
  },
  {
    line: 9,
    content: [
      { text: '            .role(', color: '#dcdcaa' },
      { text: '"Java Backend Developer"', color: '#ce9178' },
      { text: ')', color: '#d4d4d4' },
    ],
  },
  {
    line: 10,
    content: [
      { text: '            .stack(', color: '#dcdcaa' },
      { text: '"Spring Boot & Microservices"', color: '#ce9178' },
      { text: ')', color: '#d4d4d4' },
    ],
  },
  {
    line: 11,
    content: [
      { text: '            .status(', color: '#dcdcaa' },
      { text: '"Available for Hire"', color: '#ce9178' },
      { text: ')', color: '#d4d4d4' },
    ],
  },
  {
    line: 12,
    content: [
      { text: '            .build', color: '#dcdcaa' },
      { text: '();', color: '#d4d4d4' },
    ],
  },
  { line: 13, content: [{ text: '    }', color: '#d4d4d4' }] },
  { line: 14, content: [{ text: '}', color: '#d4d4d4' }] },
];

export const CodeWindow: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [activeLine, setActiveLine] = useState(9);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLine((prev) => (prev >= 12 ? 6 : prev + 1));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = () => {
    const codeText = codeLines.map((l) => l.content.map((c) => c.text).join('')).join('\n');
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group w-full rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#0d1117]/90 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_40px_rgba(124,58,237,0.12)] overflow-hidden transition-all duration-500 hover:shadow-[0_25px_60px_rgba(0,0,0,0.6),0_0_50px_rgba(124,58,237,0.2)] hover:border-violet-500/30">
      {/* Soft reflection light gradient overlay */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-gradient-to-br from-violet-500/15 via-indigo-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Window Controls Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[rgba(255,255,255,0.03)] border-b border-[rgba(255,255,255,0.06)] select-none">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ff5f56] shadow-[0_0_8px_rgba(255,95,86,0.4)]" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-[0_0_8px_rgba(255,189,46,0.4)]" />
          <span className="w-3 h-3 rounded-full bg-[#27c93f] shadow-[0_0_8px_rgba(39,201,63,0.4)]" />
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.05)] text-xs text-[var(--color-text-secondary)] font-mono">
          <Terminal size={12} className="text-violet-400" />
          <span>TusharController.java</span>
        </div>
        <button
          onClick={handleCopy}
          className="p-1.5 rounded-lg text-[var(--color-text-tertiary)] hover:text-white hover:bg-white/10 transition-colors"
          title="Copy Code"
        >
          {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
        </button>
      </div>

      {/* Editor Body */}
      <div className="flex font-mono text-xs sm:text-sm leading-relaxed p-2 sm:p-4 overflow-x-auto">
        <div className="flex flex-col text-right pr-3 select-none text-[rgba(255,255,255,0.25)] border-r border-[rgba(255,255,255,0.06)] min-w-[2.2rem]">
          {codeLines.map((item) => (
            <span
              key={item.line}
              className={`transition-colors duration-300 ${
                item.line === activeLine ? 'text-violet-400 font-bold' : ''
              }`}
            >
              {item.line}
            </span>
          ))}
        </div>

        <div className="pl-3 sm:pl-4 flex-1">
          {codeLines.map((item) => (
            <div
              key={item.line}
              className={`rounded px-1.5 transition-colors duration-300 ${
                item.line === activeLine ? 'bg-violet-500/10 border-l-2 border-violet-500' : ''
              }`}
            >
              {item.content.map((token, idx) => (
                <span key={idx} style={{ color: token.color }}>
                  {token.text}
                </span>
              ))}
              {item.line === activeLine && (
                <span className="inline-block w-2 h-4 bg-violet-400 ml-1 animate-pulse align-middle" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Status Bar */}
      <div className="px-4 py-2.5 border-t border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.3)] flex items-center justify-between text-[11px] font-mono text-[var(--color-text-tertiary)]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-emerald-400 font-medium">Spring Boot 3.2.0</span>
        </div>
        <span className="hidden sm:inline">UTF-8 • Java 17 • REST API</span>
      </div>
    </div>
  );
};