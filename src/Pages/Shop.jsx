import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const PRODUCTS = [
  {
    id: "shop-1",
    name: "Street Shirt",
    category: "Shirts",
    price: "₹1,299",
    description: "Relaxed-fit heavyweight cotton overshirt built for everyday street layering.",
    image:
      "https://i.pinimg.com/1200x/b6/af/96/b6af96b05fd3ab1c66c53277c8c016c1.jpg",
  },
  {
    id: "shop-2",
    name: "Premium Brown",
    category: "Shirts",
    price: "₹1,199",
    description: "Earthy washed-cotton button-down with structured collar and matte buttons.",
    image:
      "https://i.pinimg.com/736x/45/2a/79/452a7931329b004bc8f5b290bc1c2aed.jpg",
  },
  {
    id: "shop-3",
    name: "Premium Shirt",
    category: "Shirts",
    price: "₹1,499",
    description: "Tailored urban silhouette crafted with breathable 240 GSM twill fabric.",
    image:
      "https://i.pinimg.com/736x/2b/46/66/2b4666b4cdb78d4a7e29854b000ba55f.jpg",
  },
  {
    id: "shop-4",
    name: "Denim Jacket",
    category: "Jackets",
    price: "₹1,399",
    description: "Distressed boxy denim jacket with reinforced seams and utility pockets.",
    image:
      "https://i.pinimg.com/1200x/05/9f/0f/059f0fc25247f6e545ed713686b501d6.jpg",
  },
  {
    id: "shop-5",
    name: "Zipper T-shirt",
    category: "T-Shirts",
    price: "₹999",
    description: "Drop-shoulder quarter-zip tee in ultra-soft combed cotton jersey.",
    image:
      "https://i.pinimg.com/736x/60/e0/75/60e075920f86f2ef3b56c84a177a78ae.jpg",
  },
  {
    id: "shop-6",
    name: "Leather Jacket",
    category: "Jackets",
    price: "₹1,299",
    description: "Statement faux-leather biker jacket with satin lining and zip cuffs.",
    image:
      "https://i.pinimg.com/736x/f0/c6/07/f0c607ba6bfacc57bf275a5c474f05bf.jpg",
  },
];

const CATEGORIES = ["All", "Shirts", "Jackets", "T-Shirts"];
const SIZES = ["S", "M", "L", "XL"];

export default function Shop() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("M");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const { addToCart, cartCount } = useCart();
  const navigate = useNavigate();

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCategory = category === "All" || p.category === category;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [category, search]);

  return (
    <section className="min-h-screen bg-[#0f172a] text-white px-6 pt-32 pb-20">
      <button
        onClick={() => navigate("/cart")}
        className="fixed bottom-6 left-6 z-40 bg-rose-500 px-5 py-2.5 rounded-full font-medium flex items-center gap-2 shadow-lg cursor-pointer hover:bg-rose-600 transition"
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
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto"
      >
        <h1 className="text-4xl font-extrabold tracking-widest mb-4">
          SHOP <span className="text-rose-500">CRAZY DESIGN</span>
        </h1>

        <p className="text-gray-400 max-w-xl mb-8">
          Explore our premium streetwear collection crafted for bold minds. Click
          any item to choose your size.
        </p>

        {/* FILTER & SEARCH BAR */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-10">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition cursor-pointer ${
                  category === cat
                    ? "bg-rose-500 border-rose-500 text-white"
                    : "border-white/15 text-gray-300 hover:border-rose-500"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search streetwear..."
            className="bg-black/40 border border-white/15 rounded-full px-5 py-2 text-sm text-white focus:outline-none focus:border-rose-500 md:w-64"
          />
        </div>

        {/* PRODUCTS */}
        {filteredProducts.length === 0 ? (
          <p className="text-gray-400 py-12 text-center">
            No products match your search.
          </p>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 md:grid-cols-3">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-black/40 border border-white/10 rounded-xl overflow-hidden hover:border-rose-500 transition flex flex-col"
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
                    className="h-full w-full object-cover hover:scale-110 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-black/70 backdrop-blur px-3 py-1 rounded-full text-xs text-gray-200">
                    {product.category}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{product.name}</h3>
                    <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <span className="text-rose-500 font-bold text-lg">
                      {product.price}
                    </span>

                    <button
                      onClick={() => addToCart(product, "M")}
                      className="text-sm px-4 py-1.5 border border-white/20 rounded-full hover:border-rose-500 hover:bg-rose-500 hover:text-white cursor-pointer transition"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* PRODUCT QUICK-VIEW MODAL */}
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
                    {selectedProduct.category}
                  </span>
                  <h2 className="text-2xl font-bold mt-1">
                    {selectedProduct.name}
                  </h2>
                  <p className="text-rose-500 text-xl font-bold mt-2">
                    {selectedProduct.price}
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
