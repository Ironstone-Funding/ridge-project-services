const variants = {
  gold: 'bg-gold/10 text-gold-dark border border-gold/30 font-semibold',
  navy: 'bg-navy text-white font-semibold',
  outline: 'bg-transparent border-2 border-navy text-navy font-semibold',
  light: 'bg-white/10 text-white border border-white/30 font-semibold',
};

const sizes = {
  sm: 'px-2.5 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
  lg: 'px-4 py-1.5 text-base',
};

export default function Badge({
  children,
  variant = 'gold',
  size = 'md',
  className = '',
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full whitespace-nowrap ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  );
}
