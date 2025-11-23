"use client";

import { useCart } from "../../components/CartContext";

export default function CartPage() {
  const { items, totalItems, totalPrice, updateQuantity, removeItem, clearCart } =
    useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-semibold mb-4">Your cart</h1>
        <p className="text-muted">Your cart is empty for now.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-6">
      <h1 className="text-3xl font-semibold">Your cart</h1>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-4 border border-border rounded-xl p-4 bg-white"
          >
            <div>
              <p className="font-semibold text-foreground">{item.name}</p>
              <p className="text-sm text-muted">
                {item.type === "prebuilt" ? "Prebuilt basket" : "Item"}
              </p>
              <p className="text-sm text-primary mt-1">
                ₹{item.price.toLocaleString()}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center border border-border rounded-full px-3 py-1">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="px-2 text-lg"
                >
                  –
                </button>
                <span className="w-8 text-center text-sm">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="px-2 text-lg"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="text-xs text-muted hover:text-primary"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-border pt-4 mt-4">
        <div className="text-sm text-muted">
          Items: <span className="font-semibold text-foreground">{totalItems}</span>
        </div>
        <div className="text-lg font-semibold text-foreground">
          Total: ₹{totalPrice.toLocaleString()}
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={clearCart}
          className="rounded-full border border-border px-5 py-2 text-sm text-foreground hover:bg-border/40"
        >
          Clear cart
        </button>
        <button
          className="rounded-full bg-primary px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary/90"
        >
          Checkout (connect to WooCommerce later)
        </button>
      </div>
    </div>
  );
}
