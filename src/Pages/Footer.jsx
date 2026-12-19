import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-widest">
            CRAZY <span className="text-rose-500">DESIGN</span>
          </h2>
          <p className="mt-4 text-sm text-gray-400">
            Not just clothing — It’s an attitude. Premium streetwear made for
            bold minds.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Explore</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>
              <Link className="hover:text-rose-500" to="/shop">
                Shop Collection
              </Link>
            </li>
            <li>
              <Link className="hover:text-rose-500" to="/newCollection">
                New Drops
              </Link>
            </li>
            <li>
              <Link className="hover:text-rose-500" to="/studio">
                Custom Studio
              </Link>
            </li>
            <li>
              <Link className="hover:text-rose-500" to="/track">
                Track Order
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>
              <Link className="hover:text-rose-500" to="/about">
                About Us
              </Link>
            </li>
            <li>
              <Link className="hover:text-rose-500" to="/admin">
                Admin Dashboard
              </Link>
            </li>
            <li>
              <Link className="hover:text-rose-500" to="/privacypolicy">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link className="hover:text-rose-500" to="/termsandcondition">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-5">Follow Us</h3>
          <div className="flex gap-3">
            <a
              href="https://www.instagram.com/shubham_.shah_/"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full border border-white/10 hover:bg-rose-500 hover:text-white transition"
            >
              <FaInstagram />
            </a>
            <a
              href="https://wa.me/916354278060"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full border border-white/10 hover:bg-rose-500 hover:text-white transition"
            >
              <FaFacebook />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-sm text-gray-500 flex justify-between items-center max-w-7xl mx-auto px-6">
        <span>© {new Date().getFullYear()} Crazy Design.</span>
        <span>All rights reserved.</span>
      </div>
    </footer>
  );
}
