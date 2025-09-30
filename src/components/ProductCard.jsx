import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="border rounded-lg shadow-lg overflow-hidden bg-white flex flex-col">
      <div className="relative pb-[100%]"> {/* Aspect ratio container */}
        <img
          src={product.image}
          alt={product.title}
          className="absolute h-full w-full object-contain p-4"
        />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-lg font-semibold text-gray-800 truncate" title={product.title}>
          {product.title}
        </h2>
        <p className="text-gray-600 mt-2 flex-grow">{`$${product.price.toFixed(2)}`}</p>
        <button
          onClick={() => onAddToCart(product)}
          className="mt-4 w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition duration-300"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;