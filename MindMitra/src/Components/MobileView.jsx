import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getDashboardLink } from "../utils/roleUtils";

export const MobileMenu = ({ menuOpen, setMenuOpen }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    setIsLoggedIn(!!token);
    setRole(localStorage.getItem("role") || "");
  }, [menuOpen]);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userId");
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    setIsLoggedIn(false);
    setMenuOpen(false);
    navigate("/login");
  };

  const menuLinks = [
    { label: "Home", to: "/" },
    { label: "Blog", to: "/blog" },
    { label: "Chat", to: "/chat" },
    { label: "About Us", to: "/about" },
  ];

  const dashboardLink = getDashboardLink(role);
  if (isLoggedIn && dashboardLink) {
    menuLinks.push({ label: "Dashboard", to: dashboardLink });
  }

  return (
    <div
      className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm transition-all duration-300 ease-in-out
                  ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
    >
      {/* Close Button */}
      <button
        onClick={() => setMenuOpen(false)}
        className="absolute top-6 right-6 text-black text-3xl"
      >
        ✖
      </button>

      {/* Menu Links */}
      <ul className="flex flex-col items-center space-y-6">
        {menuLinks.map((link, idx) => (
          <li key={idx}>
            <Link
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="text-2xl font-semibold text-black hover:text-green-600 transition transform hover:scale-105"
            >
              {link.label}
            </Link>
          </li>
        ))}

        {/* Login / Logout */}
        {isLoggedIn ? (
          <li>
            <button
              onClick={handleLogout}
              className="text-2xl font-semibold text-red-600 hover:text-red-800 transition transform hover:scale-105"
            >
              Logout
            </button>
          </li>
        ) : (
          <li>
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="text-2xl font-semibold text-blue-600 hover:text-blue-800 transition transform hover:scale-105"
            >
              Login
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
};
