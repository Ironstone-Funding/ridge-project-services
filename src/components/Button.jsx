import { Link } from 'react-router-dom';

const variants = {
  primary:
    'bg-gold hover:bg-gold-dark text-white font-semibold shadow-sm hover:shadow-md',
  secondary:
    'bg-transparent border-2 border-navy text-navy hover:bg-navy hover:text-white font-semibold',
  secondaryLight:
    'bg-transparent border-2 border-white text-white hover:bg-white hover:text-navy font-semibold',
  ghost:
    'bg-transparent text-navy hover:text-gold font-medium underline-offset-4 hover:underline',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
