import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">

      <div className="text-center max-w-2xl">

        <h1 className="text-8xl md:text-9xl font-bold text-slate-900">
          404
        </h1>

        <h2 className="mt-6 text-3xl md:text-4xl font-semibold text-gray-900">
          Page Not Found
        </h2>

        <p className="mt-5 text-lg text-gray-600 leading-8">
          Sorry, the page you're looking for doesn't exist or may have been
          moved.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">

          <Link
            to="/"
            className="bg-slate-900 text-white px-8 py-3 rounded-lg hover:bg-slate-800 transition"
          >
            Go to Home
          </Link>

          <Link
            to="/notes"
            className="border border-slate-900 text-slate-900 px-8 py-3 rounded-lg hover:bg-slate-100 transition"
          >
            Browse Notes
          </Link>

        </div>

      </div>

    </div>
  );
};

export default NotFound;