export default function SectionHeading({
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}) {
  const alignment = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  const ruleAlignment = {
    left: 'mr-auto',
    center: 'mx-auto',
    right: 'ml-auto',
  };

  return (
    <div className={`mb-12 ${alignment[align]} ${className}`}>
      <h2
        className={`text-3xl md:text-4xl font-bold mb-4 ${
          light ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      <div
        className={`w-16 h-1 bg-gold rounded mb-4 ${ruleAlignment[align]}`}
        aria-hidden="true"
      />
      {subtitle && (
        <p
          className={`text-lg max-w-2xl ${
            align === 'center' ? 'mx-auto' : ''
          } ${light ? 'text-white/80' : 'text-navy/70'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
