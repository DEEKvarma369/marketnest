import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const [products, setProducts] = useState([]);
  const [cartCount, setCartCount] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    checkUser();
    fetchProducts();
    fetchCartCount();
  }, []);

  // Check login session
  const checkUser = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      navigate("/");
    }
  };

  // Logout
  const logout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  // Fetch products
  const fetchProducts = async () => {
    const { data, error } = await supabase.from("products").select("*");

    if (error) {
      console.log(error);
    } else {
      setProducts(data);
    }
  };

  // Fetch cart count
  const fetchCartCount = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("cart")
      .select("*")
      .eq("user_id", user.id);

    if (!error && data) {
      setCartCount(data.length);
    }
  };

  // Add to cart
  const addToCart = async (product) => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Please login first");
      navigate("/");
      return;
    }

    const { data: existing } = await supabase
      .from("cart")
      .select("*")
      .eq("user_id", user.id)
      .eq("product_id", product.id)
      .single();

    if (existing) {
      await supabase
        .from("cart")
        .update({ quantity: existing.quantity + 1 })
        .eq("id", existing.id);
    } else {
      await supabase.from("cart").insert([
        {
          user_id: user.id,
          product_id: product.id,
          quantity: 1,
        },
      ]);
    }

    fetchCartCount();
  };

  return (
    <div
      style={{
        background: "#f4f6f8",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <div>
          <h1 style={{ fontSize: "40px", marginBottom: "5px" }}>
            Marketplace
          </h1>
          <p style={{ color: "#555" }}>Browse all products here.</p>
        </div>

        {/* Right Side Buttons */}
        <div style={{ display: "flex", gap: "12px" }}>
          {/* Cart */}
          <div
            onClick={() => navigate("/cart")}
            style={{
              background: "#fff",
              padding: "10px 20px",
              borderRadius: "8px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.2s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            🛒 Cart ({cartCount})
          </div>

          {/* Logout */}
          <button
            onClick={logout}
            style={{
              background: "#e53935",
              color: "#fff",
              border: "none",
              padding: "10px 16px",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "25px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => navigate(`/product/${product.id}`)}
            style={{
              border: "1px solid #eee",
              padding: "16px",
              borderRadius: "10px",
              background: "#fff",
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "0.2s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "scale(1.02)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            {/* Image */}
            <div
              style={{
                width: "100%",
                height: "180px",
                background: "#f5f5f5",
                borderRadius: "8px",
                marginBottom: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              {product.image_url ? (
                <img
                  src={product.image_url}
                  alt={product.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <span style={{ color: "#999" }}>No Image</span>
              )}
            </div>

            <h3 style={{ margin: "10px 0 5px" }}>{product.name}</h3>

            <p
              style={{
                color: "#666",
                fontSize: "14px",
                flexGrow: 1,
              }}
            >
              {product.description}
            </p>

            <p
              style={{
                fontWeight: "bold",
                fontSize: "18px",
                margin: "10px 0",
              }}
            >
              ₹{product.price}
            </p>

            <button
              onClick={() => addToCart(product)}
              style={{
                background: "#1976d2",
                color: "#fff",
                border: "none",
                padding: "10px",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}