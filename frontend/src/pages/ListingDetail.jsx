import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";
import { Star, MapPin, Share, Heart, ChevronLeft, MessageCircle } from "lucide-react";
import ChatModal from "../components/ChatModal";

// Date Range Picker Imports
import { DateRange } from 'react-date-range';
import { format, differenceInDays } from 'date-fns';
import 'react-date-range/dist/styles.css'; 
import 'react-date-range/dist/theme/default.css';

const ListingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);
  const [showChat, setShowChat] = useState(false);
  
  // Review & Rating State
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  // Calendar State
  const [dateRange, setDateRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection'
    }
  ]);

  // Use a helper function for refreshing data (e.g., after a review)
  // But define the core logic inside useEffect to stop cascading renders
  const loadData = async () => {
    try {
      const res = await api.get(`/api/listings/${id}/`);
      setListing(res.data);
    } catch (err) {
      console.error("Vro, fetch error:", err);
    }
  };

  useEffect(() => {
    let isMounted = true;
    
    const fetchDetails = async () => {
      try {
        const res = await api.get(`/api/listings/${id}/`);
        if (isMounted) setListing(res.data);
      } catch (err) {
        console.error("Error fetching listing:", err);
      }
    };

    fetchDetails();

    return () => { isMounted = false; };
  }, [id]); // Only depend on ID to prevent loops

  if (!listing) return <div className="p-10 text-center text-xl font-bold animate-pulse">Loading house vibes... 🏡</div>;

  const nightsCount = differenceInDays(dateRange[0].endDate, dateRange[0].startDate) || 1;
  const totalPrice = listing.price_per_night * nightsCount;

  const getImageUrl = (path) => {
    if (!path) return "https://via.placeholder.com/800x400?text=No+Image+Found";
    if (path.startsWith("http")) return path; 
    return `http://127.0.0.1:8000${path}`; 
  };

  const handleBooking = async () => {
    try {
      const bookingData = {
        listing_id: id,
        check_in: format(dateRange[0].startDate, 'yyyy-MM-dd'),
        check_out: format(dateRange[0].endDate, 'yyyy-MM-dd'),
        total_price: totalPrice
      };
      await api.post("/api/bookings/", bookingData);
      alert("House Booked! Pack your bags! 🧳✈️");
      navigate('/my-bookings');
    } catch (err) {
      console.error("Booking error:", err);
      alert("You need to login first, vro!");
      navigate('/login');
    }
  };

  const submitReview = async () => {
    if (!comment.trim()) return;
    try {
      await api.post(`/api/listings/${id}/review/`, { rating, comment });
      alert("Review posted! ⭐");
      setComment("");
      loadData(); // Manual refresh after interaction
    } catch (err) {
      console.error("Review error:", err);
      alert("Failed to post review. Are you logged in?");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <button onClick={() => navigate(-1)} className="mb-4 flex items-center gap-2 hover:bg-gray-100 p-2 px-4 rounded-full transition font-medium">
        <ChevronLeft size={20} /> Back
      </button>

      <div className="flex justify-between items-start">
        <h1 className="text-3xl font-semibold">{listing.title}</h1>
        <div className="flex gap-4">
            <button className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-lg underline transition"><Share size={16}/> Share</button>
            <button className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-lg underline transition"><Heart size={16}/> Save</button>
        </div>
      </div>
      
      <div className="flex gap-4 mt-2 text-sm font-medium">
         <span className="flex items-center gap-1"><Star size={16} fill="black"/> {listing.reviews?.length > 0 ? "4.9" : "New"} · {listing.reviews?.length || 0} reviews</span>
         <span className="underline flex items-center gap-1 cursor-pointer"><MapPin size={16}/> {listing.location}</span>
      </div>

      <div className="mt-6 rounded-2xl overflow-hidden h-[500px] shadow-lg group">
        <img src={getImageUrl(listing.image)} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-1000" alt={listing.title} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-10">
        <div className="md:col-span-2">
          <div className="flex justify-between items-center border-b pb-8">
            <div>
                <h2 className="text-2xl font-semibold">Hosted by {listing.owner_name || "Vro"} 👑</h2>
                <p className="text-gray-500 text-sm mt-1">10 guests · Entire home · 2 beds · 1 private bath</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-tr from-[#FF5A5F] to-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-md uppercase">
                {listing.owner_name?.charAt(0) || "V"}
            </div>
          </div>
          
          <div className="py-8 border-b">
            <h3 className="font-semibold text-2xl mb-4">Select dates</h3>
            <div className="border rounded-2xl p-2 inline-block bg-white shadow-sm overflow-hidden">
                <DateRange
                    ranges={dateRange}
                    onChange={item => setDateRange([item.selection])}
                    moveRangeOnFirstSelection={false}
                    rangeColors={['#FF5A5F']}
                    minDate={new Date()}
                    direction="horizontal"
                />
            </div>
          </div>

          <div className="py-8 border-b">
            <h3 className="font-semibold text-lg">About this space</h3>
            <p className="mt-4 text-gray-700 leading-relaxed text-lg whitespace-pre-line">{listing.description}</p>
          </div>

          {/* Review Section */}
          <div className="py-8 border-b">
            <h3 className="text-2xl font-bold mb-6">What guests are saying</h3>
            <div className="bg-gray-50 p-6 rounded-2xl mb-8">
              <h4 className="font-bold mb-4">Add your experience</h4>
              <div className="flex gap-2 mb-4">
                {[1, 2, 3, 4, 5].map((num) => (
                  <Star key={num} size={24} className="cursor-pointer" fill={rating >= num ? "#FF5A5F" : "none"} color={rating >= num ? "#FF5A5F" : "gray"} onClick={() => setRating(num)} />
                ))}
              </div>
              <textarea className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-[#FF5A5F]" placeholder="How was the vibe, vro?" rows="3" value={comment} onChange={(e) => setComment(e.target.value)} />
              <button onClick={submitReview} className="bg-black text-white px-6 py-2 rounded-lg mt-3 font-bold hover:bg-gray-800 transition">Submit Review</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {listing.reviews?.map((r) => (
                <div key={r.id} className="pb-2">
                  <p className="font-bold">{r.username}</p>
                  <div className="flex text-[#FF5A5F] my-1">
                    {Array(r.rating).fill().map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-gray-600 text-sm">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="py-8">
            <button onClick={() => setShowChat(true)} className="flex items-center gap-2 border-2 border-black px-6 py-3 rounded-xl font-bold hover:bg-black hover:text-white transition active:scale-95 shadow-sm">
                <MessageCircle size={20} /> Chat with the Host
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="border p-6 rounded-2xl shadow-2xl sticky top-24 bg-white border-gray-100">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <span className="text-2xl font-bold">₹{listing.price_per_night}</span>
                    <span className="text-gray-500 ml-1">night</span>
                </div>
                <div className="text-sm font-semibold flex items-center gap-1"><Star size={14} fill="black"/> 4.9</div>
            </div>

            <div className="border rounded-xl mb-4 text-[11px] font-bold overflow-hidden">
                <div className="grid grid-cols-2 border-b">
                    <div className="p-3 border-r hover:bg-gray-50 cursor-pointer">
                        <p className="text-black uppercase">CHECK-IN</p>
                        <p className="text-gray-500 font-normal">{format(dateRange[0].startDate, 'MM/dd/yyyy')}</p>
                    </div>
                    <div className="p-3 hover:bg-gray-50 cursor-pointer">
                        <p className="text-black uppercase">CHECKOUT</p>
                        <p className="text-gray-500 font-normal">{format(dateRange[0].endDate, 'MM/dd/yyyy')}</p>
                    </div>
                </div>
            </div>

            <button onClick={handleBooking} className="w-full bg-[#FF5A5F] text-white font-bold py-3.5 rounded-lg mt-2 text-lg active:scale-95 transition shadow-lg hover:bg-[#e34c51]">
                Reserve Now
            </button>
            
            <div className="mt-6 space-y-3">
                <div className="flex justify-between text-gray-600">
                    <span className="underline">₹{listing.price_per_night} x {nightsCount} nights</span>
                    <span>₹{totalPrice}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-4 border-t mt-4 border-gray-100">
                    <span>Total before taxes</span>
                    <span>₹{totalPrice}</span>
                </div>
            </div>
          </div>
        </div>
      </div>

      {showChat && (
        <ChatModal 
          listing={listing} 
          hostId={listing.owner} 
          onClose={() => setShowChat(false)} 
        />
      )}
    </div>
  );
};

export default ListingDetail;