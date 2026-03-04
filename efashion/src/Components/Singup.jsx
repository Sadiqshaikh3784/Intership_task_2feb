import React, { useState } from "react";
import { Link } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log(formData);
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">

      {/* LEFT SIDE IMAGE */}
      <div className="hidden md:flex w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="signup"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* RIGHT SIDE FORM */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-6">

        <div className="backdrop-blur-xl bg-white/10 border border-white/20
        w-full max-w-md p-8 rounded-2xl shadow-2xl text-white">

          <h2 className="text-3xl font-bold text-center mb-6">
            Create Account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* NAME */}
            <div>
              <label className="block text-sm mb-1 text-gray-300">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/10
                text-white placeholder-gray-400
                focus:outline-none focus:ring-2
                focus:ring-purple-500 transition"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-sm mb-1 text-gray-300">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/10
                text-white placeholder-gray-400
                focus:outline-none focus:ring-2
                focus:ring-purple-500 transition"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-sm mb-1 text-gray-300">
                Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/10
                text-white placeholder-gray-400
                focus:outline-none focus:ring-2
                focus:ring-purple-500 transition"
              />
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="block text-sm mb-1 text-gray-300">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/10
                text-white placeholder-gray-400
                focus:outline-none focus:ring-2
                focus:ring-purple-500 transition"
              />
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-500 to-indigo-500
              py-3 rounded-xl font-semibold
              hover:scale-105 transition duration-300 shadow-lg"
            >
              Sign Up
            </button>

          </form>

          <p className="text-center text-sm text-gray-400 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-purple-400 hover:underline"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Signup;