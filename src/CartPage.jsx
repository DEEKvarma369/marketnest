import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  // Fetch cart with product details
  const fetchCart = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("cart")
      .select(`
        id,
        quantity,
        products (
          id,
          name,
          price,
          image_url
        )
      `)
      .eq("user_id", user.id);

    if (!error) setCartItems(data);
  };

  // Update quantity
  const updateQuantity = async (id, quantity) => {
    if (quantity <= 0) return;

    await supabase
      .from("cart")
      .update({ quantity })
      .eq("id", id);

    fetchCart();
  };

  // Remove item
  const removeItem = async (id) => {
    await supabase.from("cart").delete().eq("id", id);
    fetchCart();
  };

  // Total price
  const total = cartItems.reduce(
    (sum, item) => sum + item.products.price * item.quantity,
    0
  );

  return (
    <div
      style={{
        background: "#f4f6f8",
        minHeight: "100vh",
        padding: "40px",
        display: "flex",
        justifyContent: "center"
      }}
    >
      <div style={{ width: "100%", maxWidth: "1100px" }}>
        {/* Header */}
        <div style={{ marginBottom: "30px" }}>
          <h1 style={{ fontSize: "36px" }}>Your Cart</h1>
          <button
            onClick={() => navigate("/user")}
            style={{
              background: "none",
              border: "none",
              color: "#1976d2",
              cursor: "pointer",
              marginTop: "5px"
            }}
          >
            ← Continue Shopping
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div
            style={{
              background: "#fff",
              padding: "40px",
              borderRadius: "10px",
              textAlign: "center",
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
            }}
          >
            <h2>Your cart is empty</h2>
            <button
              onClick={() => navigate("/user")}
              style={{
                marginTop: "15px",
                background: "#1976d2",
                color: "#fff",
                border: "none",
                padding: "10px 20px",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Go to Marketplace
            </button>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr",
              gap: "25px"
            }}
          >
            {/* Cart Items */}
            <div>
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  style={{
                    background: "#fff",
                    padding: "15px",
                    borderRadius: "10px",
                    marginBottom: "15px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between"
                  }}
                >
                  {/* Left */}
                  <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
                    <img
                      src={item.products.image_url}
                      alt=""
                      style={{
                        width: "80px",
                        height: "80px",
                        objectFit: "cover",
                        borderRadius: "8px"
                      }}
                    />

                    <div>
                      <h3 style={{ margin: 0 }}>{item.products.name}</h3>
                      <p style={{ margin: "5px 0", color: "#666" }}>
                        ₹{item.products.price}
                      </p>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      style={qtyBtn}
                    >
                      -
                    </button>

                    <span style={{ fontWeight: "bold" }}>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      style={qtyBtn}
                    >
                      +
                    </button>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeItem(item.id)}
                    style={{
                      background: "#e53935",
                      color: "#fff",
                      border: "none",
                      padding: "8px 16px",
                      borderRadius: "6px",
                      cursor: "pointer"
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div
              style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                height: "fit-content"
              }}
            >
              <h2>Order Summary</h2>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "15px",
                  fontSize: "18px"
                }}
              >
                <span>Total</span>
                <strong>₹{total}</strong>
              </div>

              <button
                style={{
                  marginTop: "20px",
                  width: "100%",
                  background: "#1976d2",
                  color: "#fff",
                  border: "none",
                  padding: "12px",
                  borderRadius: "6px",
                  fontSize: "16px",
                  cursor: "pointer"
                }}
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const qtyBtn = {
  background: "#1976d2",
  color: "#fff",
  border: "none",
  width: "32px",
  height: "32px",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "18px"
};