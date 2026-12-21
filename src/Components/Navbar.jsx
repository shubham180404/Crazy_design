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
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#f6f3ec]/90 backdrop-blur-md border-b border-black/10 text-[#141414]">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <Link to="/" className="font-display font-extrabold text-xl tracking-wider">
            CRAZY <span className="text-[#c8372d]">DESIGN</span>
          </Link>

          <div className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `transition hover:text-[#c8372d] ${
                    isActive ? "text-[#c8372d] font-semibold" : "text-[#141414]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <Link
              to="/shop"
              title="Saved Wishlist"
              className="px-3 py-1.5 rounded-full border border-black/15 hover:border-[#c8372d] transition text-xs font-semibold bg-white"
            >
              ♥ {wishlist.length}
            </Link>

            <Link
              to="/cart"
              className="relative px-4 py-1.5 rounded-full bg-[#141414] text-white hover:bg-[#c8372d] transition text-sm font-medium flex items-center gap-2"
            >
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="bg-[#c8372d] text-white text-xs px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          <div className="lg:hidden flex items-center gap-4">
            <Link to="/cart" className="text-sm font-semibold text-[#c8372d]">
              Cart ({cartCount})
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="flex flex-col gap-1.5 cursor-pointer"
              aria-label="Toggle menu"
            >
              <span className="w-6 h-[2px] bg-[#141414]"></span>
              <span className="w-6 h-[2px] bg-[#141414]"></span>
              <span className="w-6 h-[2px] bg-[#141414]"></span>
            </button>
          </div>
        </div>
      </nav>

      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      <div
        className={`fixed top-0 left-0 h-full w-64 bg-[#f6f3ec] text-[#141414] z-50 transform transition-transform duration-300 border-r border-black/10 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 flex flex-col gap-5">
          <button
            onClick={() => setOpen(false)}
            className="self-end text-gray-500 hover:text-black"
          >
            ✕
          </button>

          <h2 className="block font-display font-extrabold text-2xl tracking-wider">
            CRAZY <span className="text-[#c8372d]">DESIGN</span>
          </h2>
          <div className="w-full bg-black/10 h-[1px]"></div>

          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              onClick={() => setOpen(false)}
              to={item.to}
              className={({ isActive }) =>
                `border-l-2 pl-3 transition-all hover:translate-x-1 ${
                  isActive
                    ? "text-[#c8372d] border-[#c8372d] font-semibold"
                    : "border-transparent hover:text-[#c8372d]"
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
