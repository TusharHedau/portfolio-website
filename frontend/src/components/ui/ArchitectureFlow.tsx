import React from 'react';

interface ArchitectureFlowProps {
  nodes: string[];
  className?: string;
}

export const ArchitectureFlow: React.FC<ArchitectureFlowProps> = ({ nodes, className = '' }) => {
  return (
    <div className={`flex flex-wrap items-center gap-x-2 gap-y-2 ${className}`}>
      {nodes.map((node, index) => (
        <React.Fragment key={node}>
          <span
            className={`px-3 py-1.5 rounded-lg text-xs font-mono ${
              index === 0
                ? 'bg-violet-500/15 text-violet-300 border border-violet-500/20 shadow-[0_0_10px_rgba(124,58,237,0.1)]'
                : index === nodes.length - 1
                ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/20'
                : 'bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border border-[rgba(255,255,255,0.06)]'
            }`}
          >
            {node}
          </span>
          {index < nodes.length - 1 && (
            <span className="text-violet-500 font-bold text-xs">→</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};