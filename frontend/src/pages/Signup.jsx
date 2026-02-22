import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({ username: "", password: "", email: "" });
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/register/", formData);
      alert("Account created! Now login, vro. 😎");
      navigate("/login");
    } catch (err) {
      console.error("Signup error:", err);
      alert("Something went wrong! Maybe the username is already taken?");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-8 border rounded-xl shadow-lg bg-white">
      <h2 className="text-2xl font-bold mb-6">Join the Tribe 🌍</h2>
      <form onSubmit={handleSignup} className="flex flex-col gap-4">
        <input 
          type="text" 
          placeholder="Username" 
          className="border p-3 rounded-lg focus:ring-2 focus:ring-[#FF5A5F] outline-none" 
          onChange={(e) => setFormData({...formData, username: e.target.value})} 
          required
        />
        <input 
          type="email" 
          placeholder="Email" 
          className="border p-3 rounded-lg focus:ring-2 focus:ring-[#FF5A5F] outline-none" 
          onChange={(e) => setFormData({...formData, email: e.target.value})} 
          required
        />
        <input 
          type="password" 
          placeholder="Password" 
          className="border p-3 rounded-lg focus:ring-2 focus:ring-[#FF5A5F] outline-none" 
          onChange={(e) => setFormData({...formData, password: e.target.value})} 
          required
        />
        <button className="bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition">
          Sign Up
        </button>
      </form>
      <p className="mt-4 text-sm text-center text-gray-600">
        Already have an account? <span onClick={() => navigate('/login')} className="underline cursor-pointer font-bold">Log in</span>
      </p>
    </div>
  );
};

export default Signup;