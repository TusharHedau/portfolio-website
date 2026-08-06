import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'link';
  loading?: boolean;
  as?: 'button' | 'a';
  href?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  loading = false,
  as = 'button',
  href,
  className = '',
  disabled,
  target,
  rel,
  download,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 disabled:opacity-50 disabled:pointer-events-none min-h-[44px] rounded-xl px-6 py-3 text-sm tracking-wide';

  const variants = {
    primary: 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white border-0 hover:shadow-[0_0_30px_rgba(124,58,237,0.35)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300',
    secondary: 'bg-transparent text-[var(--color-text-secondary)] border border-[var(--color-surface-raised)] hover:border-violet-500/50 hover:bg-violet-500/5 hover:text-white transition-all duration-300',
    ghost: 'bg-transparent text-[var(--color-text-tertiary)] hover:text-white hover:bg-white/5 border-0 transition-all duration-300',
    link: 'text-violet-400 hover:text-violet-300 underline-offset-4 hover:underline min-h-0 p-0',
  };

  const styles = `${baseStyles} ${variants[variant]} ${className}`;

  if (as === 'a') {
    return (
      <a href={href} className={styles} target={target} rel={rel} download={download}>
        {children}
      </a>
    );
  }

  return (
    <button className={styles} disabled={disabled || loading} {...props}>
      {loading ? (
        <span className="inline-flex items-center gap-2">
          <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Loading...
        </span>
      ) : (
        children
      )}
    </button>
  );
};