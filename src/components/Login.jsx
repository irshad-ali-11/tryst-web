
import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router";

import {
  Heart,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

import { addUser } from "../redux/slices/userSlice";
import { BASE_URL } from "../utils/constants";
import SuccessAlert from "./SuccessAlert";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isToast, setToast] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setError("");
      setLoading(true);

      const res = await axios.post(
        `${BASE_URL}/login`,
        {
          emailId,
          password,
        },
        {
          withCredentials: true,
        }
      );

      dispatch(addUser(res?.data?.user));
      //console.log("Login user -> " , res?.data?.user)
      setToast(true);

      setTimeout(() => {
        setToast(false)
        navigate("/feed");
      }, 1000);

    } catch (error) {
      setError(
        error?.response?.data?.message ||
        "Something went wrong. Please try again."
      );
      //console.error(`Login Error `)
      //console.log(error.response)
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#111118] text-white
      flex items-center justify-center px-4 py-10">

      {/* Login Container */}
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">

          <Link to="/" className="inline-flex items-center
            gap-2 text-3xl font-bold tracking-tight">

            <Heart
              size={30}
              className="text-pink-500 fill-pink-500"
            />

            tryst<span className="text-pink-500">.</span>
          </Link>

          <h1 className="text-3xl font-bold mt-8">
            Welcome back
          </h1>

          <p className="text-gray-400 mt-2 text-sm">
            Login to continue your journey with Tryst.
          </p>
        </div>

        {/* Card */}
        <div className="bg-[#111116] border border-white/10
          rounded-2xl p-6 sm:p-8 shadow-2xl">

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium
                text-gray-300 mb-2">
                Email address
              </label>

              <div className="relative">

                <Mail
                  size={19}
                  className="absolute left-4 top-1/2
                  -translate-y-1/2 text-gray-500"
                />

                <input
                  type="email"
                  placeholder="you@example.com"
                  value={emailId}
                  onChange={(e) => setEmailId(e.target.value)}
                  required
                  autoComplete="email"
                  className="w-full h-12 pl-12 pr-4
                    rounded-xl bg-[#111115]
                    border border-white/10
                    text-white placeholder:text-gray-600
                    outline-none transition-all
                    focus:border-pink-500
                    focus:ring-2 focus:ring-pink-500/20"
                />

              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between mb-2">

                <label className="text-sm font-medium
                  text-gray-300">
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-xs text-pink-500
                  hover:text-pink-400 transition"
                >
                  Forgot password?
                </Link>

              </div>

              <div className="relative">

                <Lock
                  size={19}
                  className="absolute left-4 top-1/2
                  -translate-y-1/2 text-gray-500"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="w-full h-12 pl-12 pr-12
                    rounded-xl bg-[#111115]
                    border border-white/10
                    text-white placeholder:text-gray-600
                    outline-none transition-all
                    focus:border-pink-500
                    focus:ring-2 focus:ring-pink-500/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2
                    -translate-y-1/2 text-gray-500
                    hover:text-pink-500 transition"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />
                  }
                </button>

              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl bg-red-500/10
                border border-red-500/20
                text-red-400 text-sm p-3">
                {error}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl
                bg-pink-500 hover:bg-pink-600
                text-white font-semibold
                flex items-center justify-center gap-2
                transition-all duration-200
                hover:shadow-lg hover:shadow-pink-500/20
                active:scale-[0.98]
                disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm" />
                  Logging in...
                </>
              ) : (
                <>
                  Login
                  <ArrowRight size={18} />
                </>
              )}
            </button>

          </form>

          {/* Signup */}
          <div className="text-center mt-7">
            <p className="text-sm text-gray-400">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-pink-500 font-semibold
                hover:text-pink-400 transition"
              >
                Create account
              </Link>
            </p>
          </div>

        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-600 mt-7">
          © {new Date().getFullYear()} Tryst. All rights reserved.
        </p>

      </div>

      {/* Success Alert */}
      {isToast && <SuccessAlert msg="loginPage" />}

    </main>
  );
};

export default Login;
