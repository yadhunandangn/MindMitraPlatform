import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../Pages/AuthContext";
import { getDashboardLink } from "../utils/roleUtils";

export const Navbar = () => {
  const { authToken, role, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const dashboardLink = getDashboardLink(role);

  // Hide navbar on certain dashboards
  if (
    location.pathname.startsWith("/admin-dashboard") ||
    location.pathname.startsWith("/hcp-dashboard")
  ) {
    return null;
  }

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: "Chat", path: "/chat" },
    { name: "About Us", path: "/about" },
  ];

  return (
    <nav className="fixed w-full top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-200 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src="/Logo.png"
            alt="MindMitra"
            className="w-40 sm:w-48 md:w-56 h-auto object-contain"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-lg font-medium hover:text-green-600 transition ${
                location.pathname === link.path ? "text-green-700" : "text-black"
              }`}
            >
              {link.name}
            </Link>
          ))}

          {authToken ? (
            <div className="flex items-center space-x-4 relative group">
              {dashboardLink && (
                <Link
                  to={dashboardLink}
                  className="bg-green-500 px-4 py-2 text-lg rounded-lg font-bold text-white hover:bg-green-600 transition"
                >
                  Dashboard
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="bg-red-500 px-4 py-2 text-lg rounded-lg font-bold text-white hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-blue-500 px-4 py-2 rounded-lg text-lg font-bold text-white hover:bg-blue-600 transition"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div
          className="md:hidden flex items-center cursor-pointer text-black"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="text-3xl">{menuOpen ? "✖" : "☰"}</span>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-sm border-t border-gray-200 shadow-md animate-slideDown">
          <ul className="flex flex-col space-y-4 px-6 py-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className="block text-lg font-medium text-black hover:text-green-600 transition"
                >
                  {link.name}
                </Link>
              </li>
            ))}

            {authToken ? (
              <>
                {dashboardLink && (
                  <li>
                    <Link
                      to={dashboardLink}
                      onClick={() => setMenuOpen(false)}
                      className="block bg-green-500 px-4 py-2 rounded-lg font-bold text-white hover:bg-green-600 transition"
                    >
                      Dashboard
                    </Link>
                  </li>
                )}
                <li>
                  <button
                    onClick={handleLogout}
                    className="w-full bg-red-500 px-4 py-2 rounded-lg font-bold text-white hover:bg-red-600 transition"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="block bg-blue-500 px-4 py-2 rounded-lg font-bold text-white hover:bg-blue-600 transition"
                >
                  Login
                </Link>
              </li>
            )}
          </ul>
        </div>
      )}
    </nav>
  );
};
