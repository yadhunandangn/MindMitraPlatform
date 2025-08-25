import { useState, useEffect, useContext } from "react";
import authApi from "../../Api/RestAPI";
import { AuthContext } from "../AuthContext";

export const MoodTracker = () => {
  const { username } = useContext(AuthContext);

  const [selectedMood, setSelectedMood] = useState("");
  const [note, setNote] = useState("");
  const [moodHistory, setMoodHistory] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const moods = [
    { value: "Happy", emoji: "😊" },
    { value: "Sad", emoji: "😢" },
    { value: "Angry", emoji: "😡" },
    { value: "Stressed", emoji: "😰" },
    { value: "Relaxed", emoji: "😌" },
  ];

  // Fetch user's past moods
  useEffect(() => {
    const fetchMoods = async () => {
      try {
        const response = await authApi.get(`/auth/mood-tracker/${username}`);
        setMoodHistory(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Failed to fetch moods:", err);
        setError("Could not load mood history.");
      }
    };
    fetchMoods();
  }, [username]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!selectedMood) {
      setError("Please select your mood.");
      return;
    }

    try {
      const response = await authApi.post("/auth/mood-tracker", {
        mood: selectedMood,
        note,
      });

      setMessage(response.data);
      setNote("");
      setSelectedMood("");

      // Refresh mood history
      const updated = await authApi.get(`/auth/mood-tracker/${username}`);
      setMoodHistory(updated.data);
    } catch (err) {
      setError(err.response?.data || "Failed to save mood.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-black flex items-center justify-center pt-20 sm:pt-28 px-3 sm:px-6 md:px-8">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-center text-gray-800 mb-6">
          Mood Tracker
        </h1>

        {/* Mood Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {moods.map((m) => (
              <button
                key={m.value}
                type="button"
                onClick={() => setSelectedMood(m.value)}
                className={`flex items-center justify-center px-3 sm:px-4 py-2 rounded-xl border text-lg sm:text-xl transition
                  ${
                    selectedMood === m.value
                      ? "bg-green-600 text-white"
                      : "bg-gray-200 hover:bg-gray-300"
                  }`}
              >
                {m.emoji} <span className="ml-1 hidden sm:inline">{m.value}</span>
              </button>
            ))}
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Add a Note (optional)
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Describe why you feel this way..."
              className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-gray-300 text-sm sm:text-base"
              rows="3"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 sm:py-3 rounded-xl font-semibold shadow-md transition"
          >
            Save Mood
          </button>

          {message && (
            <p className="text-green-600 text-center mt-4">{message}</p>
          )}
          {error && <p className="text-red-600 text-center mt-4">{error}</p>}
        </form>

        {/* Mood History */}
        <div className="mt-8">
          <h2 className="text-lg sm:text-xl font-bold mb-4 text-gray-800">
            Your Mood History
          </h2>
          {moodHistory.length > 0 ? (
            <ul className="space-y-3 max-h-64 sm:max-h-80 overflow-y-auto pr-1">
              {moodHistory.map((mood, idx) => (
                <li
                  key={idx}
                  className="p-3 rounded-xl bg-gray-50 shadow-sm flex flex-col sm:flex-row sm:justify-between sm:items-center text-sm sm:text-base"
                >
                  <span>
                    {mood.mood} {mood.note && `- ${mood.note}`}
                  </span>
                  <span className="text-xs sm:text-sm text-gray-500 mt-1 sm:mt-0">
                    {new Date(mood.timestamp).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No moods logged yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};
