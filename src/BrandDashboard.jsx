import { useState, useEffect } from "react";
import { supabase } from "./supabase";

export default function BrandDashboard() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [products, setProducts] = useState([]);

  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    price: "",
    description: "",
    image_url: "",
  });

  useEffect(() => {
    fetchMyProducts();
  }, []);

  // Fetch brand products
  const fetchMyProducts = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("brand_id", user.id);

    if (!error) setProducts(data);
  };

  // Add product
  const addProduct = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { error } = await supabase.from("products").insert([
      {
        name,
        price,
        description,
        image_url: imageUrl,
        brand_id: user.id,
      },
    ]);

    if (!error) {
      setName("");
      setPrice("");
      setDescription("");
      setImageUrl("");
      fetchMyProducts();
    }
  };

  // Delete product
  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm("Delete this product?");
    if (!confirmDelete) return;

    await supabase.from("products").delete().eq("id", id);
    fetchMyProducts();
  };

  // Start editing
  const startEdit = (product) => {
    setEditingId(product.id);
    setEditData({
      name: product.name,
      price: product.price,
      description: product.description,
      image_url: product.image_url,
    });
  };

  // Save edit
  const saveEdit = async () => {
    await supabase
      .from("products")
      .update(editData)
      .eq("id", editingId);

    setEditingId(null);
    fetchMyProducts();
  };

  return (
    <div style={{ padding: "40px", background: "#f4f6f8", minHeight: "100vh" }}>
      <h1>Brand Dashboard</h1>

      {/* Add Product */}
      <div style={formCard}>
        <input
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={inputStyle}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={inputStyle}
        />
        <input
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          style={inputStyle}
        />

        <button onClick={addProduct} style={primaryBtn}>
          Add Product
        </button>
      </div>

      {/* Product List */}
      <h2>My Products</h2>

      {products.length === 0 ? (
        <p>No products added yet</p>
      ) : (
        <div style={grid}>
          {products.map((p) => (
            <div key={p.id} style={card}>
              {editingId === p.id ? (
                <>
                  <input
                    value={editData.name}
                    onChange={(e) =>
                      setEditData({ ...editData, name: e.target.value })
                    }
                    style={inputStyle}
                  />
                  <input
                    type="number"
                    value={editData.price}
                    onChange={(e) =>
                      setEditData({ ...editData, price: e.target.value })
                    }
                    style={inputStyle}
                  />
                  <input
                    value={editData.description}
                    onChange={(e) =>
                      setEditData({ ...editData, description: e.target.value })
                    }
                    style={inputStyle}
                  />
                  <input
                    value={editData.image_url}
                    onChange={(e) =>
                      setEditData({ ...editData, image_url: e.target.value })
                    }
                    style={inputStyle}
                  />

                  <button onClick={saveEdit} style={primaryBtn}>
                    Save
                  </button>
                </>
              ) : (
                <>
                  {p.image_url && (
                    <img
                      src={p.image_url}
                      alt=""
                      style={imageStyle}
                    />
                  )}
                  <h3>{p.name}</h3>
                  <p>₹{p.price}</p>
                  <p style={{ color: "#666" }}>{p.description}</p>

                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      onClick={() => startEdit(p)}
                      style={editBtn}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteProduct(p.id)}
                      style={deleteBtn}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* Styles */

const formCard = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  marginBottom: "30px",
  maxWidth: "400px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
  gap: "20px",
};

const card = {
  background: "#fff",
  padding: "15px",
  borderRadius: "10px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
};

const inputStyle = {
  width: "100%",
  padding: "8px",
  marginBottom: "8px",
  borderRadius: "6px",
  border: "1px solid #ddd",
};

const primaryBtn = {
  background: "#1976d2",
  color: "#fff",
  border: "none",
  padding: "8px",
  borderRadius: "6px",
  cursor: "pointer",
  width: "100%",
};

const editBtn = {
  flex: 1,
  background: "#ffa726",
  color: "#fff",
  border: "none",
  padding: "8px",
  borderRadius: "6px",
  cursor: "pointer",
};

const deleteBtn = {
  flex: 1,
  background: "#e53935",
  color: "#fff",
  border: "none",
  padding: "8px",
  borderRadius: "6px",
  cursor: "pointer",
};

const imageStyle = {
  width: "100%",
  height: "150px",
  objectFit: "cover",
  borderRadius: "8px",
  marginBottom: "10px",
};