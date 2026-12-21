import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#141414] text-[#f6f3ec] border-t border-black/10">
      <div className="max-w-7xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <h2 className="text-2xl font-display font-extrabold tracking-wider">
            CRAZY <span className="text-[#ff4d42]">DESIGN</span>
          </h2>
          <p className="mt-4 text-sm text-gray-400 leading-relaxed">
            Not just clothing — It’s an attitude. Tailored heavyweight streetwear
            and custom garments crafted in India.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Explore</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>
              <Link className="hover:text-white" to="/shop">
                Shop Collection
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" to="/newCollection">
                New Drops
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" to="/studio">
                Custom Studio
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" to="/track">
                Track Order
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>
              <Link className="hover:text-white" to="/about">
                About Us
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" to="/admin">
                Admin Dashboard
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" to="/privacypolicy">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" to="/termsandcondition">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-5">Connect</h3>
          <div className="flex gap-3">
            <a
              href="https://www.instagram.com/shubham_.shah_/"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full border border-white/15 hover:bg-[#c8372d] hover:border-[#c8372d] transition"
            >
              <FaInstagram />
            </a>
            <a
              href="https://wa.me/916354278060"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full border border-white/15 hover:bg-[#c8372d] hover:border-[#c8372d] transition"
            >
              <FaFacebook />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-sm text-gray-400 flex justify-between items-center max-w-7xl mx-auto px-6">
        <span>© {new Date().getFullYear()} Crazy Design Studio.</span>
        <span>All rights reserved.</span>
      </div>
    </footer>
  );
}
