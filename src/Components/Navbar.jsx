import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="flex justify-between items-center px-6 py-4">
          {/* LOGO */}
          <h2 className="font-bold text-1xl tracking-widest">
            CRAZY <span className="text-rose-500 text-2xl">DESIGN</span>
          </h2>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex gap-8">
            <Link to="/" className="text-rose-500 hover:scale-[1.1] ">
              Home
            </Link>
            <Link to="/shop" className="hover:text-rose-500 hover:scale-[1.1]">
              Shop
            </Link>
            <Link
              to="/NewCollection"
              className="hover:text-rose-500 hover:scale-[1.1]">
              NewCollection
            </Link>

            <Link to="/about" className="hover:text-rose-500 hover:scale-[1.1]">
              About
            </Link>
            <Link
              to="/contact"
              className="hover:text-rose-500 hover:scale-[1.1]">
              Contact
            </Link>
          </div>

          {/* HAMBURGER */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-1 cursor-pointer">
            <span className="w-6 h-[2px] bg-white"></span>
            <span className="w-6 h-[2px] bg-white"></span>
            <span className="w-6 h-[2px] bg-white"></span>
          </button>
        </div>
      </nav>

      {/* OVERLAY */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300
          ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}
      />

      {/* SLIDE MENU (LEFT → RIGHT) */}

      <div
        className={`fixed top-0 left-0 h-full w-64 bg-black z-50 transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="p-6 flex flex-col gap-6 text-white">
          {/* CLOSE BUTTON */}
          <button
            onClick={() => setOpen(false)}
            className="self-end text-gray-400 hover:text-white">
            ✕
          </button>

          <h2 className="block font-bold text-3xl tracking-widest">
            CRAZY
            <span className="block text-rose-500 text-2xl ml-9">DESIGN</span>
          </h2>
          <div className="mt-4 w-full bg-white/20 h-[1px]"></div>
          <Link
            onClick={() => setOpen(false)}
            to="/"
            className="text-rose-500 border-l-2 pl-2 hover:border-white border-transparent hover:translate-x-2 transition all">
            Home
          </Link>
          <Link
            onClick={() => setOpen(false)}
            to="/shop"
            className="hover:text-rose-500 border-l-2  hover:border-white border-transparent pl-2 hover:translate-x-2 transition all ">
            Shop
          </Link>
          <Link
            onClick={() => setOpen(false)}
            to="/NewCollection"
            className="hover:text-rose-500 border-l-2  hover:border-white border-transparent pl-2 hover:translate-x-2 transition all ">
            NewCollection
          </Link>

          <Link
            onClick={() => setOpen(false)}
            to="/about"
            className="hover:text-rose-500 border-l-2  hover:border-white border-transparent pl-2 hover:translate-x-2 transition all ">
            About
          </Link>
          <Link
            onClick={() => setOpen(false)}
            to="/contact"
            className="hover:text-rose-500 border-l-2  hover:border-white border-transparent pl-2 hover:translate-x-2 transition all ">
            Contact
          </Link>
        </div>
      </div>
    </>
  );
}
