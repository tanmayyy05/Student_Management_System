const Card = ({ children, className = '' }) => (
  <section className={`rounded-md border border-slate-200 bg-white shadow-sm ${className}`}>
    {children}
  </section>
);

export default Card;
