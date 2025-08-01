import React from 'react';
import img5 from './images/image.png'
import { Link } from 'react-router-dom';
function Second() {
  return (
    <div className="bg-gradient-to-r from-white via-[#e5f5ee] bg-[#2e4c6d]   font-sans text-[#1d2d35]">
      <div className="flex items-start md:items-center gap-4 bg-white shadow px-8  mb-8">
        <div className="w-[60px] h-[60px] md:h-[80px]  bg-[#2e4c6d] relative flex items-center justify-center">
          <span className="text-white font-bold text-2xl">i</span>
        </div>
        <div>
          <p className="text-[#00529b] font-semibold text-base">
            Visit the COVID-19 Fidelity Resource Center
          </p>
          <p className="text-sm mt-1 text-gray-700">
            Get updates on the CARES Act, expert insights on the markets, access
            to digital solutions to complete common activities, and answers to
            your most important questions.
          </p>
        </div>
      </div>

      {/* Main Flex Section */}
      <div className="flex flex-col md:flex-row justify-between items-center px-10 gap-10">
        {/* Left Section */}
        <div className="flex-1 text-center md:text-left">
          <p className="text-sm font-bold text-gray-600 mb-1">CALL TOLL FREE</p>
          <p className="text-2xl font-bold text-[#b40000] mb-3 transition-transform active:scale-75 inline-block">
            <a href="tel:+18037624528">+1-803-762-4528</a>
          </p>
          <p className="text-base text-gray-800">
            Your Account is Blocked Due to Security Issues
          </p>
        </div>

        {/* Center Section */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl font-semibold leading-snug mb-4">
            Your Account is Blocked
            <br className="hidden md:block" />
            Due to Security Issues
          </h1>
          <p className="text-sm font-bold text-gray-600 mb-1">CALL TOLL FREE</p>
          <p className="text-2xl font-bold text-[#107d58] mb-4 transition-transform active:scale-75 inline-block">
            <a href="tel:+18037624528">+1-803-762-4528</a>
          </p>
         <Link to='/Second'><p
            className="ml-4 mt-4 px-6 py-2 bg-[#107d58] text-white font-bold rounded hover:bg-[#0d674b] transition-transform active:scale-75 inline-block duration-300"
          >
            Get started
          </p></Link> 
        </div>

        {/* Right Section */}
        <div className="flex-1">
          <img
            src={img5} // make sure your image is in public folder or imported correctly
            alt="Account Blocked Illustration"
            className="w-full h-auto"
          />
        </div>
      </div>
    </div>
  );
}

export default Second;
