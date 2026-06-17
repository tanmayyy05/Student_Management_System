import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from '../layouts/AppLayout.jsx';
import Dashboard from '../pages/Dashboard.jsx';
import StudentDetails from '../pages/StudentDetails.jsx';
import StudentForm from '../pages/StudentForm.jsx';
import StudentsList from '../pages/StudentsList.jsx';

const AppRoutes = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route index element={<Dashboard />} />
      <Route path="students" element={<StudentsList />} />
      <Route path="students/new" element={<StudentForm mode="create" />} />
      <Route path="students/:id" element={<StudentDetails />} />
      <Route path="students/:id/edit" element={<StudentForm mode="edit" />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>
);

export default AppRoutes;
