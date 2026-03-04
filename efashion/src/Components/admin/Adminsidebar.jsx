import React from "react";
import { Outlet, Link } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-[#070f2b] text-white flex">

      {/* LEFT SIDEBAR */}
      <aside className="w-64 bg-[#0b1736] p-6 flex flex-col justify-between">

        <div>
          {/* Logo */}
          <h1 className="text-2xl font-bold mb-10">
            <span className="text-purple-400">Wear</span>Web
          </h1>

          {/* Categories */}
          <p className="text-xs text-gray-400 mb-4 tracking-widest">
            CATEGORIES
          </p>

          <ul className="space-y-3">

            <li className="bg-purple-600/20 border border-purple-500 rounded-xl px-4 py-3 cursor-pointer">
              Everything
            </li>

            <li className="hover:bg-white/10 px-4 py-3 rounded-xl cursor-pointer">
              Men
            </li>

            <li className="hover:bg-white/10 px-4 py-3 rounded-xl cursor-pointer">
              Women
            </li>

            <li className="hover:bg-white/10 px-4 py-3 rounded-xl cursor-pointer">
              Techwear
            </li>
          </ul>

          <p className="text-xs text-gray-400 mt-8 mb-4 tracking-widest">
            ACCOUNT
          </p>

          <ul className="space-y-3">
            <li className="hover:bg-white/10 px-4 py-3 rounded-xl cursor-pointer">
              Wishlist
            </li>
            <li className="hover:bg-white/10 px-4 py-3 rounded-xl cursor-pointer">
              Orders
            </li>
          </ul>
        </div>

        {/* Profile */}
        <div className="bg-white/5 p-4 rounded-xl flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/40"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="font-semibold">Admin User</p>
            <p className="text-xs text-gray-400">Pro Member</p>
          </div>
        </div>
      </aside>

      {/* CENTER CONTENT */}
      <main className="flex-1 p-8 space-y-8">

        {/* TOP BAR */}
        <div className="flex justify-between items-center">

          <div className="bg-[#0b1736] px-6 py-3 rounded-2xl w-1/2">
            <input
              type="text"
              placeholder="Search by voice, image, or style..."
              className="bg-transparent w-full outline-none text-gray-300"
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="bg-purple-600 px-6 py-3 rounded-xl font-semibold">
              $0.00
            </div>
          </div>
        </div>

        {/* HERO CARD */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-700 p-8 rounded-3xl relative overflow-hidden">

          <h2 className="text-5xl font-bold">
            CYBER <br />
            <span className="text-pink-300">STREET</span>
          </h2>

          <p className="mt-4 text-gray-200">
            Limited edition techwear collection.
          </p>

          <button className="mt-6 bg-white text-black px-6 py-3 rounded-xl font-semibold">
            Explore Drop
          </button>

        </div>

        {/* CONTENT SLOT */}
        <div className="bg-[#0b1736] p-6 rounded-2xl">
          <Outlet />
        </div>

      </main>

      {/* RIGHT PANEL */}
      <aside className="w-80 bg-[#0b1736] p-6 space-y-6">

        <div>
          <h3 className="font-semibold mb-4">Live Drops</h3>

          <div className="bg-white/5 p-4 rounded-xl mb-4">
            X-1 Tech Mask
            <p className="text-xs text-gray-400">Ending Soon</p>
          </div>

          <div className="bg-white/5 p-4 rounded-xl">
            Carbon Shell 01
            <p className="text-xs text-gray-400">Dropping Today</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-600 to-pink-500 p-6 rounded-2xl">
          <h4 className="font-semibold">Loyalty Status</h4>
          <p className="text-sm mt-2">Elite</p>

          <div className="w-full bg-white/30 h-2 rounded-full mt-4">
            <div className="bg-white h-2 w-4/5 rounded-full"></div>
          </div>
        </div>

      </aside>
    </div>
  );
};

export default AdminLayout;