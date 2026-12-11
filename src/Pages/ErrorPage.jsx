import React from "react";
import { Link, useNavigate } from "react-router-dom";

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center px-4 py-10">
      <div className="max-w-2xl w-full text-center">
        {/* Airplane Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-blue-500/10 border border-blue-400/20 p-6 rounded-full">
            <span className="text-6xl">✈️</span>
          </div>
        </div>

        {/* Error Number */}
        <h1 className="text-8xl md:text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
          404
        </h1>

        {/* Error Message */}
        <h2 className="text-2xl md:text-4xl font-bold text-white mt-4">
          Oops! Flight Not Found
        </h2>

        <p className="text-slate-400 mt-4 text-base md:text-lg max-w-lg mx-auto leading-relaxed">
          Looks like you've taken a wrong turn. The page you're looking for may
          have been moved, deleted, or never existed.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
          <Link
            to="/"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-blue-600/20 transition duration-300"
          >
            🏠 Back to Home
          </Link>

          <button
            onClick={() => navigate(-1)}
            className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-3 rounded-xl font-semibold transition duration-300"
          >
            ← Go Back
          </button>
        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-white/10 pt-6">
          <p className="text-slate-500 text-sm">✈️ Airline Booking System</p>
          <p className="text-slate-600 text-xs mt-2">
            © 2026 All Rights Reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
