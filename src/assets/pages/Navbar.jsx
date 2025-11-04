import React, { useState } from "react";
import { IoMdLogIn } from "react-icons/io";
import Login from "./Login";

const Navbar = () => {
  const [toggle, setToggle] = useState(false);

  const toggleFunction = () => {
    setToggle(!toggle);
  };

  return (
    <>
      <header className="text-gray-600 body-font bg-blue-500 sticky top-0 left-0 z-10">
        <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
          <a className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              className="w-10 h-10 text-white p-2 bg-indigo-500 rounded-full"
              viewBox="0 0 24 24"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <span className="ml-3 text-xl">Webpage</span>
          </a>
          <nav className="md:ml-auto md:mr-auto flex flex-wrap text-white items-center text-base justify-center">
            <a className="mr-5 hover:text-gray-900 cursor-pointer" href="#home">
              Home
            </a>
            <a
              className="mr-5 hover:text-gray-900 cursor-pointer"
              href="#services"
            >
              Services
            </a>
            <a
              className="mr-5 hover:text-gray-900 cursor-pointer"
              href="#contact"
            >
              Contact
            </a>
            <a
              className="mr-5 hover:text-gray-900 cursor-pointer"
              href="#testimonials"
            >
              Testimonials
            </a>
          </nav>
          <button
            onClick={toggleFunction}
            className="inline-flex gap-2 items-center bg-black text-white rounded-2xl border-0 py-1 px-3 focus:outline-none hover:border-2 cursor-pointer  text-base mt-4 md:mt-0"
          >
            <IoMdLogIn size={22} />
            Login
          </button>
        </div>
      </header>

      {toggle && (
        <div className="sticky top-20  bg-black z-20 left-0 w-full h-screen">
          <Login />
        </div>
      )}
    </>
  );
};

export default Navbar;
