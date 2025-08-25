import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { Navbar } from "./Components/Navbar";
import { MobileMenu } from "./Components/MobileView";
import { ProtectedRoute } from "./Components/ProtectedRoute";

// Public Pages
import { Chat } from "./Pages/private-page/Chat";
import { Login } from "./Pages/public-pages/Login";
import { Reg } from "./Pages/public-pages/Register";
import { Home } from "./Pages/public-pages/Home";
import { Blog } from "./Pages/public-pages/Blog";
import { AboutUs } from "./Pages/public-pages/aboutus";

// User Pages
import { Doctors } from "./Pages/Admin-pages/doctors";
import { BookAppointment } from "./Pages/user_pages/book-appointment";
import { MoodTracker } from "./Pages/user_pages/MoodTracker";
import { Journals } from "./Pages/user_pages/journals";
import { MyAppointments } from "./Pages/user_pages/MyAppointments";

// Admin Pages
import { AdminAppointments } from "./Pages/Admin-pages/AdminAppointments";
import { AdminSettings } from "./Pages/Admin-pages/AdminSettings";
import { AdminBlogs } from "./Pages/Admin-pages/AdminBlogs";

// Dashboards
import { HcpDashboard } from "./Pages/HCP-pages/hcp-dashboard";
import { UserDashboard } from "./Pages/user_pages/user-dashboard";
import { AdminDashboard } from "./Pages/Admin-pages/admin-dashboard";

// HCP Subpages
import { HcpPatients } from "./Pages/HCP-pages/HcpPatients";
import { HcpAppointments } from "./Pages/HCP-pages/HcpAppointments";
import { HcpReports } from "./Pages/HCP-pages/HcpReports";
import { HcpSettings } from "./Pages/HCP-pages/HcpSettings";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Router>
      <Navbar setMenuOpen={setMenuOpen} />
      <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main>
        <Routes>
          {/* 🌐 Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Reg />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/chat" element={<Chat />} />

          {/* 👤 User Dashboard */}
          <Route
            path="/user-dashboard"
            element={
              <ProtectedRoute allowedRoles={["PATIENT"]}>
                <UserDashboard />
              </ProtectedRoute>
            }
          />

          {/* 🧑‍⚕️ HCP Dashboard (with nested routes) */}
          <Route
            path="/hcp-dashboard/*"
            element={
              <ProtectedRoute allowedRoles={["DOCTOR"]}>
                <HcpDashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<div>📊 Dashboard Overview</div>} />
            <Route path="patients" element={<HcpPatients />} />
            <Route path="appointments" element={<HcpAppointments />} />
            <Route path="reports" element={<HcpReports />} />
            <Route path="settings" element={<HcpSettings />} />
          </Route>

          {/* 📅 User Pages (outside dashboard, separate views) */}
          <Route
            path="/book-appointment"
            element={
              <ProtectedRoute allowedRoles={["PATIENT"]}>
                <BookAppointment />
              </ProtectedRoute>
            }
          />
          <Route
            path="/mood-tracker"
            element={
              <ProtectedRoute allowedRoles={["PATIENT"]}>
                <MoodTracker />
              </ProtectedRoute>
            }
          />
          <Route
            path="/journals"
            element={
              <ProtectedRoute allowedRoles={["PATIENT"]}>
                <Journals />
              </ProtectedRoute>
            }
          />
          <Route
            path="/appointments"
            element={
              <ProtectedRoute allowedRoles={["PATIENT"]}>
                <MyAppointments />
              </ProtectedRoute>
            }
          />
          <Route
            path="/resources"
            element={
              <ProtectedRoute allowedRoles={["PATIENT"]}>
                <Blog />
              </ProtectedRoute>
            }
          />

          {/* 🛠️ Admin Dashboard (with nested routes) */}
          <Route
            path="/admin-dashboard/*"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<div>📊 Dashboard Overview</div>} />
            <Route path="doctors" element={<Doctors />} />
            <Route path="appointments" element={<AdminAppointments />} />
            <Route path="blogs" element={<AdminBlogs />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </main>
    </Router>
  );
}

export default App;
