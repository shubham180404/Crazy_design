import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatINR, useStore } from "../context/StoreContext";

const CATEGORIES = ["All", "T-Shirts", "Shirts", "Pants", "Hoodies", "Jackets", "Wishlist"];
const SIZES = ["S", "M", "L", "XL"];

export default function Shop() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("M");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [search, setSearch] = useState("");

  const { addToCart, cartCount } = useCart();
  const { products, wishlist, toggleWishlist } = useStore();
  const navigate = useNavigate();

  const filteredProducts = useMemo(() => {
    const list = products.filter((p) => {
      const matchCategory =
        category === "All"
          ? true
          : category === "Wishlist"
            ? wishlist.includes(p.id)
            : p.category === category;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });

    if (sortBy === "low") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "high") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, category, search, sortBy, wishlist]);

  const openInStudio = (product) => {
    navigate(
      `/studio?type=${product.studioType || "tshirt"}&color=${encodeURIComponent(
        product.defaultColor || "#141418",
      )}&name=${encodeURIComponent(product.name)}`,
    );
  };

  return (
    <section className="min-h-screen bg-[#f6f3ec] text-[#141414] px-6 pt-32 pb-20">
      <button
        onClick={() => navigate("/cart")}
        className="fixed bottom-6 left-6 z-40 bg-[#141414] text-white px-5 py-2.5 rounded-full font-medium flex items-center gap-2 shadow-lg cursor-pointer hover:bg-[#c8372d] transition"
      >
        🛒 View Cart
        {cartCount > 0 && (
          <span className="bg-[#c8372d] text-white px-2 rounded-full text-sm">
            {cartCount}
          </span>
        )}
      </button>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto"
      >
        <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#c8372d] font-bold">
          Atelier Catalog
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide mt-2 mb-3">
          SHOP{" "}
          <span className="font-serif-editorial italic font-normal text-[#c8372d]">
            Collection
          </span>
        </h1>

        <p className="text-gray-600 max-w-2xl mb-8">
          Click any T-shirt, overshirt, cargo pant, or hoodie to pick your size
          or customize its shade and print in our Studio.
        </p>

        {/* FILTER, SORT & SEARCH */}
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center mb-10">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono-tech border transition cursor-pointer ${
                  category === cat
                    ? "bg-[#141414] border-[#141414] text-white font-bold"
                    : "bg-white border-black/15 text-gray-700 hover:border-[#c8372d]"
                }`}
              >
                {cat === "Wishlist" ? `♥ Wishlist (${wishlist.length})` : cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-black/15 rounded-full px-4 py-2 text-xs font-mono-tech text-[#141414] focus:outline-none focus:border-[#c8372d]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search shirts, pants, tees..."
              className="bg-white border border-black/15 rounded-full px-5 py-2 text-sm text-[#141414] focus:outline-none focus:border-[#c8372d] md:w-64"
            />
          </div>
        </div>

        {/* PRODUCTS */}
        {filteredProducts.length === 0 ? (
          <p className="text-gray-500 py-12 text-center">
            No products match your filter.
          </p>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 md:grid-cols-3">
            {filteredProducts.map((product) => {
              const isSaved = wishlist.includes(product.id);
              return (
                <div
                  key={product.id}
                  className="bg-white border border-black/10 rounded-2xl overflow-hidden hover:border-[#c8372d] transition flex flex-col shadow-sm"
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
                      className="h-full w-full object-cover hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[11px] font-mono-tech font-bold text-[#141414] shadow-sm">
                      {product.category} · {product.tag}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product.id);
                      }}
                      className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur border transition cursor-pointer ${
                        isSaved
                          ? "bg-[#c8372d] border-[#c8372d] text-white"
                          : "bg-white/85 border-black/15 text-[#141414] hover:border-[#c8372d]"
                      }`}
                      aria-label="Toggle wishlist"
                    >
                      {isSaved ? "♥" : "♡"}
                    </button>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-bold text-lg">{product.name}</h3>
                        <span className="text-[#c8372d] font-bold">
                          {formatINR(product.price)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openInStudio(product)}
                        className="flex-1 text-xs py-2 border border-black/20 rounded-full hover:border-[#c8372d] hover:text-[#c8372d] cursor-pointer transition font-semibold"
                      >
                        Customize
                      </button>
                      <button
                        disabled={!product.inStock}
                        onClick={() => addToCart(product, "M")}
                        className="flex-1 text-xs py-2 bg-[#141414] hover:bg-[#c8372d] text-white rounded-full cursor-pointer transition font-semibold disabled:opacity-40"
                      >
                        {product.inStock ? "Add to Cart" : "Out of Stock"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </motion.div>

      {/* QUICK-VIEW MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="bg-white text-[#141414] border border-black/15 rounded-2xl max-w-2xl w-full overflow-hidden grid md:grid-cols-2 shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/90 text-[#141414] hover:text-[#c8372d] cursor-pointer shadow"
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
                  <span className="text-xs font-mono-tech uppercase tracking-widest text-[#c8372d] font-bold">
                    {selectedProduct.category}
                  </span>
                  <h2 className="text-2xl font-bold mt-1">
                    {selectedProduct.name}
                  </h2>
                  <p className="text-[#c8372d] text-xl font-bold mt-2">
                    {formatINR(selectedProduct.price)}
                  </p>
                  <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  <div className="mt-5">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
                      Select Size
                    </p>
                    <div className="flex gap-2">
                      {SIZES.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSelectedSize(s)}
                          className={`w-10 h-10 rounded-lg border text-sm font-semibold cursor-pointer transition ${
                            selectedSize === s
                              ? "bg-[#141414] border-[#141414] text-white"
                              : "border-black/15 text-gray-700 hover:border-black"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <button
                    disabled={!selectedProduct.inStock}
                    onClick={() => {
                      addToCart(selectedProduct, selectedSize);
                      setSelectedProduct(null);
                    }}
                    className="w-full py-3 bg-[#141414] hover:bg-[#c8372d] text-white rounded-xl font-semibold transition cursor-pointer disabled:opacity-40"
                  >
                    {selectedProduct.inStock
                      ? `Add to Cart — Size ${selectedSize}`
                      : "Currently Out of Stock"}
                  </button>
                  <button
                    type="button"
                    onClick={() => openInStudio(selectedProduct)}
                    className="w-full py-2.5 border border-black/20 hover:border-[#c8372d] hover:text-[#c8372d] rounded-xl text-sm font-semibold transition cursor-pointer"
                  >
                    Customize This Piece →
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
