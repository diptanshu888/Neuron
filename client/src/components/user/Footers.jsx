import React from "react";
import { Link } from "react-router-dom";

const Footers = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 w-full mt-auto sticky top-[100vh]">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo */}

          <div>

            <div className="flex items-center gap-3">

              <img
                src="/favicon2.svg"
                alt="Neuron Logo"
                className="h-10 w-10"
              />

              <h2 className="text-3xl font-bold text-white">
                Neuron
              </h2>

            </div>


            <p className="mt-4 text-sm leading-7">
              Buy. Sell. Learn Smarter.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm">

              <Link to="/" className="hover:text-white transition">
                Home
              </Link>

              <Link to="/notes" className="hover:text-white transition">
                Browse Notes
              </Link>

              <Link to="/my-notes" className="hover:text-white transition">
                Sell Notes
              </Link>

              <Link to="/about-us" className="hover:text-white transition">
                About us
              </Link>

              <Link to="/contact-us" className="hover:text-white transition">
                Contact us
              </Link>

            </div>

          </div>

          {/* Legal */}

          <div>

            <h3 className="text-lg font-semibold text-white mb-4">
              Legal
            </h3>

            <div className="flex flex-col gap-3 text-sm">

              <Link
                to="/privacy"
                className="hover:text-white transition"
              >
                Privacy Policy
              </Link>

              <Link
                to="/terms"
                className="hover:text-white transition"
              >
                Terms & Conditions
              </Link>

            </div>

          </div>

          {/* Connect */}

          <div>

            <h3 className="text-lg font-semibold text-white mb-4">
              Connect
            </h3>

            <div className="flex flex-col gap-3 text-sm">

              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/diptanshu888"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition"
                >
                  GitHub
                </a>
                <img src="github.svg" alt="" className="h-4 w-4" />
              </div>

              <div className="flex items-center gap-2">
                <a
                href="https://www.linkedin.com/in/diptanshu-kumar-shaw-448115325/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition"
              >
                LinkedIn
              </a>
                <img src="linkedin.svg" alt="" className="h-4 w-4" />
              </div>

              

            </div>

          </div>

        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">

          © {new Date().getFullYear()} Neuron. All rights reserved.

        </div>

      </div>

    </footer>
  );
};

export default Footers;