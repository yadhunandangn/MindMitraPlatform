import { useState, useEffect, useContext } from "react";
import authApi from "../../Api/RestAPI";
import { AuthContext } from "../AuthContext";

export const Journals = () => {
  const { username } = useContext(AuthContext);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [journalHistory, setJournalHistory] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Fetch user's journals
  useEffect(() => {
    const fetchJournals = async () => {
      try {
        const response = await authApi.get(`/auth/journals/${username}`);
        setJournalHistory(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Failed to fetch journals:", err);
        setError("Could not load journals.");
      }
    };
    fetchJournals();
  }, [username]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!title || !content) {
      setError("Please fill out both fields.");
      return;
    }

    try {
      const response = await authApi.post("/auth/journals", {
        title,
        content,
      });

      setMessage(response.data);
      setTitle("");
      setContent("");

      // Refresh journals
      const updated = await authApi.get(`/auth/journals/${username}`);
      setJournalHistory(updated.data);
    } catch (err) {
      setError(err.response?.data || "Failed to save journal.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-black flex items-center justify-center pt-28 px-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          Personal Journals
        </h1>

        {/* Journal Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give your journal a title"
              className="w-full px-4 py-3 rounded-xl border border-gray-300"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Content
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write down your thoughts..."
              className="w-full px-4 py-3 rounded-xl border border-gray-300"
              rows="5"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold shadow-md transition"
          >
            Save Journal
          </button>

          {message && (
            <p className="text-green-600 text-center mt-4">{message}</p>
          )}
          {error && <p className="text-red-600 text-center mt-4">{error}</p>}
        </form>

        {/* Journal History */}
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4 text-gray-800">
            Your Journal Entries
          </h2>
          {journalHistory.length > 0 ? (
            <ul className="space-y-4">
              {journalHistory.map((journal, idx) => (
                <li
                  key={idx}
                  className="p-4 rounded-xl bg-gray-50 shadow-sm border"
                >
                  <h3 className="font-bold text-lg">{journal.title}</h3>
                  <p className="text-gray-700">{journal.content}</p>
                  <span className="text-sm text-gray-500">
                    {new Date(journal.timestamp).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No journals saved yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};
