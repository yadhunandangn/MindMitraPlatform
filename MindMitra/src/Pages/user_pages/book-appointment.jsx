import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import authApi from "../../Api/RestAPI";
import { AuthContext } from "../AuthContext";

export const BookAppointment = () => {
  const { userId, username } = useContext(AuthContext);
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [issue, setIssue] = useState("");
  const [desc, setDesc] = useState("");
  const [error, setError] = useState("");

  // Fetch doctors on mount
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await authApi.get("/public/doctors");
        setDoctors(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Failed to fetch doctors:", err);
        setError("Could not load doctor information.");
        setDoctors([]);
      }
    };
    fetchDoctors();
  }, []);

  // Handle appointment booking
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!selectedDoctor || !date || !time || !issue || !desc) {
      setError("Please fill out all fields.");
      return;
    }

    try {
      const response = await authApi.post("/auth/book-appointment", {
        userID: userId,
        docID: selectedDoctor,
        userName: username,
        issue,
        desc,
        date,
        time,
      });

      // Show success alert
      alert(response.data);

      // Redirect after 1 second
      setTimeout(() => {
        navigate("/user-dashboard");
      }, 1000);
    } catch (err) {
      setError(err.response?.data || "Appointment booking failed.");
    }
  };

  return (
    <div className="min-h-screen text-black bg-gray-100 flex items-center justify-center pt-32 px-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          Book an Appointment
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Doctor Dropdown */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Select a Doctor
            </label>
            <select
              value={selectedDoctor}
              onChange={(e) => setSelectedDoctor(e.target.value)}
              className="w-full text-black px-4 py-3 rounded-xl border border-gray-300"
            >
              <option value="" disabled>
                -- Choose a doctor --
              </option>
              {doctors.length > 0 ? (
                doctors.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.doctorName} - {doc.specialization}
                  </option>
                ))
              ) : (
                <option disabled>No doctors available</option>
              )}
            </select>
          </div>

          {/* Date & Time */}
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block text-gray-700 font-semibold mb-2">
                Appointment Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300"
              />
            </div>
            <div className="flex-1">
              <label className="block text-gray-700 font-semibold mb-2">
                Appointment Time
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300"
              />
            </div>
          </div>

          {/* Issue */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Primary Issue
            </label>
            <input
              type="text"
              placeholder="e.g., Anxiety, Stress"
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Description
            </label>
            <textarea
              placeholder="Briefly describe what you're feeling."
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300"
              rows="3"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold shadow-md transition"
          >
            Request Appointment
          </button>

          {/* Error Message */}
          {error && <p className="text-red-600 text-center mt-4">{error}</p>}
        </form>
      </div>
    </div>
  );
};
