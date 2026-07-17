import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-6 py-4 w-full bg-white border-b border-slate-100 shadow-sm">
      {/* Clicking this area routes the user cleanly back to the CreateTrip landing layout */}
      <Link 
        to="/" 
        className="flex items-center gap-2 group cursor-pointer no-underline select-none"
      >
        <span className="text-2xl transition-transform group-hover:scale-110 duration-200">
          ✈️
        </span>
        <span className="text-xl font-bold tracking-tight text-blue-600 transition-colors group-hover:text-blue-700">
          Trip Planner
        </span>
      </Link>

      <div className="flex gap-6">
        <Link to="/explore" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Explore</Link>
        <Link to="/my-trips" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">My Trips</Link>
      </div>
    </nav>
  );
};

export default Navbar;