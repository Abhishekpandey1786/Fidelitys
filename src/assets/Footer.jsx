import React from "react";
import { Link } from "react-router-dom";
// import fidelityLogo from "./Fidelity-footer-logo.png"; // Replace with actual path

const FidelityFooter = () => {
  return (
    <footer className="bg-gray-100 text-gray-800 pt-10">
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-gray-300">

        {/* Investment Products */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Investment Products</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/Second" className="hover:text-blue-600">Mutual Funds</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">ETFs</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">Fixed Income</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">Bonds</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">CDs</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">Options</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">Active Trader Pro</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">Investor Centers</Link></li>
          </ul>
        </div>

        {/* Trading & Planning */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Trading & Planning</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/Second" className="hover:text-blue-600">Stocks</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">Online Trading</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">Annuities</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">Life Insurance & Long Term Care</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">Small Business Retirement Plans</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">529 Plans</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">FAQs</Link></li>
          </ul>
        </div>

        {/* Retirement & More */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Retirement & More</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/Second" className="hover:text-blue-600">IRAs</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">Retirement Products</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">Retirement Planning</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">Charitable Giving</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">FidSafe</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">FINRA's BrokerCheck</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">Guest Access</Link></li>
            <li><Link to="/Second" className="hover:text-blue-600">Health Savings Account</Link></li>
          </ul>
        </div>

        {/* Stay Connected */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Stay Connected</h4>
          <p className="mb-2 text-sm">Locate an Investor Center by ZIP Code</p>
          <div className="flex mb-4">
            <input
              type="text"
              placeholder="Enter ZIP"
              className="w-full px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-600 text-white px-4 rounded-r-md hover:bg-blue-700">Search</button>
          </div>
          <ul className="flex flex-wrap gap-4 text-sm text-blue-600">
            <Link to='/Second'><li className="hover:underline cursor-pointer">Facebook</li></Link>
            <Link to='/Second'><li className="hover:underline cursor-pointer">Twitter</li></Link>
            <Link to='/Second'><li className="hover:underline cursor-pointer">LinkedIn</li></Link>
            <Link to='/Second'><li className="hover:underline cursor-pointer">YouTube</li></Link>
            <Link to='/Second'><li className="hover:underline cursor-pointer">Fidelity Mobile</li></Link>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          {/* <img src={fidelityLogo} alt="Fidelity Logo" className="w-32 md:w-40" /> */}
        </div>
        <ul className="flex flex-wrap gap-4 text-sm text-gray-600 justify-center md:justify-start">
          <Link to='/Second'><li className="hover:underline cursor-pointer">Careers</li></Link>
          <Link to='/Second'><li className="hover:underline cursor-pointer">News Releases</li></Link>
          <Link to='/Second'><li className="hover:underline cursor-pointer">About Fidelity</li></Link>
          <Link to='/Second'><li className="hover:underline cursor-pointer">International</li></Link>
        </ul>
      </div>
      <div className="bg-gray-200 text-xs text-gray-600 text-center px-4 py-6">
        <p>© 1998-2020 FMR LLC. All Rights Reserved.</p>
        <ul className="flex flex-wrap justify-center gap-3 mt-2">
          <Link to="/Second"><li className="hover:underline cursor-pointer">Terms of Use</li></Link>
          <Link to="/Second"><li className="hover:underline cursor-pointer">Privacy</li></Link>
          <Link to="/Second"><li className="hover:underline cursor-pointer">Security</li></Link>
          <Link to="/Second"><li className="hover:underline cursor-pointer">Site Map</li></Link>
          <Link to="/Second"><li className="hover:underline cursor-pointer">Accessibility</li></Link>
          <Link to="/Second"><li className="hover:underline cursor-pointer">Contact Us</li></Link>
        </ul>
        <p className="mt-2 hover:underline cursor-pointer">Share Your Screen</p>
        <p className="mt-1">This is for persons in the U.S. only.</p>
      </div>
    </footer>
  );
};

export default FidelityFooter;
