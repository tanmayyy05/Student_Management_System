import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Plus, TrendingUp, Users } from 'lucide-react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import Loader from '../components/Loader.jsx';
import Table from '../components/Table.jsx';
import { getStudents, getErrorMessage } from '../services/api.js';
import { formatPercentage } from '../utils/formatters.js';

const Dashboard = () => {
  const [state, setState] = useState({ loading: true, error: '', students: [] });

  const loadDashboard = async () => {
    setState((current) => ({ ...current, loading: true, error: '' }));

    try {
      const response = await getStudents({ page: 1, limit: 5, sortBy: 'created_at', sortOrder: 'desc' });
      setState({ loading: false, error: '', students: response.data.data });
    } catch (error) {
      setState({ loading: false, error: getErrorMessage(error), students: [] });
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const totals = state.students.reduce(
    (acc, student) => {
      acc.subjects += Number(student.academic_summary?.subject_count || 0);
      acc.percentageTotal += Number(student.academic_summary?.percentage || 0);
      acc.withPercentage += student.academic_summary?.percentage ? 1 : 0;
      return acc;
    },
    { subjects: 0, percentageTotal: 0, withPercentage: 0 }
  );

  const stats = [
    { label: 'Recent Students', value: state.students.length, icon: Users, tone: 'text-primary' },
    { label: 'Recorded Subjects', value: totals.subjects, icon: BookOpen, tone: 'text-success' },
    {
      label: 'Average Score',
      value: totals.withPercentage ? `${(totals.percentageTotal / totals.withPercentage).toFixed(1)}%` : 'No marks',
      icon: TrendingUp,
      tone: 'text-amber-600'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-ink">Dashboard</h2>
          <p className="mt-1 text-sm text-secondary">Monitor recent student records and academic progress.</p>
        </div>
        <Link to="/students/new">
          <Button icon={Plus}>Add Student</Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((item) => (
          <Card key={item.label} className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-secondary">{item.label}</p>
                <p className="mt-2 text-2xl font-bold text-ink">{item.value}</p>
              </div>
              <item.icon className={`h-7 w-7 ${item.tone}`} />
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h3 className="text-base font-semibold text-ink">Latest Students</h3>
          <Link to="/students" className="text-sm font-semibold text-primary">View all</Link>
        </div>
        {state.loading ? <Loader rows={5} /> : null}
        {!state.loading && state.error ? <ErrorState message={state.error} onRetry={loadDashboard} /> : null}
        {!state.loading && !state.error && state.students.length === 0 ? (
          <EmptyState title="No students yet" description="Create the first student record to begin tracking marks." />
        ) : null}
        {!state.loading && !state.error && state.students.length > 0 ? (
          <Table
            columns={[
              { key: 'full_name', header: 'Name' },
              { key: 'email', header: 'Email' },
              { key: 'subject_count', header: 'Subjects', render: (row) => row.academic_summary.subject_count },
              { key: 'percentage', header: 'Score', render: (row) => formatPercentage(row.academic_summary.percentage) }
            ]}
            rows={state.students}
            getRowKey={(row) => row.id}
          />
        ) : null}
      </Card>
    </div>
  );
};

export default Dashboard;
