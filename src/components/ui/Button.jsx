import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const MotionButton = motion.create('button');
const InternalLink = motion.create(Link);
const ExternalLink = motion.create('a');

const variants = {
  primary:
    'inline-flex items-center justify-center gap-2 px-8 py-3 bg-accent text-bg font-medium text-sm tracking-wider rounded-full transition-shadow duration-500 hover:shadow-[0_0_30px_-5px_rgba(201,169,110,0.4)] active:scale-[0.97]',
  secondary:
    'inline-flex items-center justify-center gap-2 px-8 py-3 border border-accent/40 text-accent font-medium text-sm tracking-wider rounded-full transition-all duration-500 hover:bg-accent/10 hover:border-accent/70 active:scale-[0.97]',
  ghost:
    'inline-flex items-center justify-center gap-2 text-dim hover:text-accent text-sm tracking-wide transition-colors duration-300',
};

const Button = forwardRef(function Button(
  { children, variant = 'primary', href, onClick, className = '', ...props },
  ref
) {
  const base = variants[variant] || variants.primary;

  if (href) {
    const isExternal = href.startsWith('http');
    if (isExternal) {
      return (
        <ExternalLink
          ref={ref}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className={`${base} ${className}`}
          {...props}
        >
          {children}
        </ExternalLink>
      );
    }
    return (
      <InternalLink
        ref={ref}
        to={href}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className={`${base} ${className}`}
        {...props}
      >
        {children}
      </InternalLink>
    );
  }

  return (
    <MotionButton
      ref={ref}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${className}`}
      {...props}
    >
      {children}
    </MotionButton>
  );
});

export default Button;
