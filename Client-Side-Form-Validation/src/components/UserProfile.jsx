import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      try {
        const { data } = await supabase.auth.getUser();
        if (data?.user) {
          setUser(data.user);
        }
      } catch (err) {
        console.error("Error fetching user:", err);
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, []);

  if (loading) return <div className="absolute top-4 right-4 text-xs text-gray-400">Loading profile...</div>;
  if (!user) return <div className="absolute top-4 right-4 text-xs text-red-400">Not logged in</div>;

  return (
    <div className="absolute top-4 right-4 flex items-center gap-3 bg-white py-1.5 px-3 rounded-full shadow-sm border border-gray-200">
      {/* Profile Image */}
      <img
        src={
          user.user_metadata?.avatar_url ||
          `https://api.dicebear.com/7.x/bottts/svg?seed=${user.email}`
        }
        alt="profile"
        className="w-8 h-8 rounded-full bg-gray-100 object-cover"
      />

      {/* Name / Email */}
      <span className="font-medium text-sm text-gray-700">
        {user.user_metadata?.full_name || user.email}
      </span>
    </div>
  );
};

export default UserProfile;