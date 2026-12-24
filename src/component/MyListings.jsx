
import React, { useEffect, useState } from "react";
import { Camera, Trash2 } from "lucide-react";
import api from "../backend/api.js";

const MyListings = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  // Fetch logged-in user's products
  const fetchMyProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/products/my");
      setProducts(response.data.products || []);

    } catch (err) {
      console.error("Fetch My Products Error:", err);
      setError(
        err.response?.data?.error ||
        err.response?.data?.message ||
        "Unable to load your products."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyProducts();
  }, []);

  // Delete product
  const handleDelete = async (productId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(productId);

      await api.delete(`/products/${productId}`);

      setProducts((previousProducts) =>
        previousProducts.filter(
          (product) => product._id !== productId
        )
      );

      alert("Product deleted successfully!");

    } catch (err) {
      console.error("Delete Product Error:", err);
      alert(
        err.response?.data?.message ||
        "Unable to delete product. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 py-10 px-4">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            My Listings
          </h1>

          <p className="text-gray-600 mt-2">
            Manage the products you have posted on CampusCart.
          </p>

          <p className="text-orange-600 font-semibold mt-3">
            Total Items: {products.length}
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-16 text-gray-600">
            Loading your listings...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="text-center py-16">
            <p className="text-red-600">{error}</p>

            <button
              onClick={fetchMyProducts}
              className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {products.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-2xl shadow-md overflow-hidden"
              >

                {/* Product Image */}
                <div className="h-56 bg-gray-100 flex items-center justify-center">
                  {product.images?.length > 0 ? (
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Camera className="w-16 h-16 text-gray-300" />
                  )}
                </div>

                {/* Product Details */}
                <div className="p-5">

                  <div className="flex justify-between gap-3 mb-3">
                    <h2 className="text-lg font-semibold text-gray-900">
                      {product.title}
                    </h2>

                    <span className="text-lg font-bold text-orange-500 whitespace-nowrap">
                      ₹{product.price}
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  <span className="inline-block bg-orange-100 text-orange-700 text-xs px-3 py-1 rounded-full mb-5">
                    {product.category}
                  </span>

                  {/* Delete Button */}
                  <button
                    onClick={() => handleDelete(product._id)}
                    disabled={deletingId === product._id}
                    className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-lg font-semibold transition disabled:opacity-50"
                  >
                    <Trash2 className="w-4 h-4" />

                    {deletingId === product._id
                      ? "Deleting..."
                      : "Delete Product"}
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <div className="bg-white rounded-2xl shadow-sm text-center py-16 px-5">
            <Camera className="w-14 h-14 text-gray-300 mx-auto mb-4" />

            <h2 className="text-xl font-semibold text-gray-900">
              No listings yet
            </h2>

            <p className="text-gray-600 mt-2">
              Products you post will appear here.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default MyListings;
