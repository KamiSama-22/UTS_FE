import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate} from 'react-router-dom';
import { Login } from './Pages/Login';
import { DashboardEvent } from './Pages/DashboardEvent';
import { DashboardSpeaker } from './Pages/DashboardSpeaker';
import { DashboardCategory } from './Pages/DashboardCategory'; 
import { FormEvent } from './components/FromEvent'; 
import { FormPembicara } from './components/FormPembicara'; 
import { FormEditEventWrapper } from './components/FormEditEventWrapper';
import { Biodata } from './Pages/Biodata';
import { ProtectedRoute } from './components/ProtectedRoute';
import DashboardLayout from './layout/DashboardLayout';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Biodata />} />
            
            {/* MANAJEMEN EVENT */}
            <Route path="/dashboard/event" element={<FormListWrapper />} />
            <Route path="/dashboard/event/create" element={<FormEvent />} />
            <Route path="/dashboard/event/edit/:id" element={<FormEditEventWrapper />} />

            {/* MANAJEMEN PEMBICARA */}
            <Route path="/dashboard/speaker" element={<DashboardSpeaker />} />
            <Route path="/dashboard/speaker/create" element={<FormPembicara />} />

            {/* MANAJEMEN KATEGORI */}
            <Route path="/dashboard/category" element={<DashboardCategory />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
};

const FormListWrapper: React.FC = () => {
  const navigate = useNavigate();
  return <DashboardEvent onEditAction={(id) => navigate(`/dashboard/event/edit/${id}`)} />;
};

export default App;