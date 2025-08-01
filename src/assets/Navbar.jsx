import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="font-[Segoe UI] bg-[#f3f3f5]">
      {/* Top Bar */}
      <div className="bg-[#6a9306] text-white flex flex-col sm:flex-row sm:justify-between sm:items-center px-4 sm:px-5 py-2 text-base font-medium">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <h1 className="text-4xl italic">Fidelity</h1>
          <ul className="text-[13px] flex flex-wrap gap-2 pl-1">
            <li className="hover:text-blue-100 cursor-pointer active:scale-75 transition-transform inline-block">
              <Link to="/Second">CUSTOMER SERVICE</Link>
            </li>
            <span className="hidden sm:inline">|</span>
            <li className="hover:text-blue-100 cursor-pointer active:scale-75 transition-transform inline-block">
              <Link to="/Second">PROFILE</Link>
            </li>
            <span className="hidden sm:inline">|</span>
            <li className="hover:text-blue-100 cursor-pointer active:scale-75 transition-transform inline-block">
              <Link to="/Second">OPEN AN ACCOUNT</Link>
            </li>
            <span className="hidden sm:inline">|</span>
            <li className="hover:text-blue-100 cursor-pointer active:scale-75 transition-transform inline-block">
              <Link to="/Second">REFER A FRIEND</Link>
            </li>
            <span className="hidden sm:inline">|</span>
            <li className="hover:text-blue-100 cursor-pointer active:scale-75 transition-transform inline-block">
              <Link to="/Second">LOG IN</Link>
            </li>
          </ul>
        </div>

        {/* Search and Mobile Menu Button */}
        <div className="flex items-center justify-between mt-2 sm:mt-0 w-full sm:w-auto">
          <div className="flex items-center">
            <input
              type="text"
              className="px-2 py-[2px] text-[13px] w-[170px] h-[26px] rounded-l-sm outline-none text-black bg-amber-50"
              placeholder="Search or get a quote"
            />
            <button className="bg-amber-50 px-3 py-[2px] h-[26px] rounded-r-sm cursor-pointer text-black">
              🔍
            </button>
          </div>
          {/* Hamburger Menu */}
          <div className="sm:hidden ml-4">
            <button
              className="text-white text-xl"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Links */}
      <div
        className={`bg-[#6a9306] text-white flex-col sm:flex sm:flex-row border-t border-b border-[#5e8305] text-[15px] font-normal tracking-wide ${
          isMobileMenuOpen ? "flex" : "hidden sm:flex"
        }`}
      >
        <ul className="flex flex-col sm:flex-row w-full">
          <li className="text-center px-4 py-2 sm:flex-1 sm:py-0 sm:leading-[30px] border-b sm:border-b-0 sm:border-r border-[#7ea90a] hover:bg-[#7ea90a] active:scale-75 transition-transform inline-block">
            <Link to="/Second">Accounts & Trade</Link>
          </li>
          <li className="text-center px-4 py-2 sm:flex-1 sm:py-0 sm:leading-[30px] border-b sm:border-b-0 sm:border-r border-[#7ea90a] hover:bg-[#7ea90a] active:scale-75 transition-transform inline-block">
            <Link to="/Second">Planning & Advice</Link>
          </li>
          <li className="text-center px-4 py-2 sm:flex-1 sm:py-0 sm:leading-[30px] border-b sm:border-b-0 sm:border-r border-[#7ea90a] hover:bg-[#7ea90a] active:scale-75 transition-transform inline-block">
            <Link to="/Second">News & Research</Link>
          </li>
          <li className="text-center px-4 py-2 sm:flex-1 sm:py-0 sm:leading-[30px] border-b sm:border-b-0 sm:border-r border-[#7ea90a] hover:bg-[#7ea90a] active:scale-75 transition-transform inline-block">
            <Link to="/Second">Investment Product</Link>
          </li>
          <li className="text-center px-4 py-2 sm:flex-1 sm:py-0 sm:leading-[30px] hover:bg-[#7ea90a] active:scale-75 transition-transform inline-block">
            <Link to="/Second">Why Fidelity</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
