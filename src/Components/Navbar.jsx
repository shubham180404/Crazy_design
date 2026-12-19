import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useStore } from "../context/StoreContext";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/newCollection", label: "New Drops" },
  { to: "/studio", label: "Custom Studio" },
  { to: "/track", label: "Track Order" },
  { to: "/admin", label: "Admin" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { cartCount } = useCart();
  const { wishlist } = useStore();

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <Link to="/" className="font-bold text-xl tracking-widest">
            CRAZY <span className="text-rose-500 text-2xl">DESIGN</span>
          </Link>

          <div className="hidden lg:flex items-center gap-6 text-sm">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `transition hover:text-rose-500 ${
                    isActive ? "text-rose-500 font-semibold" : "text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <Link
              to="/shop"
              title="Saved Wishlist"
              className="px-3 py-1.5 rounded-full border border-white/15 hover:border-rose-500 transition text-xs font-medium"
            >
              ♥ {wishlist.length}
            </Link>

            <Link
              to="/cart"
              className="relative px-4 py-1.5 rounded-full border border-white/20 hover:border-rose-500 transition text-sm font-medium flex items-center gap-2"
            >
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="bg-rose-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          <div className="lg:hidden flex items-center gap-4">
            <Link to="/cart" className="text-sm font-medium text-rose-500">
              Cart ({cartCount})
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="flex flex-col gap-1 cursor-pointer"
              aria-label="Toggle menu"
            >
              <span className="w-6 h-[2px] bg-white"></span>
              <span className="w-6 h-[2px] bg-white"></span>
              <span className="w-6 h-[2px] bg-white"></span>
            </button>
          </div>
        </div>
      </nav>

      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      <div
        className={`fixed top-0 left-0 h-full w-64 bg-black z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 flex flex-col gap-5 text-white">
          <button
            onClick={() => setOpen(false)}
            className="self-end text-gray-400 hover:text-white"
          >
            ✕
          </button>

          <h2 className="block font-bold text-3xl tracking-widest">
            CRAZY
            <span className="block text-rose-500 text-2xl ml-9">DESIGN</span>
          </h2>
          <div className="mt-2 w-full bg-white/20 h-[1px]"></div>

          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              onClick={() => setOpen(false)}
              to={item.to}
              className={({ isActive }) =>
                `border-l-2 pl-2 transition-all hover:translate-x-2 hover:border-white ${
                  isActive
                    ? "text-rose-500 border-rose-500 font-semibold"
                    : "border-transparent hover:text-rose-500"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
}
