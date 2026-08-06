import React from 'react';

interface FormFieldProps {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
  autoComplete?: string;
  inputMode?: string;
  rows?: number;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  id,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  required = false,
  autoComplete,
  inputMode,
  rows = 4,
}) => {
  return (
    <div className="mb-5">
      <label htmlFor={id} className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
        {label} {required && <span className="text-violet-400">*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          rows={rows}
          className={`w-full rounded-xl bg-[var(--color-surface-muted)] border text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none transition-all duration-300 p-3 text-sm ${
            error
              ? 'border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500/30'
              : 'border-[rgba(255,255,255,0.06)] focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20'
          }`}
        />
      ) : (
        <input
          type={type}
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          inputMode={inputMode as 'text' | 'email' | 'tel' | 'url' | 'search' | 'none' | undefined}
          className={`w-full rounded-xl bg-[var(--color-surface-muted)] border text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none transition-all duration-300 p-3 text-sm ${
            error
              ? 'border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500/30'
              : 'border-[rgba(255,255,255,0.06)] focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20'
          }`}
        />
      )}
      {error && (
        <p className="mt-1.5 text-xs text-red-400">{error}</p>
      )}
    </div>
  );
};