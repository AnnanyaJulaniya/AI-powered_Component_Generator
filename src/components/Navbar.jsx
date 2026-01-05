import React, { useState } from "react";
import { MdSunny, MdDarkMode, MdSettings } from "react-icons/md";
import { FaUser } from "react-icons/fa";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const bg = darkMode ? "bg-[#141319] text-white" : "bg-white text-black";
  const border = darkMode ? "border-gray-800" : "border-gray-300";
  const menuBg = darkMode
    ? "bg-[#1f1f2b] border-gray-700 text-white"
    : "bg-white border-gray-300 text-black";

  return (
    <div className={`flex items-center justify-between px-24 h-[70px] border-b ${bg} ${border}`}>
      <h3 className="text-2xl font-semibold">GenUI</h3>

      <div className="flex items-center gap-4 relative">
        {/* Theme Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-lg hover:bg-gray-500/20"
        >
          {darkMode ? <MdSunny size={22} /> : <MdDarkMode size={22} />}
        </button>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowSettings(false); // ✅ close settings
            }}
            className="p-2 rounded-lg hover:bg-gray-500/20"
          >
            <FaUser size={22} />
          </button>

          {showUserMenu && (
            <div className={`absolute right-0 mt-3 w-48 rounded-xl shadow-lg border z-50 ${menuBg}`}>
              <ul className="p-2 space-y-1">
                <li className="px-3 py-2 rounded hover:bg-gray-500/20 cursor-pointer">
                  Profile
                </li>
                <li className="px-3 py-2 rounded hover:bg-gray-500/20 cursor-pointer">
                  Logout
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Settings Menu */}
        <div className="relative">
          <button
            onClick={() => {
              setShowSettings(!showSettings);
              setShowUserMenu(false); // ✅ close user menu
            }}
            className="p-2 rounded-lg hover:bg-gray-500/20"
          >
            <MdSettings size={22} />
          </button>

          {showSettings && (
            <div className={`absolute right-0 mt-3 w-52 rounded-xl shadow-lg border z-50 ${menuBg}`}>
              <ul className="p-2 space-y-1">
                <li className="px-3 py-2 rounded hover:bg-gray-500/20 cursor-pointer">
                  Preferences
                </li>
                <li className="px-3 py-2 rounded hover:bg-gray-500/20 cursor-pointer">
                  Account Settings
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
