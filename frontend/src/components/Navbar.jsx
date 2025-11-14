import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">MyWebsite</h1>
        <ul className="flex space-x-6">
          <li>
            <a href="/" className="hover:text-gray-200">
              Home
            </a>
          </li>
         
            <li>
            <a href="/products" className="hover:text-gray-200">
              Products
            </a>
            </li>
            <li>
            <a href="/login" className="hover:text-gray-200">
              Login
            </a>
            </li>
            <li>
            <a href="/signup" className="hover:text-gray-200">
              Signup
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
