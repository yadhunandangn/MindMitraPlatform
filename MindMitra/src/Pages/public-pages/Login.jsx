import { RiLockPasswordFill } from "react-icons/ri";
import { HiOutlineMailOpen } from "react-icons/hi";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import authApi from "../../Api/RestAPI";
import { AuthContext } from "../AuthContext";

export const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loginType, setLoginType] = useState("user"); // "user" or "doctor"

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  useEffect(() => {
    const savedEmail = localStorage.getItem("userEmail");
    const savedRemember = localStorage.getItem("rememberMe") === "true";
    if (savedRemember && savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      // choose endpoint based on loginType
      const endpoint =
        loginType === "doctor" ? "/auth/doctor-login" : "/auth/login";

      const response = await authApi.post(endpoint, { email, password });

      if (response.status === 200) {
        // log what backend sends back
        console.log("Login Success:", response.data);

        const { token, username, userID, role } = response.data;

        // save to context + localStorage
        login(token, userID, username, role);
        localStorage.setItem("authToken", token);

        if (rememberMe) {
          localStorage.setItem("userEmail", email);
          localStorage.setItem("rememberMe", "true");
        } else {
          localStorage.removeItem("userEmail");
          localStorage.setItem("rememberMe", "false");
        }

        // navigate based on role or loginType
        if (role === "ADMIN") {
          navigate("/admin-dashboard");
        } else if (role === "DOCTOR" || loginType === "doctor") {
          navigate("/hcp-dashboard");
        } else {
          navigate("/");
        }
      } else {
        alert("Invalid email or password.");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert(error.response?.data || "Login failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen pt-15 flex items-center justify-center bg-gradient-to-r from-blue-100 via-blue-200 to-blue-300 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-extrabold text-gray-800">
            Welcome Back 👋
          </h1>
          <p className="text-gray-600 text-sm mt-2">
            Please login to continue to{" "}
            <span className="text-blue-600 font-semibold">MindMitra</span>
          </p>
        </div>

        {/* Login Type Toggle */}
        <div className="flex justify-center mb-4 space-x-2">
          <button
            type="button"
            onClick={() => setLoginType("user")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              loginType === "user"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            User Login
          </button>
          <button
            type="button"
            onClick={() => setLoginType("doctor")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              loginType === "doctor"
                ? "bg-green-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Doctor Login
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Input */}
          <div className="relative">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-3 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition text-gray-800"
            />
            <HiOutlineMailOpen className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-lg" />
          </div>

          {/* Password Input */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-10 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition text-gray-800"
            />
            <RiLockPasswordFill className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-lg" />
            {showPassword ? (
              <AiFillEyeInvisible
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-lg cursor-pointer"
                onClick={() => setShowPassword(false)}
              />
            ) : (
              <AiFillEye
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-lg cursor-pointer"
                onClick={() => setShowPassword(true)}
              />
            )}
          </div>

          {/* Remember Me + Forgot Password */}
          <div className="flex items-center justify-between text-sm text-gray-600">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 text-blue-500 border-gray-300 rounded"
              />
              <span>Remember me</span>
            </label>
            <a className="text-blue-600 hover:underline cursor-pointer">
              Forgot Password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold shadow-md transition"
          >
            {loginType === "doctor" ? "Login as Doctor" : "Login"}
          </button>
        </form>

        {/* Footer */}
        {loginType === "user" && (
          <p className="text-center text-gray-600 text-sm mt-6">
            New here?{" "}
            <Link
              to="/register"
              className="text-blue-600 font-medium hover:underline"
            >
              Create an account
            </Link>
          </p>
        )}
      </div>
    </div>
  );
};
