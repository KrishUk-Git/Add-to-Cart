import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import CartModal from './components/CartModal';
import Spinner from './components/Spinner';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch products from API on component mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    const isItemInCart = cart.find(item => item.id === product.id);
    if (isItemInCart) {
      alert('Item already added to the cart');
    } else {
      setCart(prevCart => [...prevCart, product]);
    }
  };

  const handleRemoveFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const toggleModal = () => {
    setIsModalOpen(prevState => !prevState);
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar cartItemCount={cart.length} onCartClick={toggleModal} />

      <main className="container mx-auto px-4 py-8">
        {loading ? (
          <Spinner />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </main>

      {isModalOpen && (
        <CartModal
          cartItems={cart}
          onClose={toggleModal}
          onRemoveFromCart={handleRemoveFromCart}
        />
      )}
    </div>
  );
}

export default App;