import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false); // Added loading state for better UX
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/api/token/", { username, password });
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      alert("Logged in! 🔥");
      navigate("/");
    } catch (err) {
      // Use 'err' to show more info in console
      console.error("Login Error details:", err.response?.data || err.message);
      alert("Invalid credentials, vro! Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-8 border rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6">Welcome back, vro</h2>
      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        <input 
          type="text" 
          placeholder="Username" 
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF5A5F]"
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input 
          type="password" 
          placeholder="Password" 
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF5A5F]"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button 
          disabled={loading}
          className={`bg-[#FF5A5F] text-white py-3 rounded-lg font-bold transition ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#e34c51]'}`}
        >
          {loading ? "Logging in..." : "Log In"}
        </button>
      </form>
    </div>
  );
};

export default Login;