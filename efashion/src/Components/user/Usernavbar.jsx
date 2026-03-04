import React from "react";
import { Link, Outlet } from "react-router-dom";
import { ShoppingCart, Bell } from "lucide-react";

const Usernavbar = () => {
  return (
    <>
      <nav className="w-full bg-[#6b7280] rounded-2xl mt-4 px-8 py-4 shadow-lg">
        <div className="flex items-center justify-between">

          {/* Left Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-purple-600 p-2 rounded-xl">
              <span className="text-white font-bold text-lg">⬛</span>
            </div>
            <h1 className="text-xl font-bold text-black">
              WEAR<span className="text-purple-600">WEB</span>
            </h1>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 mx-10">
            <div className="w-full relative">
              <input
                type="text"
                placeholder="Search collections, drops, or styles..."
                className="w-full px-6 py-3 rounded-xl bg-[#4b5563] text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <span className="absolute right-4 top-3 text-gray-300">
                ⌘ K
              </span>
            </div>
          </div>

          {/* Right Menu */}
          <div className="flex items-center gap-8 text-black font-medium">

            <Link to="/" className="text-purple-600">
              Explore
            </Link>
            <Link to="/men">Men</Link>
            <Link to="/women">Women</Link>
            <Link to="/accessories">Accessories</Link>

            {/* Cart */}
            <div className="relative cursor-pointer">
              <ShoppingCart />
              <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs px-2 rounded-full">
                3
              </span>
            </div>

            {/* Notification */}
            <Bell className="cursor-pointer" />

            {/* Profile */}
            <div className="w-10 h-10 bg-pink-200 rounded-full cursor-pointer"></div>

          </div>
        </div>
      </nav>

      <div className="mt-6 px-8">
        <Outlet />
      </div>
    </>
  );
};

export default Usernavbar;