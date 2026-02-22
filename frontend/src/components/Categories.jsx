import { useEffect, useState } from "react";
import api from "../api";
import { 
  Flame, Waves, Mountain, Palmtree, Tent, 
  Castle, Snowflake, Home, Ship, TreePine 
} from "lucide-react";

// This maps your text categories to Lucide Icons
const iconMap = {
  'Trending': Flame,
  'Beachfront': Waves,
  'Mountain': Mountain,
  'Farms': Palmtree,
  'Camping': Tent,
  'Castles': Castle,
  'Arctic': Snowflake,
  'Lake': Ship,
  'Forest': TreePine,
  // Default icon if category name doesn't match
  'default': Home 
};

const Categories = ({ activeCategory, onSelectCategory }) => {
  const [dbCategories, setDbCategories] = useState([]);

  useEffect(() => {
    // Fetch unique categories from backend
    api.get("/api/categories/")
      .then(res => setDbCategories(res.data))
      .catch(err => console.error("Error fetching categories:", err));
  }, []);

  return (
    <div className="sticky top-[73px] z-40 bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-start gap-8 overflow-x-auto no-scrollbar py-4">
        {/* All/Clear Filter option */}
        <div 
          onClick={() => onSelectCategory(null)}
          className={`flex flex-col items-center gap-2 min-w-[70px] pb-2 border-b-2 cursor-pointer transition
            ${activeCategory === null ? 'border-black text-black' : 'border-transparent text-gray-500 hover:text-black'}`}
        >
          <Home size={24} />
          <span className="text-xs">All</span>
        </div>

        {dbCategories.map((catName) => {
          const IconComponent = iconMap[catName] || iconMap['default'];
          const isActive = activeCategory === catName;
          
          return (
            <div 
              key={catName} 
              onClick={() => onSelectCategory(catName)}
              className={`flex flex-col items-center justify-center gap-2 min-w-[70px] pb-2 border-b-2 cursor-pointer transition
                ${isActive 
                  ? 'border-black text-black font-semibold' 
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-black'
                }`}
            >
              <IconComponent size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-xs">{catName}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;