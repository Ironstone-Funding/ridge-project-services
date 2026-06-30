export default function Card({
  children,
  className = '',
  padding = 'p-6 md:p-8',
  hover = false,
}) {
  return (
    <div
      className={`bg-white rounded-lg border border-gray-200 shadow-sm ${padding} ${
        hover
          ? 'transition-all duration-200 hover:shadow-md hover:border-gold/40 hover:-translate-y-0.5'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
