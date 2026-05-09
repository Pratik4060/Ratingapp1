import { useState, useEffect } from "react";
import api from "../services/api";

export default function OwnerDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get("/dashboard/store-owner");
      setData(response.data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  if (!data?.hasStore) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
          You don't have a store registered yet. Please contact admin.
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Store Owner Dashboard</h1>

      <div className="card mb-8">
        <h2 className="text-2xl font-semibold mb-4">{data.storeName}</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-gray-500">Average Rating</p>
            <p className="text-4xl font-bold text-yellow-500">
              {data.averageRating
                ? data.averageRating.toFixed(1)
                : "No ratings yet"}{" "}
              ★
            </p>
          </div>
          <div>
            <p className="text-gray-500">Total Ratings Received</p>
            <p className="text-4xl font-bold text-blue-600">
              {data.totalRatings}
            </p>
          </div>
        </div>
      </div>

      {data.users.length > 0 && (
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">
            Users Who Rated Your Store
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left">User Name</th>
                  <th className="px-4 py-2 text-left">Email</th>
                  <th className="px-4 py-2 text-left">Rating</th>
                  <th className="px-4 py-2 text-left">Date</th>
                </tr>
              </thead>
              <tbody>
                {data.users.map((item: any, index: number) => (
                  <tr key={index} className="border-t">
                    <td className="px-4 py-2">{item.user.name}</td>
                    <td className="px-4 py-2">{item.user.email}</td>
                    <td className="px-4 py-2">
                      <span className="text-yellow-500 text-xl">★</span>{" "}
                      {item.rating}
                    </td>
                    <td className="px-4 py-2">
                      {new Date(item.submittedAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
