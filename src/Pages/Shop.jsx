import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Shop() {
  const [selectedImage, setSelectedImage] = useState(null);
  const { addToCart, cartItems } = useCart();
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      name: "Street Shirt",
      price: "₹1,299",
      image:
        "https://i.pinimg.com/1200x/b6/af/96/b6af96b05fd3ab1c66c53277c8c016c1.jpg",
    },
    {
      id: 2,
      name: "Premium Brown",
      price: "₹1,199",
      image:
        "https://i.pinimg.com/736x/45/2a/79/452a7931329b004bc8f5b290bc1c2aed.jpg",
    },
    {
      id: 3,
      name: "Premium Shirt",
      price: "₹1,499",
      image:
        "https://i.pinimg.com/736x/2b/46/66/2b4666b4cdb78d4a7e29854b000ba55f.jpg",
    },
    {
      id: 4,
      name: "Denim Jacket",
      price: "₹1,399",
      image:
        "https://i.pinimg.com/1200x/05/9f/0f/059f0fc25247f6e545ed713686b501d6.jpg",
    },
    {
      id: 5,
      name: "Zipper T-shirt",
      price: "₹999",
      image:
        "https://i.pinimg.com/736x/60/e0/75/60e075920f86f2ef3b56c84a177a78ae.jpg",
    },
    {
      id: 6,
      name: "Leather Jacket",
      price: "₹1,299",
      image:
        "https://i.pinimg.com/736x/f0/c6/07/f0c607ba6bfacc57bf275a5c474f05bf.jpg",
    },
  ];

  return (
    <section className="min-h-screen bg-[#0f172a] text-white px-6 pt-32 pb-20">
      {/* VIEW CART BUTTON */}
      <button
        onClick={() => navigate("/cart")}
        className="fixed top-28 right-6 z-40 bg-rose-500 px-5 py-2 rounded-full font-medium flex items-center gap-2 shadow-lg cursor-pointer hover:scale-[0.9] transition">
        🛒 View Cart
        {cartItems.length > 0 && (
          <span className="bg-black text-white px-2 rounded-full text-sm">
            {cartItems.length}
          </span>
        )}
      </button>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold tracking-widest mb-4">
          SHOP <span className="text-rose-500">CRAZY DESIGN</span>
        </h1>

        <p className="text-gray-400 max-w-xl mb-12">
          Explore our premium streetwear collection crafted for bold minds.
        </p>

        {/* PRODUCTS */}
        <div className="grid gap-7 sm:grid-cols-2 md:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-black/40 border border-white/10 rounded-xl overflow-hidden hover:border-rose-500 transition">
              {/* IMAGE CLICK */}
              <div
                className="aspect-[3/4] overflow-hidden cursor-pointer"
                onClick={() => setSelectedImage(product.image)}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-4">
                <h3 className="font-semibold">{product.name}</h3>
                <p className="text-sm text-gray-400 mt-1">Premium streetwear</p>

                <div className="flex justify-between items-center mt-3">
                  <span className="text-rose-500 font-bold">
                    {product.price}
                  </span>

                  <button
                    onClick={() => addToCart(product)}
                    className="text-sm px-4 py-1 border border-white/20 rounded-full hover:border-rose-500 hover:text-rose-500 hover:scale-[0.9] cursor-pointer transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* IMAGE PREVIEW MODAL */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}>
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-3xl text-white hover:text-rose-500">
              ✕
            </button>

            <motion.img
              src={selectedImage}
              className="max-h-[90vh] max-w-[90vw] rounded-xl shadow-2xl"
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
