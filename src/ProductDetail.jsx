import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "./supabase";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single();

    if (!error) setProduct(data);
  };

  const addToCart = async () => {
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

    alert("Added to cart");
  };

  if (!product) return <p style={{ padding: "40px" }}>Loading...</p>;

  return (
    <div
      style={{
        background: "#f4f6f8",
        minHeight: "100vh",
        padding: "40px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "10px",
          maxWidth: "700px",
          width: "100%",
          boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
        }}
      >
        <button
          onClick={() => navigate("/user")}
          style={{
            marginBottom: "20px",
            background: "#eee",
            border: "none",
            padding: "8px 12px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          ← Back
        </button>

        {product.image_url && (
          <img
            src={product.image_url}
            alt=""
            style={{
              width: "100%",
              height: "300px",
              objectFit: "cover",
              borderRadius: "8px",
              marginBottom: "20px",
            }}
          />
        )}

        <h1>{product.name}</h1>
        <h2 style={{ color: "#1976d2" }}>₹{product.price}</h2>
        <p style={{ color: "#666", marginTop: "10px" }}>
          {product.description}
        </p>

        <button
          onClick={addToCart}
          style={{
            marginTop: "20px",
            background: "#1976d2",
            color: "#fff",
            border: "none",
            padding: "12px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
            width: "100%",
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}