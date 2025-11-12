'use client';

import React, { useState } from 'react';

// Define TypeScript interfaces
interface CartItem {
  id: number;
  name: string;
  price: string;
  image: string;
  quantity: number;
  type: string;
  variantId?: string;
}

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  rating: number;
  reviews: number;
  type: string;
}

interface FilterOption {
  name: string;
  count: number;
}

interface Filter {
  title: string;
  type: 'range' | 'checkbox';
  min?: number;
  max?: number;
  options?: FilterOption[];
}

// Side Cart Component
const SideCart: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
  onAddRecommended: (product: any) => void;
}> = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onAddRecommended }) => {
  
  // Frequently bought together products
  const frequentlyBoughtProducts = [
    {
      id: 101,
      name: "Blush, Assorted Teas Gift Set, 3 Teas",
      price: "₹ 1,199",
      image: "/image.png",
      type: "Gift Set | 3 Variants"
    },
    {
      id: 102,
      name: "Turmeric Ginger Herbal Tea Tisane, 15 Count",
      price: "₹ 225",
      image: "/image.png",
      type: "Tea Bags | 15 Cups"
    }
  ];

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    const total = cartItems.reduce((total, item) => {
      const price = parseInt(item.price.replace('₹ ', '').replace(',', ''));
      return total + (price * item.quantity);
    }, 0);
    return `₹ ${total.toLocaleString()}`;
  };

  const formatPrice = (price: string) => {
    return price.replace('₹ ', '');
  };

  return (
    <>
      {/* Overlay - Removed dark background */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 transition-opacity duration-300"
          onClick={onClose}
        />
      )}
      
      {/* Side Cart Drawer */}
      <div className={`
        fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="h5 text-xl font-bold text-gray-900">Cart</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
            aria-label="Close cart"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="bg-green-50 border-b border-green-200 px-6 py-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-green-800">
              You are eligible for free shipping.
            </span>
          </div>
          <div className="w-full bg-green-200 rounded-full h-1.5 mt-2">
            <div 
              className="bg-green-600 h-1.5 rounded-full transition-all duration-300"
              style={{ width: '100%' }}
            ></div>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6">
            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-4 text-gray-300">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5.5M7 13l2.5 5.5m5.5 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z"/>
                  </svg>
                </div>
                <p className="text-gray-500 text-lg mb-2">Your cart is empty</p>
                <p className="text-gray-400 text-sm">Add some delicious teas to get started!</p>
              </div>
            ) : (
              <div className="space-y-6">
                {cartItems.map((item: CartItem) => (
                  <div key={item.id} className="flex items-start gap-4">
                    {/* Product Image */}
                    <div className="flex-shrink-0 w-20 h-20 bg-gray-100 rounded-lg border overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-900 text-sm leading-tight">
                            {item.name}
                          </h3>
                          <p className="text-xs text-gray-500 mt-1">{item.type}</p>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="flex-shrink-0 p-1 text-gray-400 hover:text-red-500 transition-colors duration-200"
                          aria-label="Remove item"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between mt-3">
                        <select
                          value={item.quantity}
                          onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value))}
                          className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                            <option key={num} value={num}>{num}</option>
                          ))}
                        </select>
                        <span className="font-semibold text-gray-900">
                          ₹ {(parseInt(formatPrice(item.price)) * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Frequently Bought Together Section */}
          {cartItems.length > 0 && (
            <div className="border-t border-gray-200 pt-6">
              <div className="px-6">
                <div className="text-center mb-4">
                  <p className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
                    FREQUENTLY BOUGHT TOGETHER
                  </p>
                </div>
                
                <div className="space-y-4">
                  {frequentlyBoughtProducts.map((product) => (
                    <div key={product.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="flex-shrink-0 w-12 h-12 bg-white rounded border overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 line-clamp-2">
                          {product.name}
                        </h4>
                        <p className="text-xs text-gray-500">{product.type}</p>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-gray-900">
                          {product.price}
                        </span>
                        <button
                          onClick={() => onAddRecommended(product)}
                          className="bg-amber-700 hover:bg-amber-800 text-white px-3 py-1 rounded text-sm font-medium transition-colors duration-200"
                        >
                          + Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer with Total and Checkout */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-200 bg-white p-6 space-y-4">
            {/* Total */}
            <div className="flex justify-between items-center">
              <div>
                <span className="text-lg font-bold text-gray-900">
                  Total ({getTotalItems()} {getTotalItems() === 1 ? 'ITEM' : 'ITEMS'})
                </span>
                <p className="text-sm text-gray-500">MRP (incl. of all taxes)</p>
              </div>
              <span className="text-xl font-bold text-gray-900">
                {getTotalPrice()}
              </span>
            </div>
            
            {/* Secure Checkout Button */}
            <button className="w-full bg-amber-700 hover:bg-amber-800 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-colors duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="18" viewBox="0 0 15 18" fill="none">
                <path d="M7.43434 0.0297852C7.7461 0.0297852 8.05752 0.0297852 8.36928 0.0297852C8.42849 0.0414295 8.48736 0.0573988 8.54724 0.0643854C9.08546 0.12793 9.60361 0.261341 10.099 0.482915C10.869 0.826922 11.5116 1.33728 12.0585 1.9694C12.7821 2.80579 13.2353 3.77094 13.3029 4.87515C13.3574 5.76311 13.332 6.65573 13.3421 7.54603C13.3427 7.61057 13.3421 7.67478 13.3421 7.74098C13.5715 7.75629 13.7869 7.74431 13.9893 7.78956C14.568 7.91831 14.8992 8.37943 14.8995 9.02851C14.9008 11.2695 14.9009 13.5106 14.8982 15.7513C14.8982 15.8883 14.8885 16.0297 14.8544 16.1615C14.7122 16.7108 14.2716 17.0295 13.6675 17.0295C9.82338 17.0302 5.9789 17.0295 2.13475 17.0295C2.07922 17.0295 2.02336 17.0302 1.96783 17.0258C1.74673 17.0079 1.5487 16.9313 1.37107 16.7973C1.02185 16.5331 0.901094 16.1718 0.902097 15.7513C0.904439 14.7608 0.902766 13.7704 0.902766 12.78C0.902766 11.5241 0.909122 10.2678 0.900425 9.01188C0.895407 8.24236 1.44801 7.72668 2.16051 7.75562C2.25752 7.75962 2.35486 7.75629 2.4609 7.75629C2.4609 7.66746 2.4609 7.60691 2.4609 7.54636C2.4609 6.85469 2.45956 6.16301 2.46123 5.47134C2.46357 4.66555 2.61276 3.89171 2.96266 3.15911C3.31957 2.41088 3.83505 1.78675 4.46726 1.25843C5.08777 0.739756 5.78823 0.364476 6.58536 0.188148C6.86601 0.125934 7.15101 0.0823509 7.434 0.0301179L7.43434 0.0297852ZM4.76564 7.74298H10.9962C10.9962 6.87831 10.9972 6.02694 10.9945 5.17524C10.9945 5.08209 10.9764 4.98794 10.9594 4.89578C10.656 3.2506 9.17912 2.18199 7.48685 2.38227C6.19599 2.53498 5.03459 3.55901 4.87469 4.83223C4.75461 5.78707 4.79642 6.7622 4.76564 7.74331V7.74298Z" fill="#FFFCED"/>
              </svg>
              <strong>SECURE CHECKOUT</strong>
            </button>
            
            {/* Satisfaction Guarantee */}
            <p className="text-center text-sm text-gray-600 font-medium">
              100% Satisfaction Guarantee
            </p>
          </div>
        )}
      </div>
    </>
  );
};

// Main HerbalTeaCollection Component
const HerbalTeaCollection = () => {
  // State for cart
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "Turmeric Ashwagandha Herbal Tea Tisane, 50 Count",
      price: "₹ 600",
      image: "/image.png",
      quantity: 2,
      type: "Tea Bags | 50 Cups",
      variantId: "39404029804623"
    }
  ]);

  // Products data - all using the same image.png from public folder
  const products: Product[] = [
    {
      id: 1,
      name: "Turmeric Ashwagandha Herbal Tea Tisane, 50 Count",
      price: "₹ 600",
      image: "/image.png",
      rating: 4.9,
      reviews: 7777,
      type: "Tea Bags | 50 Cups"
    },
    {
      id: 2,
      name: "Turmeric Spiced Herbal Tea Tisane, 50 Count",
      price: "₹ 600",
      image: "/image.png",
      rating: 5.0,
      reviews: 24,
      type: "Tea Bags | 50 Cups"
    },
    {
      id: 3,
      name: "Turmeric Ginger Herbal Tea Tisane, 15 Count",
      price: "₹ 225",
      image: "/image.png",
      rating: 4.9,
      reviews: 2619,
      type: "Tea Bags | 15 Cups"
    },
    {
      id: 4,
      name: "Classic Chamomile Herbal Tea Tisane, 50 Count",
      price: "₹ 750",
      image: "/image.png",
      rating: 4.7,
      reviews: 10,
      type: "Tea Bags | 50 Cups"
    },
    {
      id: 5,
      name: "Butterfly Pea Flower Herbal Tea, 40 Count",
      price: "₹ 599",
      image: "/image.png",
      rating: 4.0,
      reviews: 1,
      type: "Tea Bags | 40 Cups"
    },
    {
      id: 6,
      name: "Turmeric Spiced Herbal Tea, Tin Gift Set, 50 g",
      price: "₹ 499",
      image: "/image.png",
      rating: 4.9,
      reviews: 14,
      type: "Loose Leaf | 25 Cups"
    },
    {
      id: 7,
      name: "Turmeric Ginger Herbal Tea Tisane, 50 Count",
      price: "₹ 600",
      image: "/image.png",
      rating: 4.9,
      reviews: 2618,
      type: "Tea Bags | 50 Cups"
    },
    {
      id: 8,
      name: "Vedic Kadha Herbal Tea Tisane, 15 Count",
      price: "₹ 225",
      image: "/image.png",
      rating: 4.9,
      reviews: 546,
      type: "Tea Bags | 15 Cups"
    },
    {
      id: 9,
      name: "Herbal Tea Assortment Gift Set, 6 Variants",
      price: "₹ 750",
      image: "/image.png",
      rating: 5.0,
      reviews: 4,
      type: "Tea Bags | 36 Cups"
    },
    {
      id: 10,
      name: "Hibiscus Rose Herbal Tea - 50 Count",
      price: "₹ 750",
      image: "/image.png",
      rating: 5.0,
      reviews: 46,
      type: "Tea Bags | 50 Cups"
    },
    {
      id: 11,
      name: "Classic Chamomile Herbal Tea Tisane, 15 Count",
      price: "₹ 300",
      image: "/image.png",
      rating: 4.6,
      reviews: 8,
      type: "Tea Bags | 15 Cups"
    },
    {
      id: 12,
      name: "Butterfly Pea Flower Herbal Tea Tisane, 50 g",
      price: "₹ 599",
      image: "/image.png",
      rating: 5.0,
      reviews: 2,
      type: "Loose Leaf | 100 Cups"
    }
  ];

  const filters: Filter[] = [
    {
      title: "Price",
      type: "range",
      min: 0,
      max: 750
    },
    {
      title: "Product Type",
      type: "checkbox",
      options: [
        { name: "Herbal Teas", count: 13 },
        { name: "Samplers", count: 1 },
        { name: "Gifts", count: 1 }
      ]
    },
    {
      title: "Form",
      type: "checkbox",
      options: [
        { name: "Loose Leaf", count: 2 },
        { name: "Tea Bags", count: 13 }
      ]
    },
    {
      title: "Caffeine",
      type: "checkbox",
      options: [
        { name: "Low Caffeine", count: 1 },
        { name: "Caffeine-Free", count: 12 }
      ]
    },
    {
      title: "Collection",
      type: "checkbox",
      options: [
        { name: "Tea Carnival Collection", count: 1 },
        { name: "Samplers", count: 1 }
      ]
    }
  ];

  const sortOptions = [
    "Featured",
    "Best selling",
    "Alphabetically, A-Z",
    "Alphabetically, Z-A",
    "Price, low to high",
    "Price, high to low",
    "Date, old to new",
    "Date, new to old"
  ];

  // Cart functions
  const addToCart = (product: Omit<CartItem, 'quantity'>) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const addRecommendedToCart = (product: any) => {
    addToCart(product);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-3 h-3 ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  const renderFilterContent = (filter: Filter) => {
    switch (filter.type) {
      case 'range':
        return (
          <div className="space-y-3">
            <input
              type="range"
              min={filter.min || 0}
              max={filter.max || 1000}
              className="w-full"
            />
            <div className="flex items-center space-x-2 text-sm">
              <span>₹{filter.min || 0}</span>
              <span>to</span>
              <span>₹{filter.max || 1000}</span>
            </div>
          </div>
        );
      
      case 'checkbox':
        return (
          <div className="space-y-2">
            {filter.options?.map((option, optIndex) => (
              <label key={optIndex} className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">
                  {option.name} ({option.count})
                </span>
              </label>
            ))}
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <section className="bg-white py-8 relative">
      <div className="container mx-auto px-4">
        {/* Top Bar with Filters and Sort */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 text-sm font-medium text-[#AB8744]">
              <span>Filters</span>
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-[#AB8744]">Sort by:</span>
            <select className="text-sm text-[#AB8744] bg-transparent focus:outline-none">
              {sortOptions.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="sticky top-24 space-y-6">
              {filters.map((filter, index) => (
                <div key={index} className="border-b border-gray-200 pb-4">
                  <h3 className="font-semibold mb-3 text-[#AB8744]">{filter.title}</h3>
                  {renderFilterContent(filter)}
                </div>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:w-3/4">
            <div className="mb-4">
              <p className="text-sm text-gray-600">{products.length} products</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div key={product.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  {/* Product Image */}
                  <div className="aspect-square overflow-hidden rounded-t-lg">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    {/* Rating */}
                    <div className="flex items-center space-x-1 mb-2">
                      {renderStars(product.rating)}
                      <span className="text-xs text-gray-600 ml-1">
                        ({product.reviews} reviews)
                      </span>
                    </div>

                    {/* Product Name */}
                    <h3 className="font-semibold text-lg mb-1 line-clamp-2">
                      {product.name}
                    </h3>

                    {/* Product Type */}
                    <p className="text-sm text-gray-600 mb-2">
                      {product.type}
                    </p>

                    {/* Price */}
                    <p className="text-lg font-semibold text-gray-900 mb-4">
                      {product.price}
                    </p>

                    {/* Add to Cart Button */}
                    <button 
                      onClick={() => addToCart(product)}
                      className="w-full bg-amber-700 hover:bg-amber-800 text-white py-2 px-4 rounded font-medium transition-colors"
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More Button */}
            <div className="text-center mt-8">
              {/* <button className="bg-amber-700 hover:bg-amber-800 text-white px-8 py-3 rounded font-semibold transition-colors"> 
                 View More 
              </button> */}
            </div>
          </div>
        </div>
      </div>

      {/* Side Cart Component */}
      <SideCart
        isOpen={isCartOpen}
        onClose={closeCart}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onAddRecommended={addRecommendedToCart}
      />
    </section>
  );
};

export default HerbalTeaCollection;