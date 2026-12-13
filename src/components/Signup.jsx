
import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  Heart,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import SuccessAlert from "./SuccessAlert";


const Signup = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    emailId: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error,setError] = useState("");
  const [isToast,setToast] = useState(false)
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async(e) => {
    e.preventDefault();
    //console.log(formData);
    try {
      setError("");
      const res = await axios.post(`${BASE_URL}/singup`,
        {
          ...formData
        },
        {
          withCredentials:true
        }
      );
      setToast(true);
      setTimeout(() => {
        
        setToast(false);
        navigate("/login")
      }, 1000);
      //console.log(res)
      
    } catch (error) {
      //console.log(error?.response.data);
      //console.log(error?.response?.data?.message)
      setError(error?.response?.data?.message)
      setTimeout(() => {
        setError("")
      }, 2000);
    }

  };

  const inputStyle = `
    w-full h-12 bg-[#111111] border border-white/10
    rounded-xl pl-11 pr-4 text-white
    placeholder:text-gray-600 outline-none
    focus:border-pink-600 focus:ring-2
    focus:ring-pink-600/10 transition
  `;

  return (
    <main className="min-h-screen bg-[#111111]
      flex items-center justify-center px-4 py-10 text-white">

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-7">

          <Link to="/" className="inline-flex items-center
            gap-2 text-3xl font-bold">
            <Heart className="text-pink-600 fill-pink-600" />
            tryst<span className="text-pink-600">.</span>
          </Link>

          <h1 className="text-3xl font-bold mt-7">
            Create account
          </h1>

          <p className="text-gray-600 text-sm mt-2">
            Start your journey with Tryst.
          </p>
        </div>

        {/* Signup Card */}
        <div className="bg-[#1C1C1C] border border-white/10
          rounded-2xl p-6 sm:p-8">

          <form onSubmit={handleSignup} className="space-y-5">

            {/* First Name */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                First Name
              </label>

              <div className="relative">
                <User size={18}
                  className="absolute left-4 top-1/2
                  -translate-y-1/2 text-pink-600" />

                <input
                  name="firstName"
                  type="text"
                  placeholder="Enter first name"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  autoComplete="given-name"
                  className={inputStyle}
                />
              </div>
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Last Name
              </label>

              <div className="relative">
                <User size={18}
                  className="absolute left-4 top-1/2
                  -translate-y-1/2 text-pink-600" />

                <input
                  name="lastName"
                  type="text"
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  autoComplete="family-name"
                  className={inputStyle}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail size={18}
                  className="absolute left-4 top-1/2
                  -translate-y-1/2 text-pink-600" />

                <input
                  name="emailId"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.emailId}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  className={inputStyle}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Password
              </label>

              <div className="relative">
                <Lock size={18}
                  className="absolute left-4 top-1/2
                  -translate-y-1/2 text-pink-600" />

                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className={`${inputStyle} pr-12`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2
                  -translate-y-1/2 text-gray-500
                  hover:text-pink-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword
                    ? <EyeOff size={18} />
                    : <Eye size={18} />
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
              </div>)}
            {/* Signup Button */}
            <button
              type="submit"
              className="w-full h-12 bg-pink-600
                hover:bg-pink-400 text-[#21131A]
                rounded-xl font-semibold
                flex items-center justify-center gap-2
                transition active:scale-[0.98]"
            >
              Create Account
              <ArrowRight size={18} />
            </button>

          </form>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-400 mt-7">
            Already have an account?{" "}
            <Link to="/login"
              className="text-pink-600 font-semibold
              hover:text-pink-200">
              Login
            </Link>
          </p>
                  
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-600 mt-6">
          © {new Date().getFullYear()} Tryst. All rights reserved.
        </p>
          {isToast&&<SuccessAlert msg="singupPage"/>}
      </div>
    </main>
  );
};

export default Signup;
