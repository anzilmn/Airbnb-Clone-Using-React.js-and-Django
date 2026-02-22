import { useEffect, useState } from "react";
import api from "../api";
import ListingCard from "../components/ListingCard";

const Wishlist = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/api/listings/?favorites=true")
      .then((res) => {
        setFavorites(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching wishlist:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-10 text-center">Loading your favorites... ❤️</div>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-8">Your Wishlist</h1>
      
      {favorites.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-xl font-semibold">No favorites yet, vro!</h2>
          <p className="text-gray-500">Click the heart on any home to save it here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favorites.map(item => (
            <ListingCard key={item.id} listing={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;