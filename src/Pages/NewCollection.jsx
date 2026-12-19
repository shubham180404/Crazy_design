import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { formatINR, useStore } from "../context/StoreContext";
import { useNavigate } from "react-router-dom";

const SIZES = ["S", "M", "L", "XL"];

export default function NewCollection() {
  const { addToCart, cartCount } = useCart();
  const { products, wishlist, toggleWishlist } = useStore();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("M");
  const navigate = useNavigate();

  const newDrops = products.filter((p) => p.collection === "new");

  return (
    <section className="min-h-screen bg-[#0f172a] text-white px-6 pt-32 pb-20">
      <button
        onClick={() => navigate("/cart")}
        className="fixed bottom-6 left-6 z-40 bg-rose-500 px-5 py-2.5 rounded-full font-medium flex items-center gap-2 shadow-lg hover:bg-rose-600 transition cursor-pointer"
      >
        🛒 View Cart
        {cartCount > 0 && (
          <span className="bg-black text-white px-2 rounded-full text-sm">
            {cartCount}
          </span>
        )}
      </button>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-widest mb-4">
          NEW <span className="text-rose-500">COLLECTION</span>
        </h1>

        <p className="mt-4 max-w-2xl text-gray-400 mb-12">
          Bold designs. Premium fabric. Built for those who don’t follow trends
          — they create them.
        </p>

        <div className="grid gap-7 sm:grid-cols-2 md:grid-cols-3">
          {newDrops.map((product) => {
            const isSaved = wishlist.includes(product.id);
            return (
              <div
                key={product.id}
                className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-rose-500 transition flex flex-col"
              >
                <div
                  className="aspect-[3/4] overflow-hidden cursor-pointer relative"
                  onClick={() => {
                    setSelectedSize("M");
                    setSelectedProduct(product);
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <span className="absolute top-3 left-3 bg-rose-500 text-white text-[11px] font-bold tracking-wider px-3 py-1 rounded-full">
                    {product.tag || "NEW"}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur border transition cursor-pointer ${
                      isSaved
                        ? "bg-rose-500 border-rose-500 text-white"
                        : "bg-black/60 border-white/20 text-white hover:border-rose-500"
                    }`}
                  >
                    {isSaved ? "♥" : "♡"}
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-semibold tracking-wide">
                      {product.name}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <span className="text-rose-500 text-lg font-bold">
                      {formatINR(product.price)}
                    </span>

                    <button
                      disabled={!product.inStock}
                      onClick={() => addToCart(product, "M")}
                      className="text-sm px-4 py-1.5 border border-white/20 rounded-full hover:border-rose-500 hover:bg-rose-500 hover:text-white transition cursor-pointer disabled:opacity-40"
                    >
                      {product.inStock ? "Add to Cart" : "Out of Stock"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0f172a] border border-white/15 rounded-2xl max-w-2xl w-full overflow-hidden grid md:grid-cols-2 shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/60 text-white hover:text-rose-500 cursor-pointer"
              >
                ✕
              </button>

              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="h-72 md:h-full w-full object-cover"
              />

              <div className="p-6 flex flex-col justify-between">
                <div>
                  <span className="text-xs uppercase tracking-widest text-rose-500 font-semibold">
                    {selectedProduct.tag}
                  </span>
                  <h2 className="text-2xl font-bold mt-1">
                    {selectedProduct.name}
                  </h2>
                  <p className="text-rose-500 text-xl font-bold mt-2">
                    {formatINR(selectedProduct.price)}
                  </p>
                  <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  <div className="mt-5">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">
                      Select Size
                    </p>
                    <div className="flex gap-2">
                      {SIZES.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSelectedSize(s)}
                          className={`w-10 h-10 rounded-lg border text-sm font-semibold cursor-pointer transition ${
                            selectedSize === s
                              ? "bg-rose-500 border-rose-500 text-white"
                              : "border-white/20 text-gray-300 hover:border-rose-500"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    addToCart(selectedProduct, selectedSize);
                    setSelectedProduct(null);
                  }}
                  className="mt-6 w-full py-3 bg-rose-500 hover:bg-rose-600 rounded-xl font-semibold transition cursor-pointer"
                >
                  Add to Cart — Size {selectedSize}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
