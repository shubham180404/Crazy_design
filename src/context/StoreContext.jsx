import { createContext, useContext, useEffect, useMemo, useState } from "react";

const StoreContext = createContext();

export const INITIAL_PRODUCTS = [
  {
    id: "shop-1",
    collection: "shop",
    name: "Kinetic Boxy Tee",
    category: "T-Shirts",
    studioType: "tshirt",
    defaultColor: "#141418",
    price: 1199,
    tag: "280 GSM",
    inStock: true,
    description:
      "Heavyweight drop-shoulder tee with raw-edge neckline and custom 3D back-print canvas.",
    image:
      "https://i.pinimg.com/736x/60/e0/75/60e075920f86f2ef3b56c84a177a78ae.jpg",
  },
  {
    id: "shop-2",
    collection: "shop",
    name: "Atelier Oversized Shirt",
    category: "Shirts",
    studioType: "shirt",
    defaultColor: "#2c221e",
    price: 1499,
    tag: "SIGNATURE",
    inStock: true,
    description:
      "Architectural camp-collar overshirt in washed 260 GSM cotton twill with matte hardware.",
    image:
      "https://i.pinimg.com/1200x/b6/af/96/b6af96b05fd3ab1c66c53277c8c016c1.jpg",
  },
  {
    id: "shop-3",
    collection: "shop",
    name: "Tactical 8-Pocket Cargo Pant",
    category: "Pants",
    studioType: "pants",
    defaultColor: "#1d2420",
    price: 1899,
    tag: "NEW SILHOUETTE",
    inStock: true,
    description:
      "Articulated wide-leg ripstop cargo trousers with adjustable bungee cuffs and D-ring hardware.",
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "shop-4",
    collection: "shop",
    name: "Parachute Utility Pant",
    category: "Pants",
    studioType: "pants",
    defaultColor: "#181c24",
    price: 1799,
    tag: "TRENDING",
    inStock: true,
    description:
      "Balloon-cut water-repellent nylon parachute pants with knee pleats and contrast toggle locks.",
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "shop-5",
    collection: "shop",
    name: "Obsidian Moto Jacket",
    category: "Jackets",
    studioType: "jacket",
    defaultColor: "#101014",
    price: 2499,
    tag: "LIMITED",
    inStock: true,
    description:
      "Cropped statement biker silhouette with satin lining, heavy metal zips, and custom back panel.",
    image:
      "https://i.pinimg.com/736x/f0/c6/07/f0c607ba6bfacc57bf275a5c474f05bf.jpg",
  },
  {
    id: "shop-6",
    collection: "shop",
    name: "Monolith 360 GSM Hoodie",
    category: "Hoodies",
    studioType: "hoodie",
    defaultColor: "#1f1419",
    price: 1999,
    tag: "360 GSM",
    inStock: true,
    description:
      "Double-layered hood, zero-drawstring minimalist front, and ultra-plush brushed fleece.",
    image:
      "https://raejeans.com/cdn/shop/products/H9487729f74c440f58ff46da209ecc3835_clipped_rev_2.jpg?v=1692246649",
  },
  {
    id: "shop-7",
    collection: "shop",
    name: "Carpenter Indigo Denim Pant",
    category: "Pants",
    studioType: "pants",
    defaultColor: "#1e293b",
    price: 2199,
    tag: "RAW DENIM",
    inStock: true,
    description:
      "Relaxed straight-leg 14oz selvedge carpenter jeans with hammer loop and double-knee panels.",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "shop-8",
    collection: "shop",
    name: "Wide-Leg Pleated Trouser",
    category: "Pants",
    studioType: "pants",
    defaultColor: "#2c221e",
    price: 1999,
    tag: "TAILORED",
    inStock: true,
    description:
      "Draped double-pleat tailored street trousers with concealed drawstring waist.",
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "nc-1",
    collection: "new",
    name: "Cyber-Weave Camp Shirt",
    category: "Shirts",
    studioType: "shirt",
    defaultColor: "#1e293b",
    price: 1599,
    tag: "DROP 04",
    inStock: true,
    description:
      "Split-panel geometric overshirt designed for layered monochrome street fits.",
    image:
      "https://img.fantaskycdn.com/14ee0cbe5717c8fa117b88a6c4dcabc3_900x.jpeg",
  },
  {
    id: "nc-2",
    collection: "new",
    name: "Nomad Flannel Overshirt",
    category: "Shirts",
    studioType: "shirt",
    defaultColor: "#3b1d24",
    price: 1399,
    tag: "BEST SELLER",
    inStock: true,
    description: "Brushed heavyweight flannel with dropped shoulders and twin chest pockets.",
    image:
      "https://i.pinimg.com/1200x/b9/af/ae/b9afaee91057cff1bf7b7ead17368b2c.jpg",
  },
  {
    id: "nc-3",
    collection: "new",
    name: "Stealth Tech Jogger Pant",
    category: "Pants",
    studioType: "pants",
    defaultColor: "#111318",
    price: 1849,
    tag: "ATELIER",
    inStock: true,
    description:
      "4-way stretch technical cargo joggers with waterproof zip pockets and tapered rib cuffs.",
    image:
      "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "nc-4",
    collection: "new",
    name: "Acid-Wash Graphic Tee",
    category: "T-Shirts",
    studioType: "tshirt",
    defaultColor: "#26262a",
    price: 999,
    tag: "HOT",
    inStock: true,
    description:
      "Vintage enzyme-washed oversized tee ready for custom typography in our Studio.",
    image:
      "https://i.pinimg.com/1200x/68/5b/21/685b21a84d67fcad17db13a967e37af1.jpg",
  },
  {
    id: "nc-5",
    collection: "new",
    name: "Two-Pocket Utility Shirt",
    category: "Shirts",
    studioType: "shirt",
    defaultColor: "#232924",
    price: 1449,
    tag: "PREMIUM",
    inStock: true,
    description: "Crisp structured twill overshirt with contrast stitching and boxy hem.",
    image:
      "https://i.pinimg.com/1200x/a2/7d/d8/a27dd8e322e6259614ed475fd682c71a.jpg",
  },
  {
    id: "nc-6",
    collection: "new",
    name: "Athletic Varsity Bomber",
    category: "Jackets",
    studioType: "jacket",
    defaultColor: "#141418",
    price: 2799,
    tag: "MODEL PICK",
    inStock: true,
    description: "Sculpted wool-blend body with matte vegan leather sleeves and chenille crest.",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80",
  },
];

const INITIAL_ORDERS = [
  {
    id: "CD-104820",
    customerName: "Aarav Patel",
    phone: "+91 98765 43210",
    address: "CG Road, Ahmedabad, Gujarat",
    payment: "UPI",
    status: "Shipped",
    total: 3098,
    createdAt: "2026-12-19",
    items: [
      { id: "shop-1", name: "Kinetic Boxy Tee", size: "L", quantity: 1, price: 1199 },
      { id: "shop-3", name: "Tactical 8-Pocket Cargo Pant", size: "M", quantity: 1, price: 1899 },
    ],
  },
  {
    id: "CD-104819",
    customerName: "Riya Mehta",
    phone: "+91 98250 11223",
    address: "Piplag Road, Nadiad, Gujarat",
    payment: "COD",
    status: "Packing",
    total: 1999,
    createdAt: "2026-12-20",
    items: [
      { id: "shop-6", name: "Monolith 360 GSM Hoodie", size: "M", quantity: 1, price: 1999 },
    ],
  },
];

const INITIAL_INQUIRIES = [
  {
    id: "INQ-101",
    name: "Kabir Shah",
    email: "kabir@example.com",
    message: "Need 30 custom cargo pants & oversized tees for our studio team.",
    status: "New",
    createdAt: "2026-12-20",
  },
];

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function formatINR(amount) {
  const num = Number(amount) || 0;
  return `₹${num.toLocaleString("en-IN")}`;
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() =>
    loadStorage("cd_products_v3", INITIAL_PRODUCTS),
  );
  const [orders, setOrders] = useState(() =>
    loadStorage("cd_orders_v3", INITIAL_ORDERS),
  );
  const [inquiries, setInquiries] = useState(() =>
    loadStorage("cd_inquiries_v3", INITIAL_INQUIRIES),
  );
  const [wishlist, setWishlist] = useState(() =>
    loadStorage("cd_wishlist_v3", []),
  );

  useEffect(() => {
    try {
      localStorage.setItem("cd_products_v3", JSON.stringify(products));
    } catch {
      // ignore
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem("cd_orders_v3", JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem("cd_inquiries_v3", JSON.stringify(inquiries));
    } catch {
      // ignore
    }
  }, [inquiries]);

  useEffect(() => {
    try {
      localStorage.setItem("cd_wishlist_v3", JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const addProduct = (product) => {
    const newProd = {
      ...product,
      id: `custom-${Date.now()}`,
      studioType: product.studioType || "tshirt",
      defaultColor: product.defaultColor || "#141418",
      price: Number(product.price) || 999,
      inStock: true,
    };
    setProducts((prev) => [newProd, ...prev]);
    return newProd;
  };

  const toggleStock = (id) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, inStock: !p.inStock } : p)),
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const createOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      id: `CD-${Math.floor(100000 + Math.random() * 900000)}`,
      status: "Placed",
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o)),
    );
  };

  const addInquiry = (inquiry) => {
    const item = {
      ...inquiry,
      id: `INQ-${Math.floor(100 + Math.random() * 900)}`,
      status: "New",
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setInquiries((prev) => [item, ...prev]);
    return item;
  };

  const resolveInquiry = (id) => {
    setInquiries((prev) =>
      prev.map((i) =>
        i.id === id
          ? { ...i, status: i.status === "Resolved" ? "New" : "Resolved" }
          : i,
      ),
    );
  };

  const totalRevenue = useMemo(
    () => orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0),
    [orders],
  );

  return (
    <StoreContext.Provider
      value={{
        products,
        orders,
        inquiries,
        wishlist,
        totalRevenue,
        toggleWishlist,
        addProduct,
        toggleStock,
        deleteProduct,
        createOrder,
        updateOrderStatus,
        addInquiry,
        resolveInquiry,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
