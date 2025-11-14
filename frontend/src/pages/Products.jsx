import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { signOut as fbSignOut, auth } from "../firebase";

export default function Products({ user, setUser }) {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);

  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // ⭐ Load Products (Infinite Scroll)
  const fetchProducts = async () => {
    if (loading || !hasMore) return; // Avoid double calls

    setLoading(true);

    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/products`,
        {
          params: { page, limit, search },
        }
      );

      const newProducts = res.data.data || [];

      if (newProducts.length === 0) {
        setHasMore(false);
      } else {
        setProducts((prev) => [...prev, ...newProducts]);
        setPage((prev) => prev + 1);
      }
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  // ⭐ First load OR when search triggers
  useEffect(() => {
    setProducts([]);
    setPage(1);
    setHasMore(true);

    fetchProducts();
  }, [search]);

  // ⭐ Detect scroll to bottom
  useEffect(() => {
    const onScroll = () => {
      if (
        window.innerHeight + window.scrollY + 200 >=
        document.documentElement.scrollHeight
      ) {
        fetchProducts();
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [loading, hasMore]);

  // Search button
  const handleSearch = () => {
    setProducts([]);
    setPage(1);
    setHasMore(true);
    fetchProducts();
  };

  // Logout
  const handleLogout = async () => {
    try {
      await fbSignOut(auth);
    } catch (e) {
      console.log(e);
    }
    setUser(null);
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-5">

      {/* Header */}
      <header className="flex justify-between items-center mb-6 bg-white p-4 rounded shadow">
        {user && (
          <div className="flex items-center gap-4">
            {user.photo && (
              <img
                src={user.photo}
                alt={user.name}
                className="w-12 h-12 rounded-full shadow"
              />
            )}
            <div>
              <h2 className="font-bold text-lg">{user.name}</h2>
              <p className="text-gray-500 text-sm">{user.email}</p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="border p-2 rounded w-60 shadow-sm"
          />

          <button
            onClick={handleSearch}
            className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition"
          >
            Search
          </button>

          {user && (
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 text-white rounded shadow hover:bg-red-600 transition"
            >
              Logout
            </button>
          )}
        </div>
      </header>

      {/* Product Grid */}
      <main>
        {products.length === 0 && !loading && (
          <div className="text-center text-gray-600 text-xl mt-10">
            No products found
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-2 gap-y-3 place-items-center">

          {products.map((p) => (
            <div
              key={p._id}
              className="
                w-72
                bg-white p-5 
                rounded-xl shadow-md 
                hover:shadow-lg hover:brightness-105 
                transition-all duration-300
              "
            >
              <ProductCard product={p} />
            </div>
          ))}

        </div>

        {/* Loading indicator */}
        {loading && (
          <p className="text-center text-gray-600 text-lg py-6">
            Loading more products...
          </p>
        )}

        
      </main>
    </div>
  );
}
