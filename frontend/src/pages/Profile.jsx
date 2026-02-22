import { useEffect, useState } from "react";
import api from "../api";
import { User, Home, Mail, Award } from "lucide-react";

const Profile = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.get("/api/profile/")
      .then(res => setProfile(res.data))
      .catch(err => console.log(err));
  }, []);

  if (!profile) return <div className="p-20 text-center">Loading your world...</div>;

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 flex flex-col md:flex-row gap-12">
      {/* Sidebar: Avatar & Basic Info */}
      <div className="w-full md:w-1/3 border p-8 rounded-3xl shadow-xl h-fit text-center">
        <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto overflow-hidden mb-4">
            {profile.avatar ? (
                <img src={profile.avatar} className="w-full h-full object-cover" />
            ) : (
                <User size={64} className="m-auto mt-8 text-gray-400" />
            )}
        </div>
        <h2 className="text-3xl font-bold">{profile.username}</h2>
        <p className="text-gray-500">Guest / Host</p>
      </div>

      {/* Main Content: Stats & Details */}
      <div className="flex-grow">
        <h1 className="text-4xl font-bold mb-8">About you</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="border p-6 rounded-2xl flex items-center gap-4">
            <Mail className="text-[#FF5A5F]" />
            <div>
              <p className="text-gray-500 text-sm">Email</p>
              <p className="font-semibold">{profile.email}</p>
            </div>
          </div>
          <div className="border p-6 rounded-2xl flex items-center gap-4">
            <Home className="text-[#FF5A5F]" />
            <div>
              <p className="text-gray-500 text-sm">Homes Hosted</p>
              <p className="font-semibold">{profile.listing_count} listings</p>
            </div>
          </div>
        </div>
        
        <div className="mt-10 p-8 bg-gray-50 rounded-3xl border border-dashed border-gray-300">
            <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                <Award /> Host Badges
            </h3>
            <p className="text-gray-600">You are on your way to becoming a Superhost! Keep listing homes to unlock more perks.</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;