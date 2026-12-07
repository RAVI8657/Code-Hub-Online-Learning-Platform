
import React, { useState} from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";


const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [remember, setRemember] = useState(false);

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please fill in all the fields.");
      return;
    }

    // Connect your authentication API here.
    console.log("Login Details:", {
      ...formData,
      remember,
    });

    setError("Connect your backend API to authenticate users.");
  };

  return (
    <div className="min-h-screen bg-[#f7f8f7] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden grid lg:grid-cols-2"
      >

        {/* LEFT SIDE */}
        <div className="hidden lg:flex flex-col justify-between bg-[#70ad9e] p-12 text-white relative overflow-hidden">

          <div className="absolute w-80 h-80 rounded-full bg-white/10 -top-20 -left-20"></div>

          <div className="absolute w-96 h-96 rounded-full bg-white/10 -bottom-40 -right-20"></div>

          {/* LOGO */}
          <Link to="/" className="relative z-10">
            <h1 className="text-4xl font-extrabold tracking-wide">
              CODE-HUB
            </h1>
          </Link>

          {/* CONTENT */}
          <div className="relative z-10">

            <motion.img
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9 }}
              src="https://illustrations.popsy.co/teal/online-learning.svg"
              alt="Online learning"
              className="w-full max-w-sm mx-auto mb-10"
            />

            <h2 className="text-4xl font-bold leading-tight">
              Welcome Back to
              <span className="block text-[#ffe39a]">
                Your Learning Journey!
              </span>
            </h2>

            <p className="text-white/85 leading-8 mt-5 text-lg">
              Continue learning, explore new technologies
              and build the skills that shape your future.
            </p>

          </div>

          <p className="relative z-10 text-white/70 text-sm">
            © 2026 CODE-HUB. All rights reserved.
          </p>

        </div>

        {/* RIGHT SIDE */}
        <div className="p-7 sm:p-12 lg:p-14 flex flex-col justify-center">

          {/* MOBILE LOGO */}
          <Link
            to="/"
            className="lg:hidden text-3xl font-extrabold text-[#70ad9e] mb-10"
          >
            CODE-HUB
          </Link>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >

            <span className="inline-block bg-[#e5f3ef] text-[#70ad9e] px-4 py-2 rounded-full text-xs font-bold tracking-wider">
              WELCOME BACK
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-6">
              Sign In to
              <span className="text-[#70ad9e]"> CODE-HUB</span>
            </h2>

            <p className="text-gray-500 mt-4 leading-7">
              Enter your details to access your learning account.
            </p>

            {/* LOGIN FORM */}
            <form onSubmit={handleSubmit} className="mt-9 space-y-6">

              {/* EMAIL */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                  className="w-full px-5 py-4 rounded-xl border border-gray-200 outline-none focus:border-[#70ad9e] focus:ring-2 focus:ring-[#70ad9e]/20 transition"
                />
              </div>

              {/* PASSWORD */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-semibold">
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-sm font-semibold text-[#70ad9e] hover:text-[#4b9181]"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <div className="relative">

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className="w-full px-5 py-4 pr-20 rounded-xl border border-gray-200 outline-none focus:border-[#70ad9e] focus:ring-2 focus:ring-[#70ad9e]/20 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#70ad9e]"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>
              </div>

              {/* REMEMBER ME */}
              <div className="flex items-center justify-between gap-3">

                <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="w-4 h-4 accent-[#70ad9e]"
                  />
                  Remember me
                </label>

                <span className="text-xs text-gray-400">
                  Secure Login
                </span>

              </div>

              {/* ERROR */}
              {error && (
                <p role="alert" className="text-sm text-red-500">
                  {error}
                </p>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                className="w-full bg-[#f5bb32] hover:bg-[#e9aa20] text-white py-4 rounded-xl font-bold shadow-md hover:shadow-lg transition duration-300"
              >
                Sign In →
              </button>

            </form>

            {/* SIGN UP */}
            <div className="text-center mt-8">
              <p className="text-gray-500 text-sm">
                Don't have an account?

                <Link
                  to="/register"
                  className="text-[#70ad9e] font-bold ml-2 hover:text-[#4b9181]"
                >
                  Create Account
                </Link>
              </p>
            </div>

            {/* BACK TO HOME */}
            <div className="text-center mt-8 pt-7 border-t border-gray-100">
              <Link
                to="/"
                className="text-gray-500 text-sm hover:text-[#70ad9e] transition"
              >
                ← Back to Homepage
              </Link>
            </div>

          </motion.div>

        </div>

      </motion.div>
    </div>
    
  );
  
};

export default Login;
