import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'ghost';

interface BaseProps {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

interface ButtonAsButton extends BaseProps {
  href?: undefined;
  to?: undefined;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  disabled?: boolean;
}

interface ButtonAsLink extends BaseProps {
  to: string;
  href?: undefined;
}

interface ButtonAsExternal extends BaseProps {
  href: string;
  to?: undefined;
  target?: string;
  rel?: string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsExternal;

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-[#8B5CF6] text-[#F5F5F5] hover:bg-[#A855F7] shadow-[0_0_24px_-6px_rgba(139,92,246,0.7)] border border-[#A855F7]/50',
  secondary:
    'bg-[#121016] text-[#F5F5F5] hover:border-[#8B5CF6]/60 hover:bg-[#191620] border border-[#27232F]',
  ghost:
    'bg-transparent text-[#C4B5FD] hover:text-[#F5F5F5] hover:bg-[#121016] border border-transparent',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

export function Button(props: ButtonProps) {
  const { variant = 'primary', className = '', children } = props;
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    );
  }

  if (props.href !== undefined) {
    return (
      <a
        href={props.href}
        target={props.target ?? '_blank'}
        rel={props.rel ?? 'noopener noreferrer'}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={props.disabled}
      className={classes}
    >
      {children}
    </button>
  );
}
