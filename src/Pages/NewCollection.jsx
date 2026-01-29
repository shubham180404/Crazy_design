import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function NewCollection() {
  const { addToCart, cartItems } = useCart();
  const [selectedImage, setSelectedImage] = useState(null);
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      name: "Black Jacket",
      price: "₹1,399",
      tag: "BEST SELLER",
      image:
        "https://raejeans.com/cdn/shop/products/H9487729f74c440f58ff46da209ecc3835_clipped_rev_2.jpg?v=1692246649",
    },
    {
      id: 2,
      name: "Flannel Shirt",
      price: "₹1,199",
      tag: "NEW",
      image:
        "https://i.pinimg.com/1200x/b9/af/ae/b9afaee91057cff1bf7b7ead17368b2c.jpg",
    },
    {
      id: 3,
      name: "Designer Shirt",
      price: "₹999",
      tag: "LIMITED",
      image:
        "https://img.fantaskycdn.com/14ee0cbe5717c8fa117b88a6c4dcabc3_900x.jpeg",
    },
    {
      id: 4,
      name: "Checked Shirt",
      price: "₹1,199",
      tag: "HOT",
      image:
        "https://i.pinimg.com/1200x/c7/de/0d/c7de0d811bc523f4cd85a18bead52b85.jpg",
    },
    {
      id: 5,
      name: "Zipper T-Shirt",
      price: "₹699",
      tag: "TRENDING",
      image:
        "https://i.pinimg.com/1200x/68/5b/21/685b21a84d67fcad17db13a967e37af1.jpg",
    },
    {
      id: 6,
      name: "Two Pockets Shirt",
      price: "₹1,299",
      tag: "PREMIUM",
      image:
        "https://i.pinimg.com/1200x/a2/7d/d8/a27dd8e322e6259614ed475fd682c71a.jpg",
    },
  ];

  return (
    <section className="min-h-screen bg-[#0f172a] text-white px-6 pt-32 pb-20">
      {/* VIEW CART BUTTON */}
      <button
        onClick={() => navigate("/cart")}
        className="fixed top-28 right-6 z-40 bg-rose-500 px-5 py-2 rounded-full font-medium flex items-center gap-2 shadow-lg hover:scale-[0.9] transition">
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
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-widest mb-4">
          NEW <span className="text-rose-500">COLLECTION</span>
        </h1>

        <p className="mt-4 max-w-2xl text-gray-400 mb-12">
          Bold designs. Premium fabric. Built for those who don’t follow trends
          — they create them.
        </p>

        <div className="grid gap-7 sm:grid-cols-2 md:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-rose-500 transition">
              {/* IMAGE */}
              <div
                className="aspect-[3/4] overflow-hidden cursor-pointer"
                onClick={() => setSelectedImage(product.image)}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>

              {/* INFO */}
              <div className="p-5">
                <h3 className="text-lg font-semibold tracking-wide">
                  {product.name}
                </h3>

                <div className="flex justify-between items-center mt-4">
                  <span className="text-rose-500 text-lg font-bold">
                    {product.price}
                  </span>

                  <button
                    onClick={() => addToCart(product)}
                    className="text-sm px-4 py-1 border border-white/20 rounded-full hover:border-rose-500 hover:text-rose-500 
                    hover:scale-[0.9] transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* IMAGE PREVIEW */}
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
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
