import React from 'react';

const CartModal = ({ cartItems, onClose, onRemoveFromCart }) => {
  if (!cartItems) {
    return null;
  }

  const totalCost = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    // Backdrop
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
      onClick={onClose}
    >
      {/* Modal Content */}
      <div
        className="bg-white rounded-lg shadow-xl w-11/12 md:w-2/3 lg:w-1/2 max-h-[85vh] flex flex-col"
        onClick={e => e.stopPropagation()} // Prevent closing when clicking inside modal
      >
        {/* Modal Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-2xl font-bold">Your Cart</h2>
          <button onClick={onClose} className="text-2xl font-bold">&times;</button>
        </div>

        {/* Modal Body */}
        <div className="p-4 overflow-y-auto">
          {cartItems.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className="flex items-center justify-between mb-4 border-b pb-2">
                <div className="flex items-center">
                  <img src={item.image} alt={item.title} className="w-16 h-16 object-contain mr-4" />
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-gray-600">{`$${item.price.toFixed(2)}`}</p>
                  </div>
                </div>
                <button
                  onClick={() => onRemoveFromCart(item.id)}
                  className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded text-sm"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        {cartItems.length > 0 && (
          <div className="flex justify-end items-center p-4 border-t">
            <h3 className="text-xl font-bold">Total: ${totalCost.toFixed(2)}</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;