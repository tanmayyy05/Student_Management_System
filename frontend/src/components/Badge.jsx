const styles = {
  success: 'bg-green-50 text-success border-green-200',
  neutral: 'bg-slate-50 text-secondary border-slate-200',
  danger: 'bg-red-50 text-danger border-red-200',
  primary: 'bg-blue-50 text-primary border-blue-200'
};

const Badge = ({ children, tone = 'neutral' }) => (
  <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${styles[tone]}`}>
    {children}
  </span>
);

export default Badge;
