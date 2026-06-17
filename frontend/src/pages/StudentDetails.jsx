import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Pencil, Plus, Trash2, TrendingUp, UserRound } from 'lucide-react';
import Badge from '../components/Badge.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import ErrorState from '../components/ErrorState.jsx';
import Input from '../components/Input.jsx';
import Loader from '../components/Loader.jsx';
import Modal from '../components/Modal.jsx';
import Table from '../components/Table.jsx';
import { useToast } from '../components/Toast.jsx';
import { createMark, deleteMark, getErrorMessage, getStudent, updateMark } from '../services/api.js';
import { formatDate, formatPercentage } from '../utils/formatters.js';

const blankMark = {
  subject_name: '',
  marks_obtained: '',
  total_marks: '100'
};

const StudentDetails = () => {
  const { id } = useParams();
  const { showToast } = useToast();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [markForm, setMarkForm] = useState(blankMark);
  const [editingMark, setEditingMark] = useState(null);
  const [markToDelete, setMarkToDelete] = useState(null);
  const [savingMark, setSavingMark] = useState(false);
  const [deletingMark, setDeletingMark] = useState(false);

  const loadStudent = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await getStudent(id);
      setStudent(response.data.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudent();
  }, [id]);

  const openCreateMark = () => {
    setEditingMark({ mode: 'create' });
    setMarkForm(blankMark);
  };

  const openEditMark = (mark) => {
    setEditingMark(mark);
    setMarkForm({
      subject_name: mark.subject_name,
      marks_obtained: String(mark.marks_obtained),
      total_marks: String(mark.total_marks)
    });
  };

  const saveMark = async () => {
    setSavingMark(true);
    const payload = {
      student_id: Number(id),
      subject_name: markForm.subject_name,
      marks_obtained: Number(markForm.marks_obtained),
      total_marks: Number(markForm.total_marks)
    };

    try {
      if (editingMark?.mode === 'create') {
        await createMark(payload);
        showToast('Marks added successfully');
      } else {
        await updateMark(editingMark.id, {
          subject_name: payload.subject_name,
          marks_obtained: payload.marks_obtained,
          total_marks: payload.total_marks
        });
        showToast('Marks updated successfully');
      }
      setEditingMark(null);
      loadStudent();
    } catch (requestError) {
      showToast(getErrorMessage(requestError), 'error');
    } finally {
      setSavingMark(false);
    }
  };

  const removeMark = async () => {
    if (!markToDelete) {
      return;
    }

    setDeletingMark(true);
    try {
      await deleteMark(markToDelete.id);
      showToast('Marks deleted successfully');
      setMarkToDelete(null);
      loadStudent();
    } catch (requestError) {
      showToast(getErrorMessage(requestError), 'error');
    } finally {
      setDeletingMark(false);
    }
  };

  if (loading) {
    return <Card><Loader rows={8} /></Card>;
  }

  if (error) {
    return <Card><ErrorState message={error} onRetry={loadStudent} /></Card>;
  }

  const summary = student.academic_summary;
  const stats = [
    { label: 'Subjects', value: summary.subject_count, icon: BookOpen, tone: 'text-primary' },
    { label: 'Marks', value: `${summary.marks_obtained}/${summary.total_marks}`, icon: TrendingUp, tone: 'text-success' },
    { label: 'Percentage', value: formatPercentage(summary.percentage), icon: UserRound, tone: 'text-amber-600' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link to="/students" className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-ink">
            <ArrowLeft className="h-4 w-4" />
            Students
          </Link>
          <h2 className="text-2xl font-bold text-ink">{student.full_name}</h2>
          <p className="mt-1 text-sm text-secondary">{student.email}</p>
        </div>
        <Link to={`/students/${student.id}/edit`}>
          <Button icon={Pencil}>Edit Student</Button>
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-ink">Student Information</h3>
            <Badge tone="primary">{student.gender}</Badge>
          </div>
          <dl className="mt-5 space-y-4 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-secondary">Phone</dt>
              <dd className="font-semibold text-ink">{student.phone}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-secondary">Age</dt>
              <dd className="font-semibold text-ink">{student.age}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-secondary">Created</dt>
              <dd className="font-semibold text-ink">{formatDate(student.created_at)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-secondary">Updated</dt>
              <dd className="font-semibold text-ink">{formatDate(student.updated_at)}</dd>
            </div>
          </dl>
        </Card>

        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((item) => (
            <Card key={item.label} className="p-5">
              <item.icon className={`h-6 w-6 ${item.tone}`} />
              <p className="mt-4 text-sm font-medium text-secondary">{item.label}</p>
              <p className="mt-1 text-2xl font-bold text-ink">{item.value}</p>
            </Card>
          ))}
        </div>
      </div>

      <Card>
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-semibold text-ink">Marks</h3>
            <p className="text-sm text-secondary">Track subject-wise performance.</p>
          </div>
          <Button icon={Plus} onClick={openCreateMark}>Add Marks</Button>
        </div>
        {student.marks.length === 0 ? (
          <div className="px-5 py-10 text-center text-sm text-secondary">No marks have been recorded for this student.</div>
        ) : (
          <Table
            columns={[
              { key: 'subject_name', header: 'Subject' },
              { key: 'marks_obtained', header: 'Obtained' },
              { key: 'total_marks', header: 'Total' },
              { key: 'percentage', header: 'Percentage', render: (mark) => formatPercentage((mark.marks_obtained / mark.total_marks) * 100) },
              { key: 'created_at', header: 'Added', render: (mark) => formatDate(mark.created_at) },
              {
                key: 'actions',
                header: 'Actions',
                render: (mark) => (
                  <div className="flex gap-2">
                    <button className="rounded-md border border-slate-200 p-2 text-secondary hover:bg-slate-50" onClick={() => openEditMark(mark)} title="Edit marks">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button className="rounded-md border border-red-200 p-2 text-danger hover:bg-red-50" onClick={() => setMarkToDelete(mark)} title="Delete marks">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )
              }
            ]}
            rows={student.marks}
            getRowKey={(mark) => mark.id}
          />
        )}
      </Card>

      <Modal
        open={Boolean(editingMark)}
        title={editingMark?.mode === 'create' ? 'Add marks' : 'Edit marks'}
        confirmLabel={editingMark?.mode === 'create' ? 'Add' : 'Save'}
        loading={savingMark}
        onConfirm={saveMark}
        onClose={() => setEditingMark(null)}
      >
        <div className="space-y-4">
          <Input label="Subject" value={markForm.subject_name} onChange={(event) => setMarkForm((current) => ({ ...current, subject_name: event.target.value }))} />
          <div className="grid gap-3 sm:grid-cols-2">
            <Input label="Marks obtained" type="number" min="0" value={markForm.marks_obtained} onChange={(event) => setMarkForm((current) => ({ ...current, marks_obtained: event.target.value }))} />
            <Input label="Total marks" type="number" min="1" value={markForm.total_marks} onChange={(event) => setMarkForm((current) => ({ ...current, total_marks: event.target.value }))} />
          </div>
        </div>
      </Modal>

      <Modal
        open={Boolean(markToDelete)}
        title="Delete marks"
        confirmLabel="Delete"
        danger
        loading={deletingMark}
        onConfirm={removeMark}
        onClose={() => setMarkToDelete(null)}
      >
        Delete the {markToDelete?.subject_name} mark record for {student.full_name}.
      </Modal>
    </div>
  );
};

export default StudentDetails;
