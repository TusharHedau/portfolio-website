import React from 'react';

interface ArchitectureFlowProps {
  nodes: string[];
  className?: string;
}

export const ArchitectureFlow: React.FC<ArchitectureFlowProps> = ({ nodes, className = '' }) => {
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[var(--color-text-tertiary)] font-mono ${className}`}>
      {nodes.map((node, index) => (
        <React.Fragment key={node}>
          <span className={index === 0 ? 'text-white font-medium' : ''}>{node}</span>
          {index < nodes.length - 1 && (
            <span className="text-[var(--color-surface-strong)]">↓</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
