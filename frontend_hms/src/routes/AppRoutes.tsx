import { BrowserRouter, Routes, Route } from "react-router-dom";
import Random from '../components/Random';
import AdminDashboard from '../layouts/AdminDashboard';
import Login from "../pages/LoginPage";
import Register from "../pages/RegisterPage";
import PublicRoutes from "./PublicRoutes";
import ProtectedRoutes from "./ProtectedRoutes";
import PatientDashboard from "../layouts/PatientDashboard";
import ProfileContent from "../components/Patient/Profile/ProfileContent";
import PatientProfilePage from "../pages/Patient/PatientProfilePage";
import DoctorProfilePage from "../pages/Doctor/DoctorProfilePage";
import DoctorDashboard from "../layouts/DoctorDashboard";


const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<PublicRoutes><Login /></PublicRoutes>} ></Route>
        <Route path="/register" element={<PublicRoutes><Register /></PublicRoutes>} ></Route>
        <Route path="/" element={<ProtectedRoutes><AdminDashboard /></ProtectedRoutes>} >
          <Route path="/dashboard" element={<Random />} />
          <Route path="/pharmacy" element={<Random />} />
          <Route path="/patients" element={<Random />} />
          <Route path="/doctor" element={<Random />} />
          <Route path="/appointment" element={<Random />} />
        </Route>
        <Route path="/patient" element={<ProtectedRoutes><PatientDashboard /></ProtectedRoutes>} >
          <Route path="dashboard" element={<ProfileContent />} />
          <Route path="profile" element={<PatientProfilePage />} />
          <Route path="appointment" element={<ProfileContent />} />
        </Route>
        <Route path="/doctor" element={<ProtectedRoutes><DoctorDashboard /></ProtectedRoutes>} >
          <Route path="dashboard" element={<ProfileContent />} />
          <Route path="profile" element={<DoctorProfilePage />} />
          <Route path="appointment" element={<ProfileContent />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;