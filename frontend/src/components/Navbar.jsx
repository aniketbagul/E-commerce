import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  MdHomeFilled,
  MdCategory,
  MdShop2,
  MdContacts,
} from 'react-icons/md';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { to: '/', icon: <MdHomeFilled size={22} />, label: 'Home' },
    { to: '/mens', icon: <MdCategory size={22} />, label: "Men's" },
    { to: '/womens', icon: <MdShop2 size={22} />, label: "Women's" },
    { to: '/kids', icon: <MdContacts size={22} />, label: 'Kids' },
  ];

  return (
    <nav className="relative w-full">
      {/* Desktop Navbar */}
      <ul className="hidden md:flex justify-center items-center space-x-6 font-medium">
        {navItems.map(({ to, icon, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-x-1 px-2 py-1 rounded transition ${
                  isActive
                    ? 'text-blue-600 font-semibold border-b-2 border-blue-600'
                    : 'text-gray-700 hover:text-blue-600'
                }`
              }
            >
              {icon}
              {label}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Mobile Three Dots */}
      <div className="flex md:hidden justify-end relative">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-3xl px-2 py-1 focus:outline-none cursor-pointer"
          aria-label="Open Menu"
        >
          &#9776; {/* Unicode hamburger menu ☰ */}
        </button>

        {/* Dropdown Menu for Mobile */}
        {menuOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white border rounded-md shadow-lg z-50">
            <ul className="flex flex-col p-2 space-y-1 font-medium">
              {navItems.map(({ to, icon, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-x-2 px-4 py-2 rounded transition ${
                        isActive
                          ? 'text-gray-600 font-semibold bg-gray-100'
                          : 'text-orange-400 hover:bg-gray-100'
                      }`
                    }
                  >
                    {icon}
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
