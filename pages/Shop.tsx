
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';

const Shop: React.FC = () => {
  const { addToCart } = useCart();
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  const categories = useMemo(() => 
    ['All', ...new Set(PRODUCTS.map(p => p.category))], 
    []
  );

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];
    if (categoryFilter !== 'All') {
      result = result.filter(p => p.category === categoryFilter);
    }

    if (sortBy === 'low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'popular') {
      result = result.filter(p => p.featured).concat(result.filter(p => !p.featured));
    }
    return result;
  }, [categoryFilter, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Shop Healthcare</h1>
          <p className="text-gray-600">Browse our collection of authentic medicines and equipment</p>
        </div>
        
        <div className="flex flex-wrap gap-4 w-full md:w-auto">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Category:</label>
            <select 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Sort By:</label>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="newest">New Arrivals</option>
              <option value="popular">Popularity</option>
              <option value="low">Price (Low to High)</option>
              <option value="high">Price (High to Low)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-xl shadow-sm overflow-hidden group border border-transparent hover:border-blue-100 transition-all flex flex-col">
            <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-gray-50">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {!product.inStock && (
                <div className="absolute inset-0 bg-white/60 flex items-center justify-center font-bold text-red-600 text-lg uppercase">
                  Out of Stock
                </div>
              )}
            </Link>
            <div className="p-5 flex-grow flex flex-col">
              <span className="text-xs font-semibold text-blue-500 uppercase tracking-wider mb-1">{product.category}</span>
              <Link to={`/product/${product.id}`}>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">{product.name}</h3>
              </Link>
              <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-grow">{product.description}</p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xl font-bold text-gray-900">₹{product.price}</span>
                <button 
                  onClick={() => addToCart(product)}
                  disabled={!product.inStock}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    product.inStock 
                    ? 'bg-blue-600 text-white hover:bg-blue-700' 
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {product.inStock ? 'Add to Cart' : 'Notify Me'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">No products found matching your selection.</p>
        </div>
      )}
    </div>
  );
};

export default Shop;
