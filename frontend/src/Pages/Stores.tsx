import { useState, useEffect } from "react";
import api from "../services/api";
import RatingStars from "../Components/RatingStars";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import {
  Search,
  Store,
  Star,
  MapPin,
  Filter,
  Award,
  TrendingUp,
} from "lucide-react";

interface Store {
  id: number;
  name: string;
  email: string;
  address: string;
  avgRating: number | null;
  userRating?: number | null;
}

export default function Stores() {
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchName, setSearchName] = useState("");
  const [searchAddress, setSearchAddress] = useState("");
  const [showFilters, setShowFilters] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchStores();
  }, [searchName, searchAddress]);

  const fetchStores = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchName) params.append("name", searchName);
      if (searchAddress) params.append("address", searchAddress);
      const response = await api.get(
        `/stores${params.toString() ? `?${params}` : ""}`,
      );
      setStores(response.data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRating = async (storeId: number, rating: number) => {
    try {
      await api.post("/ratings", { storeId, value: rating });
      toast.success("Rating submitted successfully! 🎉");
      fetchStores();
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Failed to submit rating");
    }
  };

  const clearSearch = () => {
    setSearchName("");
    setSearchAddress("");
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return "text-green-600 bg-green-50 border-green-200";
    if (rating >= 4.0) return "text-blue-600 bg-blue-50 border-blue-200";
    if (rating >= 3.0) return "text-yellow-600 bg-yellow-50 border-yellow-200";
    return "text-orange-600 bg-orange-50 border-orange-200";
  };

  const getRatingText = (rating: number) => {
    if (rating >= 4.5) return "Excellent";
    if (rating >= 4.0) return "Very Good";
    if (rating >= 3.0) return "Good";
    if (rating >= 2.0) return "Average";
    return "Poor";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl mb-4 backdrop-blur-sm">
              <Store className="h-8 w-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Discover Great Stores
            </h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Browse through our curated list of stores and share your
              experiences with ratings
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 -mt-8">
        {/* Search & Filters Card */}
        <div className="bg-white rounded-2xl shadow-xl mb-8 overflow-hidden">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-xl">
                  <Search className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    Find Stores
                  </h2>
                  <p className="text-sm text-gray-500">
                    Search by name or location
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <Filter className="h-5 w-5" />
              </button>
            </div>

            {showFilters && (
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Store Name
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      value={searchName}
                      onChange={(e) => setSearchName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Search by store name..."
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Address
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      value={searchAddress}
                      onChange={(e) => setSearchAddress(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Search by address..."
                    />
                  </div>
                </div>
              </div>
            )}

            {(searchName || searchAddress) && (
              <div className="mt-4 flex justify-end">
                <button
                  onClick={clearSearch}
                  className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <div className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
              {stores.length} {stores.length === 1 ? "Store" : "Stores"}
            </div>
            {(searchName || searchAddress) && (
              <span className="text-sm text-gray-500">found</span>
            )}
          </div>
          {stores.length > 0 && (
            <div className="text-sm text-gray-400">Showing all results</div>
          )}
        </div>

        {/* Store Listings */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Store className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <p className="mt-4 text-gray-500">Loading stores...</p>
          </div>
        ) : stores.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Store className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              No stores found
            </h3>
            <p className="text-gray-500">Try adjusting your search criteria</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stores.map((store) => (
              <div
                key={store.id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
              >
                {/* Store Header with Gradient */}
                <div className="relative">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-5">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-white font-bold text-xl mb-1 line-clamp-1">
                          {store.name}
                        </h3>
                        <p className="text-blue-100 text-sm flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {store.address.length > 50
                            ? `${store.address.substring(0, 50)}...`
                            : store.address}
                        </p>
                      </div>
                      {store.avgRating && (
                        <div
                          className={`px-3 py-1.5 rounded-xl ${getRatingColor(store.avgRating)} border`}
                        >
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-current" />
                            <span className="font-bold text-lg">
                              {store.avgRating.toFixed(1)}
                            </span>
                          </div>
                          <p className="text-xs opacity-75">
                            {getRatingText(store.avgRating)}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Store Body */}
                <div className="p-5">
                  {/* Rating Stats */}
                  {store.avgRating && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-gray-500" />
                          <span className="text-sm font-medium text-gray-700">
                            Popularity Score
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${
                                i < Math.floor(store.avgRating!)
                                  ? "text-yellow-500 fill-yellow-500"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-yellow-400 to-yellow-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${(store.avgRating / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* User Rating Section */}
                  {user?.role === "NORMAL_USER" && (
                    <div className="pt-3 border-t border-gray-100">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Award className="h-4 w-4 text-blue-500" />
                          <span className="text-sm font-medium text-gray-700">
                            Your Rating
                          </span>
                        </div>
                        {store.userRating && store.userRating > 0 && (
                          <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
                            Rating submitted
                          </span>
                        )}
                      </div>
                      <div className="flex justify-center py-2">
                        <RatingStars
                          rating={store.userRating || 0}
                          onRatingChange={(rating) =>
                            handleRating(store.id, rating)
                          }
                        />
                      </div>
                      {!store.userRating && (
                        <p className="text-xs text-gray-400 text-center mt-2">
                          Click on a star to rate this store
                        </p>
                      )}
                    </div>
                  )}

                  {/* Store ID (optional, for debugging) */}
                  {import.meta.env.NODE_ENV === "development" && (
                    <div className="mt-3 pt-2 text-xs text-gray-300 border-t border-gray-50">
                      Store ID: {store.id}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
