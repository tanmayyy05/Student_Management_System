import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import Badge from '../components/Badge.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import Input from '../components/Input.jsx';
import Loader from '../components/Loader.jsx';
import Modal from '../components/Modal.jsx';
import Pagination from '../components/Pagination.jsx';
import Select from '../components/Select.jsx';
import Table from '../components/Table.jsx';
import { useToast } from '../components/Toast.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import { deleteStudent, getErrorMessage, getStudents } from '../services/api.js';
import { formatDate, formatPercentage } from '../utils/formatters.js';

const StudentsList = () => {
  const { showToast } = useToast();
  const [students, setStudents] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('desc');
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const debouncedSearch = useDebounce(search);

  const params = useMemo(() => ({
    page,
    limit: 10,
    search: debouncedSearch,
    sortBy,
    sortOrder
  }), [debouncedSearch, page, sortBy, sortOrder]);

  const loadStudents = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await getStudents(params);
      setStudents(response.data.data);
      setPagination(response.data.pagination);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, [params]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, sortBy, sortOrder]);

  const handleDelete = async () => {
    if (!studentToDelete) {
      return;
    }

    setDeleting(true);
    try {
      await deleteStudent(studentToDelete.id);
      showToast('Student deleted successfully');
      setStudentToDelete(null);
      loadStudents();
    } catch (requestError) {
      showToast(getErrorMessage(requestError), 'error');
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: 'student',
      header: 'Student',
      render: (student) => (
        <div>
          <p className="font-semibold text-ink">{student.full_name}</p>
          <p className="text-xs text-secondary">{student.email}</p>
        </div>
      )
    },
    { key: 'phone', header: 'Phone' },
    { key: 'age', header: 'Age' },
    { key: 'gender', header: 'Gender', render: (student) => <Badge tone="neutral">{student.gender}</Badge> },
    { key: 'percentage', header: 'Score', render: (student) => formatPercentage(student.academic_summary.percentage) },
    { key: 'created_at', header: 'Created', render: (student) => formatDate(student.created_at) },
    {
      key: 'actions',
      header: 'Actions',
      render: (student) => (
        <div className="flex gap-2">
          <Link className="rounded-md border border-slate-200 p-2 text-secondary hover:bg-slate-50" to={`/students/${student.id}`} title="View student">
            <Eye className="h-4 w-4" />
          </Link>
          <Link className="rounded-md border border-slate-200 p-2 text-secondary hover:bg-slate-50" to={`/students/${student.id}/edit`} title="Edit student">
            <Pencil className="h-4 w-4" />
          </Link>
          <button className="rounded-md border border-red-200 p-2 text-danger hover:bg-red-50" onClick={() => setStudentToDelete(student)} title="Delete student">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-ink">Students</h2>
          <p className="mt-1 text-sm text-secondary">Search, sort, paginate, and maintain student records.</p>
        </div>
        <Link to="/students/new">
          <Button icon={Plus}>Add Student</Button>
        </Link>
      </div>

      <Card>
        <div className="grid gap-3 border-b border-slate-200 p-4 lg:grid-cols-[1fr_180px_150px]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-9 h-4 w-4 text-secondary" />
            <Input label="Search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name, email, or phone" className="pl-9" />
          </div>
          <Select label="Sort by" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option value="created_at">Created date</option>
            <option value="full_name">Name</option>
            <option value="email">Email</option>
            <option value="age">Age</option>
          </Select>
          <Select label="Order" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </Select>
        </div>

        {loading ? <Loader rows={8} /> : null}
        {!loading && error ? <ErrorState message={error} onRetry={loadStudents} /> : null}
        {!loading && !error && students.length === 0 ? (
          <EmptyState
            title="No students found"
            description="Adjust your search or create a new student record."
            action={<Link to="/students/new"><Button icon={Plus}>Add Student</Button></Link>}
          />
        ) : null}
        {!loading && !error && students.length > 0 ? (
          <>
            <Table columns={columns} rows={students} getRowKey={(student) => student.id} />
            <Pagination pagination={pagination} onPageChange={setPage} />
          </>
        ) : null}
      </Card>

      <Modal
        open={Boolean(studentToDelete)}
        title="Delete student"
        confirmLabel="Delete"
        danger
        loading={deleting}
        onConfirm={handleDelete}
        onClose={() => setStudentToDelete(null)}
      >
        Deleting {studentToDelete?.full_name} will also remove all related marks because the database uses cascade delete.
      </Modal>
    </div>
  );
};

export default StudentsList;
