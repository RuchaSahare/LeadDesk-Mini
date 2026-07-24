import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const Navbar = () => {
  const [open, setOpen] =useState(false);

  const {
    axios,
    user,
    setUser,
    navigate,
  } = useAppContext();

  const logout = async () => {
    try {
      const { data } = await axios.post("/api/auth/logout");

      if (data.success) {
        toast.success("Logged out successfully");
      }
    } catch (error) {
      console.log(error);
    }

    // Always clear frontend user
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 py-4 border-b bg-white">

      {/* Logo */}
      <NavLink
        to="/"
        className="text-2xl font-bold text-blue-600"
      >
        LeadDesk Mini
      </NavLink>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8">

        <NavLink
          to="/"
          className="hover:text-blue-600"
        >
          Home
        </NavLink>

        {user && (
          <NavLink
            to="/admin"
            className="hover:text-blue-600"
          >
            Admin Dashboard
          </NavLink>
        )}

        {!user ? (
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700"
          >
            Login
          </button>
        ) : (
          <button
            onClick={logout}
            className="bg-red-500 text-white px-6 py-2 rounded-full hover:bg-red-600"
          >
            Logout
          </button>
        )}

      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-2xl"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col gap-4 p-6 md:hidden z-50">

          <NavLink
            to="/"
            onClick={() => setOpen(false)}
          >
            Home
          </NavLink>

          {user && (
            <NavLink
              to="/admin"
              onClick={() => setOpen(false)}
            >
              Admin Dashboard
            </NavLink>
          )}

          {!user ? (
            <button
              onClick={() => {
                setOpen(false);
                navigate("/login");
              }}
              className="bg-blue-600 text-white px-5 py-2 rounded-full"
            >
              Login
            </button>
          ) : (
            <button
              onClick={() => {
                setOpen(false);
                logout();
              }}
              className="bg-red-500 text-white px-5 py-2 rounded-full"
            >
              Logout
            </button>
          )}

        </div>
      )}

    </nav>
  );
};

export default Navbar;