
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import StudentDashboard from "./pages/StudentDashboard";
import StudentProfile from "./pages/StudentProfile";

import CompanyDashboard from "./pages/CompanyDashboard";
import CompanyProfilePage from "./pages/CompanyProfile";

import Internships from "./pages/Internships";
import InternshipDetails from "./pages/InternshipDetails";
import SavedInternships from "./pages/SavedInternships";
import MyApplications from "./pages/MyApplications";

import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <Routes>
      {/* Home and Authentication */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Student Pages */}
      <Route path="/student-dashboard" element={<StudentDashboard />} />
      <Route path="/student-profile" element={<StudentProfile />} />
      <Route path="/internships" element={<Internships />} />
      <Route path="/internships/:id" element={<InternshipDetails />} />
      <Route path="/saved-internships" element={<SavedInternships />} />
      <Route path="/my-applications" element={<MyApplications />} />

      {/* Company Pages */}
      <Route path="/company-dashboard" element={<CompanyDashboard />} />
      <Route path="/company-profile" element={<CompanyProfilePage />} />

      {/* Admin Page */}
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;
