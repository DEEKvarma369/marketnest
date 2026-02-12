import { useState } from "react";
import { supabase } from "./supabase";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); // default role
  const navigate = useNavigate();

  const handleSignup = async () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    // Step 1: Create Auth user
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      return;
    }

    const user = data.user;

    // Step 2: Insert into profiles table
    const { error: profileError } = await supabase.from("profiles").insert([
      {
        id: user.id,
        name,
        role,
      },
    ]);

    if (profileError) {
      alert(profileError.message);
      return;
    }

    alert("Signup successful!");

    // Redirect based on role
    if (role === "brand") {
      navigate("/brand");
    } else {
      navigate("/user");
    }
  };

  return (
    <div
      style={{
        background: "#f4f6f8",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Signup Card */}
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "#fff",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        }}
      >
        <h1 style={{ marginBottom: "5px" }}>Create Account</h1>
        <p style={{ color: "#666", marginBottom: "25px" }}>
          Join the marketplace
        </p>

        {/* Name */}
        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />

        {/* Role Selection */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={inputStyle}
        >
          <option value="user">User (Buyer)</option>
          <option value="brand">Brand (Seller)</option>
        </select>

        {/* Button */}
        <button
          onClick={handleSignup}
          style={{
            width: "100%",
            background: "#1976d2",
            color: "#fff",
            border: "none",
            padding: "12px",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          Sign Up
        </button>

        <p
  style={{
    textAlign: "center",
    marginTop: "20px",
    color: "#666",
    fontSize: "14px",
  }}
>
  Already have an account?{" "}
  <span
    onClick={() => navigate("/")}
    style={{
      color: "#1976d2",
      fontWeight: "bold",
      cursor: "pointer",
      textDecoration: "underline",
    }}
  >
    Login
  </span>
</p>

      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
};