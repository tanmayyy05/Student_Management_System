import { Inbox } from 'lucide-react';

const EmptyState = ({ title, description, action }) => (
  <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
    <div className="mb-4 rounded-md bg-slate-100 p-3 text-secondary">
      <Inbox className="h-6 w-6" />
    </div>
    <h3 className="text-base font-semibold text-ink">{title}</h3>
    <p className="mt-1 max-w-md text-sm text-secondary">{description}</p>
    {action ? <div className="mt-5">{action}</div> : null}
  </div>
);

export default EmptyState;
