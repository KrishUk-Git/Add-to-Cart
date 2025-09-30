import React from 'react';

const Navbar = ({ cartItemCount, onCartClick }) => {
  return (
    <nav className="bg-gray-800 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <h1 className="text-2xl font-bold">Krish Store</h1>
          <button
            onClick={onCartClick}
            className="relative bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full transition duration-300"
          >
            Cart
            {cartItemCount > 0 && (
              <span className="absolute top-0 right-0 -mt-2 -mr-2 bg-red-500 rounded-full text-xs w-6 h-6 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;