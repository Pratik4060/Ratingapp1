import { Star, MapPin, Mail, TrendingUp, Award } from "lucide-react";

interface StoreCardProps {
  store: any;
  onRating?: (rating: number) => void;
  userRating?: number | null;
  readonly?: boolean;
}

export default function StoreCard({
  store,
  onRating,
  userRating,
  readonly = false,
}: StoreCardProps) {
  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return "text-green-600 bg-green-50";
    if (rating >= 4.0) return "text-blue-600 bg-blue-50";
    if (rating >= 3.0) return "text-yellow-600 bg-yellow-50";
    return "text-orange-600 bg-orange-50";
  };

  return (
    <div className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
      {/* Card Header with Gradient */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>

        <div className="relative z-10">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-white font-bold text-xl mb-1 line-clamp-1">
                {store.name}
              </h3>
              <p className="text-blue-100 text-sm flex items-center gap-1">
                <Mail className="h-3 w-3" />
                {store.email}
              </p>
            </div>
            {store.avgRating && (
              <div
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl ${getRatingColor(store.avgRating)}`}
              >
                <Star className="h-4 w-4 fill-current" />
                <span className="font-bold text-lg">
                  {store.avgRating.toFixed(1)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5">
        {/* Address */}
        <div className="flex items-start gap-2 mb-4 pb-3 border-b border-gray-100">
          <MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <p className="text-gray-600 text-sm leading-relaxed">
            {store.address}
          </p>
        </div>

        {/* Rating Section */}
        <div className="space-y-3">
          {store.avgRating && (
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">Popularity Score</span>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3 w-3 ${i < Math.floor(store.avgRating) ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* User Rating Section */}
          {!readonly && userRating !== undefined && (
            <div className="pt-3 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-blue-500" />
                  <span className="text-sm font-medium text-gray-700">
                    Your Rating
                  </span>
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => onRating?.(star)}
                      className="focus:outline-none transform hover:scale-110 transition-all duration-200"
                    >
                      <Star
                        className={`h-6 w-6 transition-all ${
                          star <= (userRating || 0)
                            ? "text-yellow-500 fill-yellow-500 drop-shadow-sm"
                            : "text-gray-300 hover:text-gray-400"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              {userRating && userRating > 0 && (
                <p className="text-xs text-green-600 mt-2 text-right">
                  ✓ Rating submitted
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
