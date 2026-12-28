
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import AppointmentForm from "./pages/AppointmentForm";
import AppointmentList from "./pages/AppointmentList";
import Reports from "./pages/Reports";

import VisitForm from "./pages/VisitForm";
import DiagnosisForm from "./pages/DiagnosisForm";
import PrescriptionForm from "./pages/PrescriptionForm";
import LabReportUpload from "./pages/LabReportUpload";
import MedicalHistory from "./pages/MedicalHistory";

import Login from "./pages/Login";
import UserList from "./pages/UserList";

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    Outlet
} from "react-router-dom";

function ProtectedLayout() {
    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return (
        <>
            <Navbar />
            <Outlet />
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route element={<ProtectedLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />

                    <Route
                        path="/appointments"
                        element={
                            <>
                                <AppointmentForm />
                                <AppointmentList />
                            </>
                        }
                    />

                    <Route path="/reports" element={<Reports />} />
                    <Route path="/visits" element={<VisitForm />} />
                    <Route path="/diagnoses" element={<DiagnosisForm />} />
                    <Route path="/prescriptions" element={<PrescriptionForm />} />
                    <Route path="/labreports" element={<LabReportUpload />} />
                    <Route path="/medical-history" element={<MedicalHistory />} />

                    <Route path="/users" element={<UserList />} />
                </Route>

                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
