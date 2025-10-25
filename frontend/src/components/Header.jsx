import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/logo.svg';
import Navbar from './Navbar.jsx';
import { FaShoppingCart } from 'react-icons/fa';
import { FaUser } from 'react-icons/fa';
import { FaSignOutAlt } from 'react-icons/fa';


const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between px-4 py-3 md:py-4">

        {/* Logo */}
        <div className="flex-shrink-0">
          <Link to="/">
            <img src={logo} alt="Logo" className="h-10 w-10" />
          </Link>
        </div>
        <div className='gap-x-5 flex items-center'>
          {/* Navbar */}
          <div className="flex-1 flex justify-center">
            <Navbar />
          </div>

          {/* Cart Icon */}

          <div className="flex items-center justify-between cursor-pointer sm:gap-x-6">
            <NavLink to="/cart-page" className="flex items-center gap-1 hover:text-blue-600 transition">
              <FaShoppingCart size={24} />
              <span className="sr-only">Cart</span>
            </NavLink>
          </div>


          {/* Login Button */}
          <div className="md:flex">
            <NavLink
              to="/login"  // route you want to navigate on click
              className="flex items-center px-4 py-2 bg-orange-600 gap-1 text-white text-sm font-medium rounded hover:bg-blue-700 transition duration-300"
            >
              <FaUser className="mr-2" />
              Login
            </NavLink>
          </div>

          {/* Logout Button */}
          {/* <div className="md:flex">
            <NavLink
              to="/logout"  // route you want to navigate on click
              className="flex items-center px-4 py-2 bg-blue-600 gap-1 text-white text-sm font-medium rounded hover:bg-blue-700 transition duration-300"
            >
              <FaSignOutAlt className="mr-2" />
              Logout
            </NavLink>
          </div> */}
        </div>
      </div>
    </header>
  );
};

export default Header;
