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
  inputMode?: 'text' | 'email' | 'tel';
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
  rows,
}) => {
  const isTextarea = rows !== undefined && rows > 1;
  const ariaInvalid = error ? 'true' : undefined;
  const describedBy = error ? `${id}-error` : undefined;

  return (
    <div className="mb-5">
      <label htmlFor={id} className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
        {label}
        {required && <span className="text-[var(--color-surface-strong)] ml-1">*</span>}
      </label>
      {isTextarea ? (
        <textarea
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={rows}
          aria-invalid={ariaInvalid}
          aria-describedby={describedBy}
          autoComplete={autoComplete}
          className={`w-full rounded-md border bg-[var(--color-surface-base)] p-3 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] transition-colors focus:outline-none focus:ring-2 focus:ring-white/20 ${
            error ? 'border-red-500' : 'border-[var(--color-surface-muted)]'
          }`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-invalid={ariaInvalid}
          aria-describedby={describedBy}
          autoComplete={autoComplete}
          inputMode={inputMode}
          className={`w-full rounded-md border bg-[var(--color-surface-base)] p-3 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] transition-colors focus:outline-none focus:ring-2 focus:ring-white/20 ${
            error ? 'border-red-500' : 'border-[var(--color-surface-muted)]'
          }`}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
};
