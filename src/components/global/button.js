import React, { forwardRef } from 'react';
import Link from 'next/link';

const VARIANTS = {
  blue: 'bg-[#1b1969] text-white shadow-md hover:shadow-[0_4px_22px_rgba(249,115,22,0.4)] border-0',
  primary:
    'bg-[#1b1969] text-white shadow-md hover:shadow-[0_4px_22px_rgba(249,115,22,0.4)] border-0',
  outline:
    'border-2 border-[#1b1969] text-[#1b1969] group-hover:border-transparent group-hover:text-white shadow-sm hover:shadow-[0_4px_22px_rgba(249,115,22,0.4)] bg-transparent',
  gradient:
    'text-white shadow-[0_4px_18px_rgba(249,115,22,0.35)] hover:shadow-[0_6px_24px_rgba(249,115,22,0.5)] border-0',
  orange:
    'text-white shadow-[0_4px_18px_rgba(249,115,22,0.35)] hover:shadow-[0_6px_24px_rgba(249,115,22,0.5)] border-0',
  solar:
    'text-white shadow-[0_4px_18px_rgba(249,115,22,0.35)] hover:shadow-[0_6px_24px_rgba(249,115,22,0.5)] border-0',
  white:
    'bg-white text-[#1b1969] border border-slate-200 hover:bg-slate-50 shadow-sm',
  light:
    'bg-white text-[#1b1969] border border-slate-200 hover:bg-slate-50 shadow-sm',
  glass:
    'backdrop-blur-md bg-white/10 text-white border border-white/20 hover:bg-white/20 shadow-sm',
  ghost: 'bg-transparent hover:bg-slate-100 text-[#1b1969] border-0',
  danger: 'bg-red-600 hover:bg-red-700 text-white shadow-md border-0',
};

const SIZES = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3.5 text-xs sm:text-sm',
  lg: 'px-8 py-4 text-sm sm:text-base',
  icon: 'p-2.5',
};

function IconRoll({ icon, isRight }) {
  if (!icon) return null;
  return (
    <div className="relative flex items-center justify-center w-4 h-4 overflow-hidden shrink-0 z-10">
      <span
        className={`absolute flex items-center justify-center transition-all duration-500 ${
          isRight
            ? 'group-hover:translate-x-[150%] group-hover:opacity-0'
            : 'group-hover:translate-x-[150%] group-hover:opacity-0'
        }`}
      >
        {icon}
      </span>
      <span
        className={`absolute flex items-center justify-center transition-all duration-500 ${
          isRight
            ? '-translate-x-[150%] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
            : '-translate-x-[150%] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
        }`}
      >
        {icon}
      </span>
    </div>
  );
}

const Button = forwardRef(function Button(
  {
    variant = 'blue',
    varient,
    size = 'md',
    href,
    target,
    rel,
    icon,
    leftIcon,
    rightIcon,
    iconPosition = 'left',
    fullWidth = false,
    disabled = false,
    loading = false,
    className = '',
    children,
    ...rest
  },
  ref
) {
  const vKey = varient || variant || 'blue';
  const vClass = VARIANTS[vKey] || VARIANTS.blue;
  const sClass = SIZES[size] || SIZES.md;
  const isGradient = [
    'blue',
    'primary',
    'outline',
    'gradient',
    'orange',
    'solar',
  ].includes(vKey);

  const lIcon = leftIcon || (icon && iconPosition === 'left' ? icon : null);
  const rIcon = rightIcon || (icon && iconPosition === 'right' ? icon : null);

  const base = `cursor-pointer group relative overflow-hidden inline-flex items-center justify-center font-bold rounded-xl transition-all duration-500 active:scale-95 select-none ${
    fullWidth ? 'w-full' : ''
  } ${sClass} ${vClass} ${
    disabled || loading
      ? 'opacity-60 cursor-not-allowed pointer-events-none'
      : ''
  } ${className}`;

  const content = (
    <>
      {/* Sliding gradient fill: fills right-to-left on hover, un-fills vice versa */}
      {isGradient && (
        <span
          className={`absolute -inset-[2px] bg-gradient-to-r from-orange-500 via-amber-500 to-[#ffbe18] pointer-events-none rounded-[inherit] transition-transform duration-500 ease-out will-change-transform ${
            ['gradient', 'orange', 'solar'].includes(vKey)
              ? 'translate-x-0'
              : 'translate-x-full group-hover:translate-x-0'
          }`}
        />
      )}

      <div className="relative flex items-center justify-center gap-2 z-10 transition-colors duration-300">
        {loading ? (
          <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin shrink-0" />
        ) : (
          <IconRoll icon={lIcon} />
        )}

        {children && (
          <div className="relative flex flex-col items-center justify-center overflow-hidden h-[1.3em] leading-none">
            <span className="transition-transform duration-500 group-hover:-translate-y-[150%]">
              {children}
            </span>
            <span className="absolute top-full transition-transform duration-500 group-hover:-translate-y-full whitespace-nowrap">
              {children}
            </span>
          </div>
        )}

        {!loading && <IconRoll icon={rIcon} isRight />}
      </div>
    </>
  );

  if (href) {
    const cleanHref = typeof href === "string" ? href.trim() : href;
    const isExternal = (typeof cleanHref === "string" && cleanHref.startsWith("http")) || target === "_blank";
    return (
      <Link
        ref={ref}
        href={cleanHref}
        target={target}
        rel={isExternal ? rel || "noopener noreferrer" : rel}
        className={base}
        {...rest}
      >
        {content}
      </Link>
    );
  }

  return (
    <button ref={ref} disabled={disabled || loading} className={base} {...rest}>
      {content}
    </button>
  );
});

export default Button;
