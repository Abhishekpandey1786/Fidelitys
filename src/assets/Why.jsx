import React from "react";
import { Link } from "react-router-dom";
import img2 from './images/award_stockbrokers.png'
import img3 from './images/award_IBD.png'
import img4 from './images/ratings-phone.png'
const FidelitySections = () => {
  return (
    <>
      {/* Why Invest Section */}
      <div className="bg-[#f9f9f9] py-12 px-4 md:px-20">
        <div className="max-w-7xl mx-auto">
         <Link to="/Second"><h2 className="text-3xl font-bold text-[#1a1a1a] mb-10">
            Why invest with Fidelity
          </h2></Link> 
          <div className="grid gap-8 md:grid-cols-3">
            {[
              "Planning and advice",
              "Straightforward pricing",
              "Robust investing tools",
            ].map((title, i) => (
              <div key={i} className="bg-white p-6 shadow-md rounded-md">
                <Link to="/Second"> <h3 className="text-xl font-semibold text-[#00529b] mb-2">
                <h1 className="active:scale-75 transition-transform inline-block cursor-pointer">
                    {title}
                  </h1>
                </h3></Link> 
                <p className="text-[#444] text-sm">
                  {
                    [
                      "From complex wealth management to your retirement needs, we can help you with financial planning.",
                      "With no account fees, $0 commission trades, and no minimums to open an account, we can help your money go further.",
                      "Get easy-to-use tools and the latest professional insights from our team of specialists.",
                    ][i]
                  }
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#e0f3ff] p-8 rounded-md text-center">
            <Link to="/Second"><h2 className="text-2xl font-bold text-[#1a1a1a] mb-2">
              Get your retirement score in 60 seconds
            </h2></Link> 
            <p className="text-[#444] max-w-2xl mx-auto mb-4">
              Knowing where you stand is crucial. Use this tool to see how
              prepared you are for retirement, and what steps you may need to
              work on.
            </p>
             <Link to="/Second"><button className="inline-block bg-[#00529b] text-white px-6 py-2 rounded hover:bg-[#004080] transition-colors active:scale-75 transition-transform cursor-pointer">
              Get your score now
            </button></Link> 
          </div>
        </div>
      </div>

      {/* Investment Advisory Section */}
      <div className="bg-white py-12 px-4 md:px-20 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <Link to="/Second"><h2 className="text-3xl font-bold text-[#1a1a1a] mb-10">
            Investment advisory offerings to help fit your needs
          </h2></Link> 
          <div className="grid gap-8 md:grid-cols-2">
            <div className="p-6 bg-[#f9f9f9] rounded shadow-sm">
             <Link to="/Second"> <h3 className="text-xl font-semibold text-[#00529b] mb-2">
                Digital investing &amp; advice
              </h3></Link> 
              <p className="text-[#444] text-sm">
                Get professional investment management with our low-cost robo
                advisor solutions, from digital-only investing to a hybrid robo
                service with access to advisors when needed.
              </p>
            </div>
            <div className="p-6 bg-[#f9f9f9] rounded shadow-sm">
           <Link to="/Second"><h3 className="text-xl font-semibold text-[#00529b] mb-2">
                Wealth Management
                <span className="block text-sm text-[#888] font-normal">
                  Through Fidelity<sup>®</sup> Wealth Services
                </span>
              </h3></Link> 
              <p className="text-[#444] text-sm">
                Collaborate with a dedicated advisor who will work with you and
                for you, providing clear recommendations designed to help you
                grow and protect your wealth.*
              </p>
            </div>
          </div>

          <div className="overflow-x-auto mt-10 px-4 md:px-16">
            {/* Tab section */}
            <ul className="flex gap-6 mb-6 text-sm font-medium">
              <Link to="/Second"><li className="cursor-pointer hover:text-amber-500 transition-transform active:scale-75">
                Value
              </li></Link>
               <Link to="/Second"><li className="bg-amber-300 text-white px-4 py-2 rounded-md shadow hover:bg-amber-400 cursor-pointer transition-transform active:scale-75">
                Tools & Guidance
              </li></Link>
               <Link to="/Second"><li className="bg-amber-200 text-gray-900 px-4 py-2 rounded-md shadow hover:bg-amber-300 cursor-pointer transition-transform active:scale-75">
                Service
              </li></Link>
            </ul>

            {/* Comparison Table */}
            <div className="w-full overflow-auto rounded-lg shadow-lg border border-gray-200">
              <table className="min-w-full bg-white">
                <thead>
                  <tr className="bg-gray-100 text-left text-sm text-gray-600">
                    <th className="p-4 font-medium"></th>
                    {["Fidelity", "TD Ameritrade", "Schwab", "Vanguard"].map(
                      (name, idx) => (
                        <th
                          key={idx}
                          className="p-4 font-semibold text-gray-900"
                        >
                          {name}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody className="text-gray-700 text-sm">
                  <tr className="border-t hover:bg-gray-50">
                    <td className="p-4 font-medium">
                      <span className="transition-transform inline-block cursor-pointer hover:scale-105">
                        ZERO expense ratio index funds*
                      </span>
                    </td>
                    <td className="p-4 bg-green-100 text-green-700 font-bold">
                      Yes
                    </td>
                    <td className="p-4">No</td>
                    <td className="p-4">No</td>
                    <td className="p-4">No</td>
                  </tr>
                  <tr className="border-t hover:bg-gray-50">
                    <td className="p-4">
                      <p
                        className="text-pink-600 hover:underline"
                      >
                        Lowest published margin rates‡
                      </p>
                    </td>
                    <td className="p-4 text-green-700 font-bold">4.00%</td>
                    <td className="p-4">7.50%</td>
                    <td className="p-4">6.575%</td>
                    <td className="p-4">4.75%</td>
                  </tr>
                  <tr className="border-t hover:bg-gray-50">
                    <td className="p-4">
                      <p
                        className="text-blue-600 hover:underline"
                      >
                        In-depth research from 20+ independent providers
                      </p>
                    </td>
                    <td className=" p-4 bg-green-100 text-green-700 font-bold">Yes</td>
                    <td className="p-4">No</td>
                    <td className="p-4">No</td>
                    <td className="p-4">No</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
            <div className="bg-white p-6 rounded shadow">
            <Link to='/Second'> <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Barron's
              </h3></Link> 
              <div className="w-12 h-1 bg-gray-700 mx-auto mb-2"></div>
              <p className="text-gray-600">
                Rated #1
                <br />
                Overall Best Online Broker
                <br />
                <b>2020</b>
              </p>
            </div>
            <div className="bg-white p-6 rounded shadow">
             <Link to='/Second'> <img
                src={img2}
                alt="Investors Business Daily"
                className="mx-auto h-16 mb-2"
              /></Link>
              <p className="text-gray-600">
                Rated #1
                <br />
                Overall Best Online Broker
                <br />
                <b>2020</b>
              </p>
            </div>
            <div className="bg-white p-6 rounded shadow">
             <Link to='/Second'><img
                src={img3}
                alt="StockBrokers.com"
                className="mx-auto h-16 mb-2"
              /></Link> 
              <p className="text-gray-600">
                Rated #1 for
                <br />
                Order Execution • Research
                <br />
                <b>2020</b>
              </p>
            </div>
          </div>

          {/* Help Section */}
          <div className="mt-20">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold text-gray-900">
                Whatever you're investing for, we can help
              </h2>
              <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
                Whether you need a trading account, or a Rollover, Traditional,
                or Roth IRA—it only takes a few minutes to open an account.
              </p>
              <Link to='/Second'><button className="mt-4 bg-blue-700 text-white py-2 px-6 rounded font-medium hover:bg-blue-800 transition-transform active:scale-75">
                Open an Account
              </button></Link> 
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center">
              <img
                src={img4}
                alt="Fidelity Mobile Reviews"
                className="w-60"
              />

              <div className="flex-1">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  Learn more about our highly rated accounts
                </h2>
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    "Trading with our Brokerage Account",
                    "Saving for retirement with our Rollover IRA",
                    "Simplifying with our Cash Management Account",
                  ].map((title, idx) => (
                    <div key={idx} className="bg-white p-4 rounded shadow">
                      <a
                        href="second.html"
                        className="block text-blue-600 font-medium hover:underline mb-2"
                      >
                        {title}
                      </a>
                      <div className="text-yellow-400 text-lg">★★★★☆</div>
                      <div className="text-sm text-gray-600">
                        {idx === 2 ? "4.1 Stars" : "4.3 Stars"}
                      </div>
                    </div>
                  ))}
                </div>
                <a
                  href="second.html"
                  className="inline-block mt-4 text-blue-600 hover:underline"
                >
                  See ratings for all products and services
                </a>
              </div>
            </div>
          </div>

          {/* Expert Articles */}
          <div className="mt-20 bg-white p-8 rounded shadow flex flex-col md:flex-row gap-8">
            <div className="flex-1">
              <h2 className="text-xl font-bold mb-4">
                Get insights from our experts
              </h2>
              {[
                {
                  title: "Reasons to save for college",
                  desc: "Long-range planning is hard during a pandemic, but you don't want to miss out.",
                },
                {
                  title: "5 steps to an estate plan",
                  desc: "See ways to help you save on taxes and protect your assets and privacy.",
                },
                {
                  title: "Prepare for emergencies",
                  desc: "Learn how to build a safety net to help protect yourself and your loved ones.",
                },
              ].map((item, idx) => (
                <div key={idx} className="mb-4">
                  <p
                    className={`block font-medium ${
                      idx > 0 ? "text-pink-600" : "text-blue-600"
                    } hover:underline`}
                  >
                    {item.title}
                  </p>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              ))}
              <p
                className="text-blue-700 font-medium hover:underline"
              >
                See all{" "}
                <i>
                  Fidelity Viewpoints<sup>®</sup>
                </i>{" "}
                articles
              </p>
            </div>

            <div className="w-full md:w-96">
              <div className="font-semibold text-lg mb-2">
                Sign up for{" "}
                <i>
                  Fidelity Viewpoints<sup>®</sup>
                </i>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Get a weekly email of our pros' current thinking about financial
                markets, investing strategies, and personal finance.
              </p>
              <form className="flex flex-col gap-2">
                <input
                  type="text"
                  placeholder="First Name"
                  className="p-2 border border-gray-300 rounded"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="p-2 border border-gray-300 rounded"
                />
                <input
                  type="email"
                  required
                  placeholder="Email"
                  className="p-2 border border-gray-300 rounded"
                />
                <button
                  type="submit"
                  className="bg-blue-700 text-white py-2 px-4 rounded hover:bg-blue-800 transition-transform active:scale-75"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Help Center */}
          <div className="mt-20 text-center">
            <h2 className="text-2xl font-bold text-gray-900">
              We're here to help—however and whenever you need it
            </h2>
            <p className="text-gray-600 mt-2 max-w-xl mx-auto">
              No matter what financial questions you have, we're here to work
              with you on your terms.
            </p>
            <div className="mt-8 grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: (
                    <svg width="38" height="48" viewBox="0 0 38 48" fill="none">
                      <rect
                        x="6"
                        y="4"
                        width="26"
                        height="40"
                        rx="3"
                        stroke="#222"
                        strokeWidth="2"
                      />
                      <rect
                        x="13"
                        y="39"
                        width="12"
                        height="3"
                        rx="1.5"
                        fill="#222"
                      />
                    </svg>
                  ),
                  label: (
                    <>
                      Questions?
                      <br />
                      <b>+1-803-762-4528</b>
                    </>
                  ),
                },
                {
                  icon: (
                    <svg width="48" height="40" viewBox="0 0 48 40" fill="none">
                      <ellips
                        cx="24"
                        cy="16"
                        rx="18"
                        ry="12"
                        stroke="#888"
                        strokeWidth="2"
                      />
                      <ellipse cx="24" cy="16" rx="8" ry="6" fill="#ccc" />
                      <ellipse cx="24" cy="16" rx="2.5" ry="2" fill="#888" />
                      <path
                        d="M12 32c0-2.209 7.163-4 16-4s16 1.791 16 4v4H12v-4z"
                        fill="#fff"
                        stroke="#888"
                        strokeWidth="2"
                      />
                    </svg>
                  ),
                  label: (
                    <>
                      Chat with a<br />
                      representative
                    </>
                  ),
                },
                {
                  icon: (
                    <svg width="38" height="48" viewBox="0 0 38 48" fill="none">
                      <rect x="10" y="18" width="18" height="24" fill="#888" />
                      <rect x="14" y="24" width="2" height="4" fill="#222" />
                      <rect x="18" y="24" width="2" height="4" fill="#222" />
                      <rect x="22" y="24" width="2" height="4" fill="#222" />
                      <rect x="14" y="30" width="2" height="4" fill="#222" />
                      <rect x="18" y="30" width="2" height="4" fill="#222" />
                      <rect x="22" y="30" width="2" height="4" fill="#222" />
                    </svg>
                  ),
                  label: (
                    <>
                      Find an Investor
                      <br />
                      Center
                    </>
                  ),
                },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className="mb-2">{item.icon}</div>
                  <div className="text-sm text-gray-800 leading-tight">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Additional sections can be added here */}
    </>
  );
};

export default FidelitySections;
