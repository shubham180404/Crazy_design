import { useState } from "react";
import { formatINR, useStore } from "../context/StoreContext";

const ORDER_STATUSES = ["Placed", "Packing", "Shipped", "Delivered"];

export default function Admin() {
  const {
    products,
    orders,
    inquiries,
    totalRevenue,
    addProduct,
    toggleStock,
    deleteProduct,
    updateOrderStatus,
    resolveInquiry,
  } = useStore();

  const [authed, setAuthed] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");
  const [tab, setTab] = useState("orders");

  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "T-Shirts",
    collection: "shop",
    price: "",
    tag: "NEW",
    image:
      "https://i.pinimg.com/1200x/b6/af/96/b6af96b05fd3ab1c66c53277c8c016c1.jpg",
    description: "",
  });

  const handleLogin = (e) => {
    e.preventDefault();
    if (pin === "1234" || pin.toLowerCase() === "admin") {
      setAuthed(true);
      setPinError("");
    } else {
      setPinError("Invalid PIN. Use 1234 for demo access.");
    }
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name.trim() || !newProduct.price) return;
    const studioMap = {
      "T-Shirts": "tshirt",
      Shirts: "shirt",
      Pants: "pants",
      Hoodies: "hoodie",
      Jackets: "jacket",
    };
    addProduct({
      ...newProduct,
      studioType: studioMap[newProduct.category] || "tshirt",
    });
    setNewProduct({
      name: "",
      category: "T-Shirts",
      collection: "shop",
      price: "",
      tag: "NEW",
      image:
        "https://i.pinimg.com/1200x/b6/af/96/b6af96b05fd3ab1c66c53277c8c016c1.jpg",
      description: "",
    });
  };

  if (!authed) {
    return (
      <section className="min-h-screen bg-[#f6f3ec] text-[#141414] px-6 pt-32 pb-20 flex items-center justify-center">
        <div className="max-w-md w-full bg-white border border-black/10 rounded-2xl p-8 shadow-sm">
          <span className="font-mono-tech text-xs uppercase tracking-widest text-[#c8372d] font-bold">
            Store Management
          </span>
          <h1 className="text-3xl font-extrabold mt-1 mb-2">
            ADMIN <span className="text-[#c8372d]">PANEL</span>
          </h1>
          <p className="text-sm text-gray-600 mb-6">
            Enter demo PIN <strong className="text-[#141414]">1234</strong> or
            click One-Click Demo Access to manage products, orders, and
            inquiries.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Enter Admin PIN (1234)"
              className="w-full bg-[#f6f3ec] border border-black/15 rounded-xl px-4 py-3 text-[#141414] focus:outline-none focus:border-[#c8372d]"
            />
            {pinError && <p className="text-xs text-[#c8372d]">{pinError}</p>}
            <button
              type="submit"
              className="w-full py-3 bg-[#141414] hover:bg-[#c8372d] text-white rounded-xl font-semibold transition cursor-pointer"
            >
              Sign In to Admin
            </button>
            <button
              type="button"
              onClick={() => setAuthed(true)}
              className="w-full py-2.5 border border-black/20 hover:border-[#c8372d] rounded-xl text-sm transition cursor-pointer"
            >
              One-Click Demo Access
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#f6f3ec] text-[#141414] px-6 pt-32 pb-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#c8372d] font-bold">
              Crazy Design Control Center
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold mt-1">
              ADMIN <span className="font-serif-editorial italic font-normal text-[#c8372d]">Dashboard</span>
            </h1>
          </div>
          <button
            onClick={() => setAuthed(false)}
            className="px-4 py-2 bg-white border border-black/15 rounded-xl text-sm hover:border-[#c8372d] cursor-pointer"
          >
            Lock Admin
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-black/10 rounded-2xl p-5 shadow-sm">
            <div className="text-xs text-gray-500">Total Revenue</div>
            <div className="text-2xl font-extrabold text-[#c8372d] mt-1">
              {formatINR(totalRevenue)}
            </div>
          </div>
          <div className="bg-white border border-black/10 rounded-2xl p-5 shadow-sm">
            <div className="text-xs text-gray-500">Total Orders</div>
            <div className="text-2xl font-extrabold mt-1">{orders.length}</div>
          </div>
          <div className="bg-white border border-black/10 rounded-2xl p-5 shadow-sm">
            <div className="text-xs text-gray-500">Catalog Products</div>
            <div className="text-2xl font-extrabold mt-1">{products.length}</div>
          </div>
          <div className="bg-white border border-black/10 rounded-2xl p-5 shadow-sm">
            <div className="text-xs text-gray-500">Open Inquiries</div>
            <div className="text-2xl font-extrabold mt-1">
              {inquiries.filter((i) => i.status !== "Resolved").length}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { id: "orders", label: `Orders (${orders.length})` },
            { id: "products", label: `Products (${products.length})` },
            { id: "inquiries", label: `Inquiries (${inquiries.length})` },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-5 py-2 rounded-full text-sm font-semibold border transition cursor-pointer ${
                tab === t.id
                  ? "bg-[#141414] border-[#141414] text-white"
                  : "bg-white border-black/15 text-gray-700 hover:border-[#c8372d]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "orders" && (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white border border-black/10 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-lg">{order.id}</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#f6f3ec] text-gray-700">
                      {order.payment}
                    </span>
                    <span className="text-xs text-gray-500">
                      {order.createdAt}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mt-1">
                    {order.customerName} · {order.phone}
                  </p>
                  <p className="text-xs text-gray-500">{order.address}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="text-lg font-bold text-[#c8372d]">
                    {formatINR(order.total)}
                  </div>
                  <select
                    value={order.status}
                    onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                    className="bg-[#f6f3ec] border border-black/15 rounded-xl px-3 py-2 text-sm text-[#141414] focus:outline-none focus:border-[#c8372d]"
                  >
                    {ORDER_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "products" && (
          <div className="grid lg:grid-cols-3 gap-6 items-start">
            <form
              onSubmit={handleAddProduct}
              className="bg-white border border-black/10 rounded-2xl p-6 space-y-3 shadow-sm"
            >
              <h2 className="text-lg font-bold mb-2">Add New Product</h2>
              <input
                type="text"
                required
                placeholder="Product Name"
                value={newProduct.name}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, name: e.target.value })
                }
                className="w-full bg-[#f6f3ec] border border-black/15 rounded-xl px-3 py-2 text-sm text-[#141414]"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={newProduct.category}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, category: e.target.value })
                  }
                  className="bg-[#f6f3ec] border border-black/15 rounded-xl px-3 py-2 text-sm text-[#141414]"
                >
                  <option value="T-Shirts">T-Shirts</option>
                  <option value="Shirts">Shirts</option>
                  <option value="Pants">Pants</option>
                  <option value="Hoodies">Hoodies</option>
                  <option value="Jackets">Jackets</option>
                </select>
                <input
                  type="number"
                  required
                  placeholder="Price (₹)"
                  value={newProduct.price}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, price: e.target.value })
                  }
                  className="bg-[#f6f3ec] border border-black/15 rounded-xl px-3 py-2 text-sm text-[#141414]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={newProduct.collection}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, collection: e.target.value })
                  }
                  className="bg-[#f6f3ec] border border-black/15 rounded-xl px-3 py-2 text-sm text-[#141414]"
                >
                  <option value="shop">Shop Page</option>
                  <option value="new">New Drops</option>
                </select>
                <input
                  type="text"
                  placeholder="Badge (e.g. DROP)"
                  value={newProduct.tag}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, tag: e.target.value })
                  }
                  className="bg-[#f6f3ec] border border-black/15 rounded-xl px-3 py-2 text-sm text-[#141414]"
                />
              </div>
              <input
                type="url"
                placeholder="Image URL"
                value={newProduct.image}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, image: e.target.value })
                }
                className="w-full bg-[#f6f3ec] border border-black/15 rounded-xl px-3 py-2 text-sm text-[#141414]"
              />
              <textarea
                rows="2"
                placeholder="Short description..."
                value={newProduct.description}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, description: e.target.value })
                }
                className="w-full bg-[#f6f3ec] border border-black/15 rounded-xl px-3 py-2 text-sm text-[#141414] resize-none"
              />
              <button
                type="submit"
                className="w-full py-2.5 bg-[#141414] hover:bg-[#c8372d] text-white rounded-xl font-semibold text-sm cursor-pointer"
              >
                + Publish Product
              </button>
            </form>

            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
              {products.map((prod) => (
                <div
                  key={prod.id}
                  className="bg-white border border-black/10 rounded-2xl p-4 flex gap-4 items-center shadow-sm"
                >
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-16 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold truncate">{prod.name}</div>
                    <div className="text-xs text-gray-500">
                      {prod.category} · {formatINR(prod.price)}
                    </div>
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => toggleStock(prod.id)}
                        className={`text-xs px-2.5 py-1 rounded-lg border cursor-pointer ${
                          prod.inStock
                            ? "border-emerald-600/50 text-emerald-700"
                            : "border-amber-600/50 text-amber-700"
                        }`}
                      >
                        {prod.inStock ? "In Stock" : "Out of Stock"}
                      </button>
                      <button
                        onClick={() => deleteProduct(prod.id)}
                        className="text-xs px-2.5 py-1 rounded-lg border border-red-500/40 text-red-600 hover:bg-red-600 hover:text-white cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "inquiries" && (
          <div className="space-y-4">
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                className="bg-white border border-black/10 rounded-2xl p-5 flex flex-col sm:flex-row justify-between gap-4 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold">{inq.name}</span>
                    <span className="text-xs text-gray-500">{inq.email}</span>
                    <span className="text-xs text-gray-400">
                      {inq.createdAt}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mt-2">{inq.message}</p>
                </div>
                <button
                  onClick={() => resolveInquiry(inq.id)}
                  className={`self-start text-xs px-4 py-2 rounded-xl border cursor-pointer ${
                    inq.status === "Resolved"
                      ? "border-emerald-600/50 text-emerald-700"
                      : "border-[#c8372d] text-[#c8372d] hover:bg-[#c8372d] hover:text-white"
                  }`}
                >
                  {inq.status === "Resolved" ? "Resolved ✓" : "Mark Resolved"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
