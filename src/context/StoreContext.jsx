import { createContext, useContext, useEffect, useMemo, useState } from "react";

const StoreContext = createContext();

export const INITIAL_PRODUCTS = [
  {
    id: "shop-1",
    collection: "shop",
    name: "Street Shirt",
    category: "Shirts",
    price: 1299,
    tag: "ESSENTIAL",
    inStock: true,
    description:
      "Relaxed-fit heavyweight cotton overshirt built for everyday street layering.",
    image:
      "https://i.pinimg.com/1200x/b6/af/96/b6af96b05fd3ab1c66c53277c8c016c1.jpg",
  },
  {
    id: "shop-2",
    collection: "shop",
    name: "Premium Brown",
    category: "Shirts",
    price: 1199,
    tag: "POPULAR",
    inStock: true,
    description:
      "Earthy washed-cotton button-down with structured collar and matte buttons.",
    image:
      "https://i.pinimg.com/736x/45/2a/79/452a7931329b004bc8f5b290bc1c2aed.jpg",
  },
  {
    id: "shop-3",
    collection: "shop",
    name: "Premium Shirt",
    category: "Shirts",
    price: 1499,
    tag: "280 GSM",
    inStock: true,
    description:
      "Tailored urban silhouette crafted with breathable 280 GSM twill fabric.",
    image:
      "https://i.pinimg.com/736x/2b/46/66/2b4666b4cdb78d4a7e29854b000ba55f.jpg",
  },
  {
    id: "shop-4",
    collection: "shop",
    name: "Denim Jacket",
    category: "Jackets",
    price: 1399,
    tag: "BOXY FIT",
    inStock: true,
    description:
      "Distressed boxy denim jacket with reinforced seams and utility pockets.",
    image:
      "https://i.pinimg.com/1200x/05/9f/0f/059f0fc25247f6e545ed713686b501d6.jpg",
  },
  {
    id: "shop-5",
    collection: "shop",
    name: "Zipper T-shirt",
    category: "T-Shirts",
    price: 999,
    tag: "DROP SHOULDER",
    inStock: true,
    description:
      "Drop-shoulder quarter-zip tee in ultra-soft combed cotton jersey.",
    image:
      "https://i.pinimg.com/736x/60/e0/75/60e075920f86f2ef3b56c84a177a78ae.jpg",
  },
  {
    id: "shop-6",
    collection: "shop",
    name: "Leather Jacket",
    category: "Jackets",
    price: 1299,
    tag: "STATEMENT",
    inStock: true,
    description:
      "Statement faux-leather biker jacket with satin lining and zip cuffs.",
    image:
      "https://i.pinimg.com/736x/f0/c6/07/f0c607ba6bfacc57bf275a5c474f05bf.jpg",
  },
  {
    id: "nc-1",
    collection: "new",
    name: "Black Jacket",
    category: "Jackets",
    price: 1399,
    tag: "BEST SELLER",
    inStock: true,
    description:
      "Structured matte-black streetwear jacket with tonal stitching.",
    image:
      "https://raejeans.com/cdn/shop/products/H9487729f74c440f58ff46da209ecc3835_clipped_rev_2.jpg?v=1692246649",
  },
  {
    id: "nc-2",
    collection: "new",
    name: "Flannel Shirt",
    category: "Shirts",
    price: 1199,
    tag: "NEW",
    inStock: true,
    description: "Brushed heavyweight flannel for effortless layered fits.",
    image:
      "https://i.pinimg.com/1200x/b9/af/ae/b9afaee91057cff1bf7b7ead17368b2c.jpg",
  },
  {
    id: "nc-3",
    collection: "new",
    name: "Designer Shirt",
    category: "Shirts",
    price: 999,
    tag: "LIMITED",
    inStock: true,
    description: "Limited-drop graphic statement shirt with relaxed drape.",
    image:
      "https://img.fantaskycdn.com/14ee0cbe5717c8fa117b88a6c4dcabc3_900x.jpeg",
  },
  {
    id: "nc-4",
    collection: "new",
    name: "Checked Shirt",
    category: "Shirts",
    price: 1199,
    tag: "HOT",
    inStock: true,
    description: "Classic check pattern reimagined in an oversized street cut.",
    image:
      "https://i.pinimg.com/1200x/c7/de/0d/c7de0d811bc523f4cd85a18bead52b85.jpg",
  },
  {
    id: "nc-5",
    collection: "new",
    name: "Zipper T-Shirt",
    category: "T-Shirts",
    price: 699,
    tag: "TRENDING",
    inStock: true,
    description: "Minimalist zip-collar tee with breathable cotton blend.",
    image:
      "https://i.pinimg.com/1200x/68/5b/21/685b21a84d67fcad17db13a967e37af1.jpg",
  },
  {
    id: "nc-6",
    collection: "new",
    name: "Two Pockets Shirt",
    category: "Shirts",
    price: 1299,
    tag: "PREMIUM",
    inStock: true,
    description: "Dual-chest utility pocket overshirt in crisp woven twill.",
    image:
      "https://i.pinimg.com/1200x/a2/7d/d8/a27dd8e322e6259614ed475fd682c71a.jpg",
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
    total: 2598,
    createdAt: "2026-12-17",
    items: [
      { id: "shop-1", name: "Street Shirt", size: "L", quantity: 1, price: 1299 },
      { id: "shop-6", name: "Leather Jacket", size: "M", quantity: 1, price: 1299 },
    ],
  },
  {
    id: "CD-104819",
    customerName: "Riya Mehta",
    phone: "+91 98250 11223",
    address: "Piplag Road, Nadiad, Gujarat",
    payment: "COD",
    status: "Packing",
    total: 1399,
    createdAt: "2026-12-18",
    items: [
      { id: "nc-1", name: "Black Jacket", size: "M", quantity: 1, price: 1399 },
    ],
  },
];

const INITIAL_INQUIRIES = [
  {
    id: "INQ-101",
    name: "Kabir Shah",
    email: "kabir@example.com",
    message: "Looking for 25 custom oversized hoodies for our college fest.",
    status: "New",
    createdAt: "2026-12-18",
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
    loadStorage("cd_products", INITIAL_PRODUCTS),
  );
  const [orders, setOrders] = useState(() =>
    loadStorage("cd_orders", INITIAL_ORDERS),
  );
  const [inquiries, setInquiries] = useState(() =>
    loadStorage("cd_inquiries", INITIAL_INQUIRIES),
  );
  const [wishlist, setWishlist] = useState(() =>
    loadStorage("cd_wishlist", []),
  );

  useEffect(() => {
    try {
      localStorage.setItem("cd_products", JSON.stringify(products));
    } catch {
      // ignore
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem("cd_orders", JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem("cd_inquiries", JSON.stringify(inquiries));
    } catch {
      // ignore
    }
  }, [inquiries]);

  useEffect(() => {
    try {
      localStorage.setItem("cd_wishlist", JSON.stringify(wishlist));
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
