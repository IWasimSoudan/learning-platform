import type { ButtonHTMLAttributes } from 'react';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  bg?: string;
  text?: string;
  hover?: string;
};

export default function Button({
  bg = 'bg-primary',
  text = 'text-primary-fg',
  hover = 'hover:bg-primary-hover',
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-lg font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50 ${bg} ${text} ${hover} ${className}`}
      {...props}
    />
  );
}
