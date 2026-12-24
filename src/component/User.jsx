
import React, { useEffect, useState } from "react";
import {
  Mail,
  Settings,
  Edit3,
  LogOut,
  User as UserIcon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../backend/api.js";

const UserProfilePage = () => {
  const navigate = useNavigate();

  const [loggedInUser, setLoggedInUser] = useState(null);
  const [itemsListed, setItemsListed] = useState(0);
  const [loadingItems, setLoadingItems] = useState(true);

  // Load actual logged-in user
  useEffect(() => {
    const loadUser = () => {
      try {
        const storedUser = localStorage.getItem("user");
        setLoggedInUser(storedUser ? JSON.parse(storedUser) : null);
      } catch (error) {
        console.error("Error loading user:", error);
        setLoggedInUser(null);
      }
    };

    loadUser();

    window.addEventListener("authChanged", loadUser);
    window.addEventListener("storage", loadUser);

    return () => {
      window.removeEventListener("authChanged", loadUser);
      window.removeEventListener("storage", loadUser);
    };
  }, []);

  // Fetch actual product count
  useEffect(() => {
    const fetchMyItems = async () => {
      try {
        const response = await api.get("/products/my");
        setItemsListed(response.data.count || 0);
      } catch (error) {
        console.error("Error fetching My Items:", error);
      } finally {
        setLoadingItems(false);
      }
    };

    fetchMyItems();
  }, []);

  // Logout
  const handleLogout = async () => {
    const refreshToken = localStorage.getItem("refreshToken");

    try {
      if (refreshToken) {
        await api.post("/auth/logout", { refreshToken });
      }
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");

      window.dispatchEvent(new Event("authChanged"));
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-xl p-8 relative">

          <div className="absolute top-6 right-6 flex gap-3">
            <button
              className="p-2 bg-orange-100 rounded-full hover:bg-orange-200 transition"
              title="Edit Profile"
            >
              <Edit3 className="w-5 h-5 text-orange-600" />
            </button>

            <button
              onClick={handleLogout}
              className="p-2 bg-red-100 rounded-full hover:bg-red-200 transition"
              title="Logout"
            >
              <LogOut className="w-5 h-5 text-red-600" />
            </button>
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">

            {/* Avatar */}
            <div className="w-36 h-36 rounded-full bg-orange-100 border-4 border-white shadow-lg flex items-center justify-center">
              <UserIcon className="w-20 h-20 text-orange-500" />
            </div>

            {/* User Info */}
            <div className="flex-1 space-y-4 text-center md:text-left">

              <h2 className="text-3xl font-bold text-gray-900">
                {loggedInUser?.username || "CampusCart User"}
              </h2>

              <p className="text-gray-600">
                Welcome to your CampusCart profile.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700 mt-6">

                <div className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-orange-500" />
                  <span>
                    {loggedInUser?.email || "Email unavailable"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-orange-500" />
                  <span>
                    Account Type: {loggedInUser?.role || "User"}
                  </span>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">

          {/* My Items */}
          <button
            onClick={() => navigate("/my-listings")}
            className="bg-white rounded-2xl shadow-lg p-6 text-center w-full hover:shadow-xl hover:-translate-y-1 transition cursor-pointer"
          >
            <div className="text-3xl font-bold text-orange-600">
              {loadingItems ? "..." : itemsListed}
            </div>

            <p className="text-gray-600">My Items</p>

            <p className="text-sm text-orange-500 mt-2">
              View My Listings →
            </p>
          </button>

          {/* Wishlist */}
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-orange-600">
              —
            </div>
            <p className="text-gray-600">Wishlist</p>
          </div>

          {/* User Rating */}
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-orange-600">
              —
            </div>
            <p className="text-gray-600">User Rating</p>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-12 border-t border-orange-200 pt-8 text-center text-gray-500">
          © {new Date().getFullYear()} CampusCart · All rights reserved
        </div>

      </div>
    </div>
  );
};

export default UserProfilePage;
