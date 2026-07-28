import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'link';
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
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-md transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-50 disabled:pointer-events-none min-h-[44px] px-6 py-2.5';
  
  const variants = {
    primary: 'bg-[var(--color-surface-muted)] text-[var(--color-text-primary)] border border-[var(--color-surface-raised)] hover:bg-[var(--color-surface-raised)] active:scale-[0.98]',
    secondary: 'bg-transparent text-[var(--color-text-primary)] border border-[var(--color-surface-muted)] hover:bg-[var(--color-surface-muted)] active:scale-[0.98]',
    link: 'bg-transparent text-[var(--color-text-primary)] hover:underline min-h-0 p-0 hover:text-white'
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
