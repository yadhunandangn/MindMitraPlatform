import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../AuthContext";
import authApi from "../../Api/RestAPI";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export const UserDashboard = () => {
  const { username, logout } = useContext(AuthContext);
  const [moodEntries, setMoodEntries] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [journals, setJournals] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const moodRes = await authApi.get("/patient/moods");
        setMoodEntries(moodRes.data || []);

        const apptRes = await authApi.get("/patient/appointments");
        setAppointments(apptRes.data || []);

        const journalRes = await authApi.get("/patient/journals");
        setJournals(journalRes.data || []);
      } catch (err) {
        console.error(
          "Error fetching user dashboard data",
          err.response?.data || err.message
        );
      }
    };

    fetchData();
  }, []);

  // Close sidebar on route change
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const linkClasses = (path) =>
    `block px-4 py-2 rounded transition ${
      location.pathname.startsWith(path)
        ? "bg-gray-700 font-semibold"
        : "hover:bg-gray-700"
    }`;

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-gray-900 text-white flex flex-col transform transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0 lg:static`}
      >
        {/* Logo + Close */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700">
          <img
            src="/Logo-removebg-preview.png"
            alt="MindMitra Logo"
            className="w-28 sm:w-32 h-auto object-contain"
          />
          <button
            className="lg:hidden text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        {/* Sidebar Links */}
        <nav className="flex-1 px-4 py-6 space-y-2 text-sm sm:text-base">
          <Link to="/user-dashboard" className={linkClasses("/user-dashboard")}>
            Dashboard
          </Link>
          <Link
            to="/appointments"
            className={linkClasses("/appointments")}
          >
            Appointments
          </Link>
          <Link
            to="/mood-tracker"
            className={linkClasses("/mood-tracker")}
          >
            Mood Tracker
          </Link>
          <Link to="/journals" className={linkClasses("/journals")}>
            Journals
          </Link>
          <Link to="/resources" className={linkClasses("/resources")}>
            Resources
          </Link>
        </nav>

        {/* Buttons */}
        <div className="m-4 space-y-3">
          <button
            onClick={() => (window.location.href = "/")}
            className="w-full px-4 py-2 bg-blue-500 rounded hover:bg-blue-600 text-sm sm:text-base"
          >
            Go to Website
          </button>
          <button
            onClick={logout}
            className="w-full px-4 py-2 bg-red-500 rounded hover:bg-red-600 text-sm sm:text-base"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="bg-white shadow px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden text-gray-700"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h1 className="text-lg sm:text-2xl font-bold">User Dashboard</h1>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-gray-600">
            Welcome, <span className="font-semibold">{username}</span>
          </p>
        </header>

        {/* Dashboard Cards */}
        <div className="p-4 sm:p-6 flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Chat Card */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
              <h2 className="text-xl font-semibold mb-2">Chat With Your Mitra</h2>
              <p className="text-gray-600 mb-4">
                Start a conversation and get guidance from your AI friend.
              </p>
              <Link
                to="/chat"
                className="px-4 py-2 inline-block bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                Go to Chat
              </Link>
            </div>

            {/* Book Appointment */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
              <h2 className="text-xl font-semibold mb-2">Book Appointment</h2>
              <p className="text-gray-600 mb-4">
                Schedule a session with a therapist or counselor.
              </p>
              <Link
                to="/book-appointment"
                className="px-4 py-2 inline-block bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
              >
                Book Now
              </Link>
            </div>

            {/* Resources */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
              <h2 className="text-xl font-semibold mb-2">Resources</h2>
              <p className="text-gray-600 mb-4">
                Access helpful blogs, articles, and self-help tools.
              </p>
              <Link
                to="/resources"
                className="px-4 py-2 inline-block bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition"
              >
                Explore
              </Link>
            </div>

            {/* Mood Tracker */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
              <h2 className="text-xl font-semibold mb-2">Mood Tracker</h2>
              <p className="text-gray-600 mb-2">
                Track how you’ve been feeling lately.
              </p>
              <p className="text-sm text-gray-500 mb-4">
                You have {moodEntries.length} recent mood entries.
              </p>
              <Link
                to="/mood-tracker"
                className="px-4 py-2 inline-block bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition"
              >
                Track Mood
              </Link>
            </div>

            {/* Journals */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
              <h2 className="text-xl font-semibold mb-2">Journals</h2>
              <p className="text-gray-600 mb-2">
                Reflect and write down your thoughts.
              </p>
              <p className="text-sm text-gray-500 mb-4">
                You’ve saved {journals.length} journal entries.
              </p>
              <Link
                to="/journals"
                className="px-4 py-2 inline-block bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
              >
                View Journals
              </Link>
            </div>

            {/* Upcoming Appointments */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
              <h2 className="text-xl font-semibold mb-2">Upcoming Appointments</h2>
              <p className="text-gray-600 mb-2">
                Stay updated with your next sessions.
              </p>
              <p className="text-sm text-gray-500 mb-4">
                {appointments.length > 0
                  ? `Next: ${appointments[0]?.date || "TBD"}`
                  : "No upcoming appointments"}
              </p>
              <Link
                to="/appointments"
                className="px-4 py-2 inline-block bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
              >
                View Appointments
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
