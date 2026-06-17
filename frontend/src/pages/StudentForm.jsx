import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Save } from 'lucide-react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import ErrorState from '../components/ErrorState.jsx';
import Input from '../components/Input.jsx';
import Loader from '../components/Loader.jsx';
import Select from '../components/Select.jsx';
import { useToast } from '../components/Toast.jsx';
import { createStudent, getErrorMessage, getStudent, updateStudent } from '../services/api.js';

const emptyForm = {
  full_name: '',
  email: '',
  phone: '',
  age: '',
  gender: 'Male'
};

const StudentForm = ({ mode }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(mode === 'edit');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const isEdit = mode === 'edit';

  const loadStudent = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await getStudent(id);
      const student = response.data.data;
      setForm({
        full_name: student.full_name,
        email: student.email,
        phone: student.phone,
        age: String(student.age),
        gender: student.gender
      });
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isEdit) {
      loadStudent();
    }
  }, [id, isEdit]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');

    const payload = { ...form, age: Number(form.age) };

    try {
      const response = isEdit ? await updateStudent(id, payload) : await createStudent(payload);
      showToast(isEdit ? 'Student updated successfully' : 'Student created successfully');
      navigate(`/students/${response.data.data.id}`);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      showToast(getErrorMessage(requestError), 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Card><Loader rows={6} /></Card>;
  }

  if (error && isEdit && !form.email) {
    return <Card><ErrorState message={error} onRetry={loadStudent} /></Card>;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-ink">{isEdit ? 'Edit Student' : 'Add Student'}</h2>
        <p className="mt-1 text-sm text-secondary">{isEdit ? 'Update profile information and contact details.' : 'Create a new student profile.'}</p>
      </div>

      <Card>
        <form className="space-y-5 p-5" onSubmit={handleSubmit}>
          {error ? <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-danger">{error}</div> : null}
          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Full name" value={form.full_name} onChange={(event) => updateField('full_name', event.target.value)} required minLength={2} maxLength={120} />
            <Input label="Email" type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} required />
            <Input label="Phone" value={form.phone} onChange={(event) => updateField('phone', event.target.value)} required />
            <Input label="Age" type="number" min="5" max="100" value={form.age} onChange={(event) => updateField('age', event.target.value)} required />
            <Select label="Gender" value={form.gender} onChange={(event) => updateField('gender', event.target.value)}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </Select>
          </div>
          <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">
            <Link to={isEdit ? `/students/${id}` : '/students'}>
              <Button type="button" variant="secondary">Cancel</Button>
            </Link>
            <Button type="submit" icon={Save} loading={saving}>{isEdit ? 'Save Changes' : 'Create Student'}</Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default StudentForm;
