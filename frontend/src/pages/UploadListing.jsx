import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

const UploadListing = () => {
  const [formData, setFormData] = useState({ title: "", location: "", price: "", description: "" });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    data.append("title", formData.title);
    data.append("location", formData.location);
    data.append("price_per_night", formData.price);
    data.append("description", formData.description);
    if (image) data.append("image", image);

    try {
      await api.post("/api/listings/", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert("Home listed! Time to make bank 💸");
      navigate("/"); // Redirect to home to see the new listing
    } catch (err) {
      console.error("Upload Error:", err); // Fixed the unused 'err' error
      alert("Upload failed! Make sure all fields are filled.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-8 border rounded-2xl mt-10 shadow-sm bg-white">
      <h2 className="text-2xl font-bold mb-6">Airbnb your home</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input 
          type="text" required placeholder="Property Title (e.g. Beach House)" 
          className="border p-3 rounded-lg focus:outline-[#FF5A5F]" 
          onChange={e => setFormData({...formData, title: e.target.value})} 
        />
        <input 
          type="text" required placeholder="Location (e.g. Goa, India)" 
          className="border p-3 rounded-lg focus:outline-[#FF5A5F]" 
          onChange={e => setFormData({...formData, location: e.target.value})} 
        />
        <input 
          type="number" required placeholder="Price per night" 
          className="border p-3 rounded-lg focus:outline-[#FF5A5F]" 
          onChange={e => setFormData({...formData, price: e.target.value})} 
        />
        <textarea 
          required placeholder="Description" 
          className="border p-3 rounded-lg h-32 focus:outline-[#FF5A5F]" 
          onChange={e => setFormData({...formData, description: e.target.value})} 
        />
        <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-600">Upload Property Photo</label>
            <input 
                type="file" required accept="image/*"
                onChange={e => setImage(e.target.files[0])} 
                className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-[#FF5A5F] hover:file:bg-red-100" 
            />
        </div>
        <button 
          disabled={loading}
          className={`py-3 rounded-lg font-bold text-white transition ${loading ? 'bg-gray-400' : 'bg-[#FF5A5F] hover:bg-[#e34c51]'}`}
        >
          {loading ? "Uploading..." : "Post Listing"}
        </button>
      </form>
    </div>
  );
};

export default UploadListing;