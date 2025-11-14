import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* Company Info */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Grass Store</h2>
          <p className="text-gray-400">
            We provide premium quality products with fast delivery and the best
            customer support. Shop trusted, shop smart!
          </p>

          <div className="flex gap-4 text-xl mt-5">
            <FaFacebook className="hover:text-white cursor-pointer" />
            <FaInstagram className="hover:text-white cursor-pointer" />
            <FaTwitter className="hover:text-white cursor-pointer" />
            <FaLinkedin className="hover:text-white cursor-pointer" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Products</li>
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
            <li className="hover:text-white cursor-pointer">Customer Support</li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Categories</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white cursor-pointer">Accessories</li>
            <li className="hover:text-white cursor-pointer">Grass Type-1</li>
            <li className="hover:text-white cursor-pointer">Grass Type-2</li>
            <li className="hover:text-white cursor-pointer">Home Decor</li>
            <li className="hover:text-white cursor-pointer">Trending Items</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Join Newsletter</h3>
          <p className="text-gray-400 mb-3">
            Subscribe to get updates, discounts & offers.
          </p>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-2 rounded bg-gray-800 text-gray-300 focus:outline-none"
          />

          <button className="mt-3 w-full bg-blue-600 hover:bg-blue-700 py-2 rounded text-white transition">
            Subscribe
          </button>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-gray-400">
        © {new Date().getFullYear()} Grass Store — All rights reserved.
      </div>
    </footer>
  );
}
