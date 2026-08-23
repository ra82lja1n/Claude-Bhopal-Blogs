import { Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  PenLine,
  Menu,
  X,
  User,
  LogOut,
} from "lucide-react";
import { useState } from "react";

import { getUser, logout } from "../api/auth";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const user = getUser();

  const handleLogout = () => {
    logout();

    setOpen(false);

    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-stone-200 bg-[#faf9f6]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">

        {/* LOGO */}
        <Link
          to="/"
          className="flex items-center gap-2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-900 text-white">
            <MapPin size={18} />
          </div>

          <span className="text-xl font-bold tracking-tight">
            Bhopal Blogs
          </span>
        </Link>

        {/* DESKTOP */}
        <div className="hidden items-center gap-8 md:flex">

          <Link
            to="/"
            className="text-sm font-medium hover:text-stone-500"
          >
            Home
          </Link>

          <Link
            to="/explore"
            className="text-sm font-medium hover:text-stone-500"
          >
            Explore
          </Link>

          {user ? (
            <>
              <Link
                to={`/profile/${user._id}`}
                className="flex items-center gap-2 text-sm font-medium hover:text-stone-500"
              >
                <User size={17} />

                {user.name}
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-red-600"
              >
                <LogOut size={16} />

                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="text-sm font-medium hover:text-stone-500"
            >
              Login
            </Link>
          )}

          <Link
            to="/create"
            className="flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-stone-700"
          >
            <PenLine size={16} />

            Share Story
          </Link>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 hover:bg-stone-200 md:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="border-t border-stone-200 px-5 py-5 md:hidden">

          <div className="flex flex-col gap-4">

            <Link
              to="/"
              onClick={() => setOpen(false)}
            >
              Home
            </Link>

            <Link
              to="/explore"
              onClick={() => setOpen(false)}
            >
              Explore
            </Link>

            {user ? (
              <>
                <Link
                  to={`/profile/${user._id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2"
                >
                  <User size={17} />
                  {user.name}
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-left text-red-600"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setOpen(false)}
              >
                Login
              </Link>
            )}

            <Link
              to="/create"
              onClick={() => setOpen(false)}
              className="rounded-full bg-stone-900 px-5 py-3 text-center font-semibold text-white"
            >
              Share Story
            </Link>

          </div>

        </div>
      )}
    </nav>
  );
};

export default Navbar;