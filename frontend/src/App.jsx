import { useState, useEffect, useCallback } from 'react'
import { Routes, Route, useNavigate, Link } from 'react-router-dom'
import api from './api'
import ListingCard from './components/ListingCard'
import Categories from './components/Categories'
import ListingDetail from './pages/ListingDetail'
import Login from './pages/Login'
import Signup from './pages/Signup'
import MyBookings from './pages/MyBookings'
import UploadListing from './pages/UploadListing'
import { Home as HomeIcon, Search, Menu, UserCircle, PlusCircle, Briefcase, Globe } from 'lucide-react'

// --- PREMIUM HOME PAGE COMPONENT ---
const HomePage = ({ listings, loading, activeCategory, setActiveCategory, searchQuery }) => (
  <main className="max-w-[1600px] mx-auto px-6 md:px-10 lg:px-20 py-4">
    <Categories activeCategory={activeCategory} onSelectCategory={setActiveCategory} />
    
    {loading ? (
      <div className="flex flex-col items-center justify-center py-40 text-gray-400">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-100 border-t-[#FF5A5F] mb-4"></div>
        <p className="font-medium tracking-wide">Finding perfect places...</p>
      </div>
    ) : (
      <div className="mt-4">
        {listings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-6 gap-y-10 animate-in fade-in duration-700">
            {listings.map((item) => (
              <ListingCard key={item.id} listing={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-800">
              No results {searchQuery ? `for "${searchQuery}"` : "found"}
            </h2>
            <p className="text-gray-500 mt-2">Try adjusting your filters or searching a different area.</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-6 px-8 py-3 bg-black text-white rounded-xl font-bold hover:scale-105 transition-transform active:scale-95"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    )}
  </main>
);

function App() {
  const [listings, setListings] = useState([])
  const [status, setStatus] = useState("Checking...")
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [showMenu, setShowMenu] = useState(false)
  const navigate = useNavigate();

  const isAuthenticated = !!localStorage.getItem("access");

  // Using useCallback to prevent unnecessary re-renders
  const fetchListings = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (activeCategory) params.append('category', activeCategory);
      if (searchQuery) params.append('location', searchQuery);
      
      const res = await api.get(`/api/listings/?${params.toString()}`);
      setListings(res.data);
      setStatus("Connected 🚀");
    } catch (error) {
      console.error("Fetch Error:", error); // Use the error to satisfy ESLint
      setStatus("Offline ❌");
    } finally {
      setLoading(false);
    }
  }, [activeCategory, searchQuery]);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-[#222222]">
      {/* --- PREMIUM NAVBAR --- */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b pt-4 pb-6 px-6 md:px-10 lg:px-20 transition-all duration-300">
        <div className="max-w-[1600px] mx-auto flex justify-between items-center mb-5">
          {/* Logo */}
          <div 
            className="flex items-center gap-1 text-[#FF5A5F] cursor-pointer hover:opacity-80 transition"
            onClick={() => { setActiveCategory(null); setSearchQuery(""); navigate('/'); }} 
          >
            <HomeIcon size={34} strokeWidth={2.5} />
            <span className="hidden lg:block font-extrabold text-2xl tracking-tighter">airbnb</span>
          </div>

          {/* Desktop Nav Center */}
          <div className="hidden md:flex items-center gap-8 font-semibold text-gray-500">
            <span className="text-black cursor-pointer relative after:content-[''] after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-full after:bg-black">Stays</span>
            <span className="hover:text-black transition cursor-pointer">Experiences</span>
            <span className="hover:text-black transition cursor-pointer">Online Experiences</span>
          </div>

          {/* User Side */}
          <div className="flex items-center gap-3">
            <Link to="/upload" className="hidden md:block hover:bg-gray-100 p-3 rounded-full cursor-pointer transition text-sm font-semibold">
              Airbnb your home
            </Link>
            <div className="hover:bg-gray-100 p-3 rounded-full cursor-pointer transition">
              <Globe size={18} />
            </div>
            
            <div className="relative">
              <button 
                onClick={() => setShowMenu(!showMenu)}
                className="flex items-center gap-3 p-2 border border-gray-300 rounded-full hover:shadow-lg transition bg-white"
              >
                <Menu size={18} className="ml-1" />
                <div className="bg-gray-500 rounded-full text-white">
                  <UserCircle size={32} strokeWidth={1.5} />
                </div>
              </button>

              {showMenu && (
                <div className="absolute right-0 mt-3 w-64 bg-white border border-gray-100 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.12)] py-3 z-[100] animate-in fade-in zoom-in-95 duration-200">
                  {!isAuthenticated ? (
                    <>
                      <Link to="/login" className="block px-4 py-3 hover:bg-gray-50 font-bold transition">Login</Link>
                      <Link to="/signup" className="block px-4 py-3 hover:bg-gray-50 transition border-b mb-2">Sign up</Link>
                      <Link to="/upload" className="block px-4 py-3 hover:bg-gray-50 transition">Airbnb your home</Link>
                      <div className="px-4 py-3 hover:bg-gray-50 transition cursor-pointer">Help Center</div>
                    </>
                  ) : (
                    <>
                      <Link to="/my-bookings" className="px-4 py-3 hover:bg-gray-50 flex items-center gap-3 font-bold transition"><Briefcase size={18}/> My Trips</Link>
                      <Link to="/upload" className="px-4 py-3 hover:bg-gray-50 flex items-center gap-3 transition"><PlusCircle size={18}/> Airbnb my home</Link>
                      <hr className="my-2" />
                      <button onClick={handleLogout} className="w-full text-left px-4 py-3 hover:bg-gray-50 text-red-600 font-medium transition">Logout</button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* --- DYNAMIC SEARCH BAR --- */}
        <div className="max-w-[1600px] mx-auto flex justify-center">
          <div className="flex items-center border border-gray-200 shadow-[0_3px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_3px_15px_rgba(0,0,0,0.15)] transition-all rounded-full py-1.5 pl-8 pr-2 gap-4 w-full max-w-3xl bg-white">
            <div className="flex flex-col flex-1 border-r border-gray-200">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-800">Where</label>
              <input 
                type="text" 
                placeholder="Search destinations" 
                className="text-sm text-gray-800 outline-none w-full bg-transparent placeholder:text-gray-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="hidden sm:flex flex-col flex-1 border-r border-gray-200">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-800">Check in</label>
              <span className="text-sm text-gray-400 font-medium">Add dates</span>
            </div>
            <div className="flex flex-col flex-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-800">Who</label>
              <span className="text-sm text-gray-400 font-medium">Add guests</span>
            </div>
            <button className="bg-[#FF5A5F] p-4 rounded-full text-white hover:bg-[#E31C5F] transition-all transform active:scale-90">
              <Search size={16} strokeWidth={4} />
            </button>
          </div>
        </div>
      </header>

      {/* --- CONTENT ROUTES --- */}
      <div className="pb-20">
        <Routes>
          <Route path="/" element={
            <HomePage 
              listings={listings} 
              loading={loading} 
              activeCategory={activeCategory} 
              setActiveCategory={setActiveCategory}
              searchQuery={searchQuery}
            />
          } />
          <Route path="/listing/:id" element={<ListingDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/upload" element={<UploadListing />} />
        </Routes>
      </div>

      {/* --- MINIMAL STATUS TOAST --- */}
      <div className="fixed bottom-6 left-6 z-50">
        <div className={`px-5 py-2.5 rounded-2xl shadow-2xl text-[10px] uppercase tracking-widest font-black transition-all duration-700 ${status.includes('🚀') ? 'bg-[#222222] text-white' : 'bg-red-600 text-white'}`}>
          <div className="flex items-center gap-2">
            <div className={`h-1.5 w-1.5 rounded-full animate-pulse ${status.includes('🚀') ? 'bg-green-400' : 'bg-white'}`}></div>
            {status}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App