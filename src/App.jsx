import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Footer from "./Pages/Footer";
import Shop from "./Pages/Shop";
import Contact from "./Pages/Contact";
import NewCollection from "./Pages/NewCollection";
import PrivacyPolicy from "./Pages/PrivacyPolicy";
import TermsAndConditions from "./Pages/TermsAndCondition";
import Cart from "./Pages/Cart";
import CustomStudio from "./Pages/CustomStudio";
import TrackOrder from "./Pages/TrackOrder";
import Admin from "./Pages/Admin";

export default function App() {
  return (
    <div className="min-h-screen bg-[#f6f3ec] text-[#141414] flex flex-col">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/newCollection" element={<NewCollection />} />
          <Route path="/studio" element={<CustomStudio />} />
          <Route path="/track" element={<TrackOrder />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/privacypolicy" element={<PrivacyPolicy />} />
          <Route path="/termsandcondition" element={<TermsAndConditions />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
