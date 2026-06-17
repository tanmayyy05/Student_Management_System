const Loader = ({ rows = 5 }) => (
  <div className="space-y-3 p-4">
    {Array.from({ length: rows }).map((_, index) => (
      <div key={index} className="skeleton h-12 rounded-md" />
    ))}
  </div>
);

export default Loader;
