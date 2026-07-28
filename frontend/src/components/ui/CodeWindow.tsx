import React from 'react';

export const CodeWindow: React.FC = () => {
  return (
    <div className="w-full rounded-lg border border-[var(--color-surface-muted)] bg-[var(--color-surface-base)] shadow-lg overflow-hidden text-left font-mono text-sm leading-relaxed">
      {/* Tab bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[var(--color-surface-muted)] border-b border-[var(--color-surface-raised)] select-none">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#ef4444] opacity-80" />
          <span className="w-3 h-3 rounded-full bg-[#eab308] opacity-80" />
          <span className="w-3 h-3 rounded-full bg-[#22c55e] opacity-80" />
        </div>
        <span className="text-xs text-[var(--color-text-secondary)] font-medium">TusharController.java</span>
        <div className="w-12" /> {/* Spacer */}
      </div>

      {/* Code Area */}
      <div className="p-5 overflow-x-auto text-[var(--color-text-primary)]">
        <pre>
          <code>
{`@RestController
@RequestMapping("/api/developer")
public class TusharController {

    @GetMapping
    public Developer profile() {
        return Developer.builder()
            .name("Tushar Hedau")
            .role("Java Backend Developer")
            .stack("Spring Boot")
            .build();
    }
}`}
          </code>
        </pre>
      </div>

      {/* Backend flow */}
      <div className="px-5 pb-5 pt-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-[var(--color-text-tertiary)] font-mono">
          <span>Client</span>
          <span className="text-[var(--color-surface-strong)]">↓</span>
          <span>REST API</span>
          <span className="text-[var(--color-surface-strong)]">↓</span>
          <span>Spring Boot</span>
          <span className="text-[var(--color-surface-strong)]">↓</span>
          <span>MySQL</span>
        </div>
      </div>
    </div>
  );
};
