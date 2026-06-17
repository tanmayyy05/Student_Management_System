import { AlertTriangle } from 'lucide-react';
import Button from './Button.jsx';

const ErrorState = ({ message, onRetry }) => (
  <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
    <div className="mb-4 rounded-md bg-red-50 p-3 text-danger">
      <AlertTriangle className="h-6 w-6" />
    </div>
    <h3 className="text-base font-semibold text-ink">Unable to load data</h3>
    <p className="mt-1 max-w-md text-sm text-secondary">{message}</p>
    {onRetry ? <Button className="mt-5" variant="secondary" onClick={onRetry}>Retry</Button> : null}
  </div>
);

export default ErrorState;
