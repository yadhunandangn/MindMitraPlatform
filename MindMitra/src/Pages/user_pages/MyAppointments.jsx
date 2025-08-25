import { useEffect, useState, useContext } from "react";
import authApi from "../../Api/RestAPI";
import { AuthContext } from "../AuthContext";

export const MyAppointments = () => {
  const { username } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await authApi.get(`/auth/get-appointments/${username}`);
        console.log("Fetched appointments:", response.data); // DEBUG

        // Update state
        setAppointments(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Failed to fetch appointments:", err);
        if (err.response?.status === 403) {
          setError("You are not authorized to view appointments.");
        } else if (err.response?.status === 404) {
          setError("Appointments not found.");
        } else {
          setError("Could not load appointments.");
        }
      }

      // Optional: JWT debug
      const token = localStorage.getItem("authToken");
      if (token) {
        try {
          const payload = JSON.parse(atob(token.split(".")[1]));
          console.log("JWT payload:", payload);
        } catch (e) {
          console.warn("Failed to decode token", e);
        }
      }
    };

    fetchAppointments();
  }, [username]);

  return (
    <div className="min-h-screen bg-gray-100 text-black flex items-center justify-center pt-28 px-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          My Appointments
        </h1>

        {error && <p className="text-red-600 text-center mb-4">{error}</p>}

        {appointments.length > 0 ? (
          <ul className="space-y-4">
            {appointments.map((appt, idx) => (
              <li key={idx} className="p-4 rounded-xl bg-gray-50 shadow-md border">
                <h2 className="font-bold text-lg">
                  Dr. {appt.doctorName || "Unknown"}
                </h2>
                <p className="text-gray-700">
                  <strong>Date:</strong>{" "}
                  {new Date(appt.date).toLocaleDateString()}{" "}
                  <strong>Time:</strong>{" "}
                  {typeof appt.time === "string"
                    ? appt.time
                    : new Date(appt.time).toLocaleTimeString()}
                </p>
                <p className="text-gray-700">
                  <strong>Issue:</strong> {appt.issue}
                </p>
                <p className="text-gray-700">
                  <strong>Description:</strong> {appt.desc}
                </p>
                <p className="text-sm mt-2">
                  Status:{" "}
                  <span
                    className={`font-semibold ${
                      appt.status === "APPROVED"
                        ? "text-green-600"
                        : appt.status === "REJECTED"
                        ? "text-red-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {appt.status || "PENDING"}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 text-center">No appointments found.</p>
        )}
      </div>
    </div>
  );
};
