import React from "react";
import img1 from "./images/image.png";
import { Link } from "react-router-dom";

const FidelityPromo = () => {
  return (
    <>
      {/* Banner */}
      <div className="bg-[#f3f3f3] text-[#1a1a1a] flex flex-row items-start px-[40px]  border-b border-[#e0e0e0] h-auto md:h-[80px]">
        <div className="w-[60px] h-[60px] md:h-[80px] bg-[#2e4c6d] relative flex items-center justify-center">
          <span className="text-white font-bold text-[22px]">i</span>
        </div>
        <div className="flex flex-col pl-4 pt-2 text-left">
          <strong className="text-[#00529b] text-[15px] block">
            Visit the COVID-19 Fidelity Resource Center
          </strong>
          <span className="text-[15px] mt-[2px] block">
            Get updates on the CARES Act, expert insights on the markets, access
            to digital solutions to complete common activities, and answers to
            your most important questions.
          </span>
        </div>
      </div>
      <div className="w-full bg-white min-h-[230px] flex flex-col md:flex-row">
        {/* Login Section */}
        <div className="w-full md:w-[320px] flex justify-center md:justify-end items-start pt-8 pb-8 md:pl-[7%] border-t md:border-t-0">
          <form className="w-[80%] max-w-[300px] md:w-[210px] flex flex-col">
            <div className="mb-2">
              <label className="block mb-1 text-[15px] text-[#222] font-medium">
                Username
              </label>
              <input
                type="text"
                required
                className="w-full px-2 py-[6px] border-2 border-[#b23c8a] rounded text-[15px] outline-none focus:border-[#b23c8a] transition-colors"
              />
              <input type="checkbox" id="remember2" className="mr-2" />
              <label htmlFor="remember2" className="text-[11px] text-[#888]">
                Remember me
              </label>
              <label
                htmlFor="password2"
                className="block mb-1 text-[15px] text-[#222] font-medium"
              >
                Password
              </label>
              <input
                type="password"
                id="password2"
                name="password2"
                required
                className="w-full px-2 py-[6px] border-2 border-[#b23c8a] rounded text-[15px] outline-none focus:border-[#b23c8a] transition-colors"
              />
              <Link to="/Second">  <button className="bg-gradient-to-b from-[#2989c9] to-[#2074b6] hover:bg-[#155a8a] text-white text-[16px] font-medium rounded py-2 mt-6 text-center w-52 active:scale-75 transition-transform inline-block ">
                Log In
              </button></Link>
            </div>
          </form>
        </div>
        <div className="flex-1 px-4 pt-8 pb-8 md:pl-8 md:pr-0 md:border-l border-[#ccc] max-w-[430px] text-center md:text-left">
          <h1 className="text-[2rem] font-normal text-[#222] mb-4 tracking-[0.01em] leading-snug">
            Roll over your old 401(k)
            <br />
            to a Fidelity IRA.
          </h1>
          <p className="text-[#222] text-[15px] font-semibold mb-4">
            No account fees. No minimums. And commission-free trades for online
            US stocks and ETFs.
          </p>
           <Link to="/Second"><h1
          
            className="text-[#b23c8a]  font-medium  active:scale-75 transition-transform inline-block"
          >
            Get started
          </h1></Link>
        </div>

        {/* Promo Image */}
        <div className="flex-1 min-w-[340px] h-full">
          <img
            src={img1}
            alt="Fidelity IRA Promo"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </>
  );
};

export default FidelityPromo;
