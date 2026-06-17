import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const getStudents = (params) => api.get('/students', { params });
export const getStudent = (id) => api.get(`/students/${id}`);
export const createStudent = (payload) => api.post('/students', payload);
export const updateStudent = (id, payload) => api.put(`/students/${id}`, payload);
export const deleteStudent = (id) => api.delete(`/students/${id}`);
export const createMark = (payload) => api.post('/marks', payload);
export const updateMark = (id, payload) => api.put(`/marks/${id}`, payload);
export const deleteMark = (id) => api.delete(`/marks/${id}`);

export const getErrorMessage = (error) => {
  const data = error?.response?.data;

  if (data?.errors?.length) {
    return data.errors.map((item) => `${item.field}: ${item.message}`).join(', ');
  }

  return data?.message || error.message || 'Something went wrong';
};
