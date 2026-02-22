import { Star, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import api from "../api";

const ListingCard = ({ listing }) => {
  /** * VRO NOTE: We initialize state from the prop. 
   * If the listing object is completely replaced by the parent, 
   * we use the key prop in the parent to reset this component.
   */
  const [isFavorite, setIsFavorite] = useState(listing.is_favorite || false);

  // Handle image URL logic
  const imageUrl = listing.image?.startsWith('http') 
    ? listing.image 
    : `http://127.0.0.1:8000${listing.image}`;

  const handleFavorite = async (e) => {
    e.preventDefault(); // Stop the Link from navigating
    e.stopPropagation(); // Double safety to prevent event bubbling
    
    try {
      const res = await api.post(`/api/listings/${listing.id}/favorite/`);
      // Update our local UI state based on backend response
      setIsFavorite(res.data.is_favorite);
    } catch (error) {
      console.error("Favorite Error:", error);
      alert("Please login to save favorites, vro! 🔑");
    }
  };

  return (
    <Link to={`/listing/${listing.id}`} className="group cursor-pointer">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-200">
        <img 
          src={imageUrl} 
          alt={listing.title}
          className="h-full w-full object-cover transition group-hover:scale-105"
        />
        
        {/* Heart Icon Button */}
        <button 
          type="button"
          onClick={handleFavorite}
          className="absolute top-3 right-3 transition-transform active:scale-90 z-10 p-1"
        >
          <Heart 
            size={24} 
            strokeWidth={2} 
            fill={isFavorite ? "#FF5A5F" : "rgba(0,0,0,0.3)"} 
            className={isFavorite ? "text-[#FF5A5F]" : "text-white"}
          />
        </button>
      </div>
      
      <div className="mt-2 flex justify-between items-start">
        <h3 className="font-semibold text-[15px]">{listing.location}</h3>
        <div className="flex items-center gap-1 text-sm">
          <Star size={14} fill="black" /> 
          <span>4.9</span>
        </div>
      </div>
      
      <p className="text-gray-500 text-[14px] line-clamp-1">{listing.title}</p>
      <p className="mt-1 text-[15px]">
        <span className="font-bold">₹{listing.price_per_night}</span> night
      </p>
    </Link>
  );
};

export default ListingCard;