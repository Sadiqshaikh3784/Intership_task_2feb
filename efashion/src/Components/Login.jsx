import React, { useState } from "react";

const Login = () => {
  const [identity, setIdentity] = useState("");
  const [securityKey, setSecurityKey] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5f3ff] via-[#fdf2f8] to-[#eef2ff] flex items-center justify-center px-6">

      <div className="w-full max-w-7xl grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT SECTION */}
        <div className="space-y-8">

          <div className="inline-flex items-center bg-purple-100 text-purple-600 px-5 py-2 rounded-full text-sm tracking-wide">
            ● AUTUMN RELEASE 2024
          </div>

          <h1 className="text-6xl font-black leading-tight text-gray-900">
            Redefining{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              Couture.
            </span>
          </h1>

          <p className="text-gray-600 text-lg max-w-md">
            Experience a revolutionary 3D immersive shopping platform.
            Curated by AI, tailored for the avant-garde.
          </p>

          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              <img src="https://i.pravatar.cc/40?img=12" className="w-10 h-10 rounded-full border-2 border-white" />
              <img src="https://i.pravatar.cc/40?img=32" className="w-10 h-10 rounded-full border-2 border-white" />
              <img src="https://i.pravatar.cc/40?img=56" className="w-10 h-10 rounded-full border-2 border-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-800">Elite Community</p>
              <p className="text-sm text-gray-500">Verified Style Architects</p>
            </div>
          </div>

        </div>

        {/* RIGHT SECTION - PREMIUM GLASS CARD */}
        <div className="relative">

          {/* floating shadow background */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 blur-3xl opacity-20 rounded-3xl"></div>

          <div className="relative backdrop-blur-2xl bg-white/40 border border-white/30 rounded-3xl shadow-2xl p-8">

            {/* IMAGE CARD */}
            <div className="relative rounded-2xl overflow-hidden mb-6">
              <img
                src="https://images.unsplash.com/photo-1487412912498-0447578fcca8"
                className="w-full h-72 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-2xl font-semibold">X-01 Neo-Suit</h3>
                <p className="text-sm opacity-80">SPRING / SUMMER EDITION</p>
              </div>
            </div>

            {/* LOGIN TOGGLE */}
            <div className="flex bg-white/50 backdrop-blur-md rounded-xl p-1 mb-6">
              <button className="w-1/2 bg-white rounded-lg py-2 text-sm font-semibold shadow">
                LOG IN
              </button>
              <button className="w-1/2 text-gray-500 text-sm">
                REGISTRY
              </button>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="text-sm text-gray-600">
                  Identity Handle
                </label>
                <input
                  type="text"
                  value={identity}
                  onChange={(e) => setIdentity(e.target.value)}
                  className="w-full mt-1 px-4 py-3 bg-white/60 border border-white/40 rounded-xl focus:ring-2 focus:ring-purple-400 focus:outline-none"
                  placeholder="Enter identity"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">
                  Security Key
                </label>
                <input
                  type="password"
                  value={securityKey}
                  onChange={(e) => setSecurityKey(e.target.value)}
                  className="w-full mt-1 px-4 py-3 bg-white/60 border border-white/40 rounded-xl focus:ring-2 focus:ring-purple-400 focus:outline-none"
                  placeholder="Enter security key"
                />
              </div>

              <div className="flex justify-between text-sm text-gray-500">
                <span>Remember Session</span>
                <button type="button" className="text-purple-600 hover:underline">
                  Reset Key
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-500 shadow-lg hover:scale-[1.02] transition"
              >
                AUTHORIZE ENTRY
              </button>
            </form>

            {/* SOCIAL */}
            <div className="flex justify-center gap-6 mt-6">
              <button className="bg-white/60 backdrop-blur-md p-3 rounded-full shadow hover:scale-110 transition">
                G
              </button>
              <button className="bg-white/60 backdrop-blur-md p-3 rounded-full shadow hover:scale-110 transition">
                f
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;