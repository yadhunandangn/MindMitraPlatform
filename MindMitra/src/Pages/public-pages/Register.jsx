import { useState } from "react";
import { CiUser } from "react-icons/ci";
import { HiOutlineMailOpen } from "react-icons/hi";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import authApi from "../../Api/RestAPI";
import { useNavigate, Link } from "react-router-dom";

export const Reg = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const navigate = useNavigate();

  // Step 1: Send OTP
  const handleSendOtp = async () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }
    try {
      const response = await authApi.post("/auth/send-otp", { email });
      alert(response.data);
      setOtpSent(true);
    } catch (error) {
      console.error("Error sending OTP:", error);
      alert(error.response?.data || "Failed to send OTP");
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = async () => {
    if (!otp) {
      alert("Please enter OTP");
      return;
    }
    try {
      const response = await authApi.post("/auth/verify-otp", { email, otp });
      if (response.data === "OTP verified successfully") {
        alert("✅ Email verified successfully!");
        setOtpVerified(true);
      } else {
        alert(response.data || "Invalid OTP");
      }
    } catch (error) {
      console.error("OTP Verification error:", error);
      alert(error.response?.data || "OTP verification failed");
    }
  };

    // Step 3: Register
const handleRegister = async (e) => {
  e.preventDefault();

  if (!username || !fullName || !password || !email) {
    alert("Please fill all fields after email verification");
    return;
  }

  try {
    await authApi.post(`/auth/create-profile`, {
      username,
      fullName,
      email,
      password,
    });
    alert("🎉 Registration successful!");
    navigate("/login");
  } catch (error) {
    console.error("Registration error:", error);
    alert(error.response?.data || "Registration failed");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 via-blue-200 to-blue-300 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        {/* Header */}
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          Create Account
        </h1>

        <form onSubmit={handleRegister} className="space-y-5">
          {/* Email Input */}
          <div className="relative flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full pl-10 pr-3 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition text-gray-800"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={otpSent} // Lock email after OTP sent
            />
            <HiOutlineMailOpen className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-lg" />
            {!otpSent && (
              <button
                type="button"
                onClick={handleSendOtp}
                className="ml-2 bg-green-600 hover:bg-green-700 text-white px-4 rounded-xl transition"
              >
                Send OTP
              </button>
            )}
          </div>

          {/* OTP Input */}
          {otpSent && !otpVerified && (
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="Enter OTP"
                className="flex-1 pl-3 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none transition text-gray-800"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
              <button
                type="button"
                onClick={handleVerifyOtp}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-xl transition"
              >
                Verify OTP
              </button>
            </div>
          )}

          {/* Show Registration Fields ONLY after OTP verified */}
          {otpVerified && (
            <>
              {/* Full Name */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none text-gray-800"
                />
                <CiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-lg" />
              </div>

              {/* Username */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none text-gray-800"
                />
                <CiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-lg" />
              </div>

              {/* Password */}
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none text-gray-800"
                />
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

              {/* Register Button */}
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold shadow-md transition"
              >
                Register
              </button>
            </>
          )}
        </form>

        {/* Already have account */}
        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline font-medium">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};
