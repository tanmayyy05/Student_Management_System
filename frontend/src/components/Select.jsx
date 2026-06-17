const Select = ({ label, children, error, className = '', ...props }) => (
  <label className="block">
    <span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span>
    <select
      className={`focus-ring h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-ink shadow-sm ${className}`}
      {...props}
    >
      {children}
    </select>
    {error ? <span className="mt-1 block text-xs font-medium text-danger">{error}</span> : null}
  </label>
);

export default Select;
