import { useEffect, useState } from "react";
import api from "../api";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // We hit the endpoint you just added to your Django urls.py
    api.get("/api/my-bookings/")
      .then(res => {
        setBookings(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Vro, bookings failed to load:", err);
        setLoading(false);
      });
  }, []);

  const getImageUrl = (path) => {
    if (!path) return "https://via.placeholder.com/300x200?text=No+Image";
    if (path.startsWith("http")) return path; 
    return `http://127.0.0.1:8000${path}`; 
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-10 text-center text-xl font-bold animate-pulse">
        Fetching your adventures... ✈️
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 animate-in fade-in duration-500">
      <h1 className="text-3xl font-bold mb-8">Your Trips 🧳</h1>
      
      {bookings.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed">
          <p className="text-gray-500 text-lg font-medium">No trips booked yet, vro.</p>
          <button 
            onClick={() => window.location.href = '/'}
            className="mt-4 bg-[#FF5A5F] text-white px-6 py-2 rounded-full font-bold hover:shadow-lg transition"
          >
            Explore Homes
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {bookings.map((b) => (
            <div 
              key={b.id} 
              className="border rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-sm hover:shadow-md transition bg-white group"
            >
              {/* Image Section */}
              <div className="w-full md:w-64 h-48 md:h-auto overflow-hidden">
                <img 
                  src={getImageUrl(b.image)} 
                  alt={b.listing_title}
                  className="w-full h-full object-cover group-hover:scale-105 duration-500"
                />
              </div>

              {/* Content Section */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-gray-800">{b.listing_title}</h3>
                    <span className="text-xs font-bold uppercase tracking-widest bg-green-100 text-green-700 px-2 py-1 rounded">
                      Confirmed
                    </span>
                  </div>
                  
                  <div className="mt-4 space-y-1">
                    <p className="text-gray-600 flex items-center gap-2">
                      <span className="font-semibold text-black">Check-in:</span> {b.check_in}
                    </p>
                    <p className="text-gray-600 flex items-center gap-2">
                      <span className="font-semibold text-black">Check-out:</span> {b.check_out}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t flex justify-between items-end">
                  <div>
                    <p className="text-xs text-gray-400">Total Price Paid</p>
                    <p className="text-2xl font-black text-[#FF5A5F]">₹{b.total_price}</p>
                  </div>
                  <button className="text-sm font-bold underline hover:text-black transition">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;