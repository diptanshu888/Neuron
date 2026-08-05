import React, { useState, useContext } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import { api } from "../../api/axios";
import toast from "react-hot-toast";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { user, setUser, loading } = useContext(AppContext);

  const [isOpen, setIsOpen] = useState(false);

  if (loading) return <>Loading...</>;

  const handleLogout = async () => {
    try {
      const response = await api.post("/auth/logout");
      setUser(null);
      navigate("/");
      toast.success(response.data.message);
      setIsOpen(false);
    } catch (err) {
      console.log(err.response?.data);
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="flex items-center justify-between bg-gray-200 px-2 py-4 mb-5 border-b border-b-gray-400">

      <NavLink to="/" className="flex items-center gap-2">
        <img className="max-h-6 sm:max-h-8" src="/favicon.svg" alt="" />
        <h1 className="text-xl sm:text-2xl font-bold">
          Neuron
        </h1>
      </NavLink>

      <nav>

        {/* ---------------- Mobile ---------------- */}

        <div className="md:hidden relative group py-2">

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-2xl"
          >
            &#9776;
          </button>

          <div
            className={`absolute right-0 top-full pt-4 z-20 ${isOpen ? "block" : "hidden"
              }`}
          >
            <div className="min-w-48 rounded bg-stone-200 p-4 flex flex-col gap-4">

              <NavLink
                to="/notes"
                onClick={() => setIsOpen(false)}
              >
                All Notes
              </NavLink>

              <NavLink
                to="/note/new"
                onClick={(e) => {
                  if (!user) {
                    e.preventDefault();
                    navigate("/user/login", {
                      state: { from: "/note/new" },
                    });
                    toast.error("Login to upload notes");
                  }
                  setIsOpen(false);
                }}
              >
                Upload Note
              </NavLink>

              {!user && (
                <>
                  <NavLink
                    to="/user/login"
                    state={{ from: location.pathname }}
                  >
                    Login
                  </NavLink>

                  <NavLink
                    to="/user/signup"
                    state={{ from: location.pathname }}
                  >
                    Signup
                  </NavLink>
                </>
              )}

              {user && (
                <>
                  <NavLink
                    to="/user/profile"
                    onClick={() => setIsOpen(false)}
                  >
                    My Profile
                  </NavLink>

                  <NavLink
                    to="/my-notes"
                    onClick={() => setIsOpen(false)}
                  >
                    My Notes
                  </NavLink>

                  <NavLink
                    to="/my-purchases"
                    onClick={() => setIsOpen(false)}
                  >
                    Purchased Notes
                  </NavLink>

                  {user?.role === "ADMIN" && (
                    <NavLink
                      to="/admin"
                      onClick={() => setIsOpen(false)}
                    >
                      Dashboard
                    </NavLink>
                  )}

                  <button
                    onClick={handleLogout}
                    className="text-left"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* ---------------- Desktop ---------------- */}

        <ul className="hidden md:flex items-center gap-6 font-medium">

          <li>
            <NavLink
              to="/notes"
              className={({ isActive }) =>
                isActive
                  ? "text-black font-bold border-b-2 border-black"
                  : "text-gray-700"
              }
            >
              Notes
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/note/new"
              onClick={(e) => {
                if (!user) {
                  e.preventDefault();
                  navigate("/user/login", {
                    state: { from: "/note/new" },
                  });
                  toast.error("Login to upload notes");
                }
              }}
              className={({ isActive }) =>
                isActive
                  ? "text-black font-bold border-b-2 border-black"
                  : "text-gray-700"
              }
            >
              Upload
            </NavLink>
          </li>

          <li>
            {user ? (
              <div className="relative group">

                <button>
                  {user.name} &#9662;
                </button>

                <div className="absolute right-0 top-0 pt-14 hidden group-hover:block z-20">

                  <div className="min-w-48 rounded bg-stone-200 p-4 flex flex-col gap-4">

                    <NavLink to="/user/profile" className="hover:text-black cursor-pointer border-gray-300 hover:border-2">
                      My Profile
                    </NavLink>

                    <NavLink to="/my-notes" className="hover:text-black cursor-pointer border-gray-300 hover:border-2">
                      My Notes
                    </NavLink>

                    <NavLink to="/my-purchases" className="hover:text-black cursor-pointer border-gray-300 hover:border-2">
                      Purchased Notes
                    </NavLink>

                    {user?.role === "ADMIN" && (
                      <NavLink to="/admin" className="hover:text-black cursor-pointer border-gray-300 hover:border-2">
                        Dashboard
                      </NavLink>
                    )}

                    <button
                      onClick={handleLogout}
                      className="text-left hover:text-black cursor-pointer border-gray-300 hover:border-2"
                    >
                      Logout
                    </button>

                  </div>

                </div>

              </div>
            ) : (
              <div className="flex items-center gap-3">

                <NavLink
                  to="/user/login"
                  state={{ from: location.pathname }}
                  className="text-gray-700 hover:text-black transition"
                >
                  Login
                </NavLink>

                <NavLink
                  to="/user/signup"
                  state={{ from: location.pathname }}
                  className="bg-black text-white px-3 py-2 rounded-xl hover:bg-gray-700 transition"
                >
                  SignUp
                </NavLink>

              </div>
            )}
          </li>

        </ul>

      </nav>

    </div>
  );
};

export default Navbar;