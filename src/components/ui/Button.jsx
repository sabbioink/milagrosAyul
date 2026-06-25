import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const MotionButton = motion.create('button');
const MotionLink = motion.create('a');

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
    return (
      <MotionLink
        ref={ref}
        href={href}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className={`${base} ${className}`}
        {...props}
      >
        {children}
      </MotionLink>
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
