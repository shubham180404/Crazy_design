import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cartItems, removeFromCart } = useCart();
  const navigate = useNavigate();

  return (
    <section className="min-h-screen bg-[#0f172a] text-white px-6 pt-32">
      <h1 className="text-4xl font-extrabold mb-10">
        YOUR <span className="text-rose-500">CART</span>
      </h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-400">Your cart is empty 😕</p>
      ) : (
        <div className="space-y-6 max-w-4xl">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-6 bg-black/40 p-4 rounded-xl">
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-32 object-cover rounded-lg"
              />

              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-gray-400">Quantity: {item.quantity}</p>
                <p className="text-rose-500 font-bold">{item.price}</p>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-sm px-4 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition">
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={() => navigate("/shop")}
        className="mt-10 text-rose-500 underline cursor-pointer">
        ← Continue Shopping
      </button>
    </section>
  );
}
