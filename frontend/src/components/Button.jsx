import { Loader2 } from 'lucide-react';

const variants = {
  primary: 'bg-primary text-white hover:bg-blue-700 border-primary',
  secondary: 'bg-white text-ink hover:bg-slate-50 border-slate-200',
  danger: 'bg-danger text-white hover:bg-red-700 border-danger',
  ghost: 'bg-transparent text-secondary hover:bg-slate-100 border-transparent'
};

const Button = ({ children, icon: Icon, variant = 'primary', loading = false, className = '', ...props }) => (
  <button
    className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
    disabled={loading || props.disabled}
    {...props}
  >
    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : Icon ? <Icon className="h-4 w-4" /> : null}
    <span>{children}</span>
  </button>
);

export default Button;
