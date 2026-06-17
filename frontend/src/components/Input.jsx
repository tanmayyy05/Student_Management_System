const Input = ({ label, error, className = '', ...props }) => (
  <label className="block">
    <span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span>
    <input
      className={`focus-ring h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-ink shadow-sm placeholder:text-slate-400 ${className}`}
      {...props}
    />
    {error ? <span className="mt-1 block text-xs font-medium text-danger">{error}</span> : null}
  </label>
);

export default Input;
