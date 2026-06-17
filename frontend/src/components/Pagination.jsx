import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from './Button.jsx';

const Pagination = ({ pagination, onPageChange }) => {
  if (!pagination) {
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 sm:flex-row">
      <p className="text-sm text-slate-600">
        Page {pagination.currentPage} of {pagination.totalPages} · {pagination.totalRecords} records
      </p>
      <div className="flex gap-2">
        <Button
          variant="secondary"
          icon={ChevronLeft}
          disabled={!pagination.hasPrevious}
          onClick={() => onPageChange(pagination.currentPage - 1)}
        >
          Previous
        </Button>
        <Button
          variant="secondary"
          icon={ChevronRight}
          disabled={!pagination.hasNext}
          onClick={() => onPageChange(pagination.currentPage + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export default Pagination;
