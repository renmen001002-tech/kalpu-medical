
import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS, STORE_NAME, ESTABLISHED_YEAR } from '../constants';
import { useCart } from '../context/CartContext';

const Home: React.FC = () => {
  const { addToCart } = useCart();
  const featuredProducts = PRODUCTS.filter(p => p.featured).slice(0, 4);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-blue-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 z-10">
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Serving Bhilwara with Trust <span className="text-blue-600">Since {ESTABLISHED_YEAR}</span>
            </h1>
            <p className="text-lg text-gray-600 mb-10 max-w-lg">
              Authentic medicines, healthcare essentials, and wellness products delivered to your doorstep. Your health is our priority for over 30 years.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/shop" className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold shadow-lg hover:bg-blue-700 transition-all text-center">
                Shop Medicines
              </Link>
              <Link to="/contact" className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold border border-gray-200 hover:bg-gray-50 transition-all text-center">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 mt-12 md:mt-0 relative flex justify-center">
            <div className="w-full max-w-lg">
              <img 
                src="https://i.pinimg.com/736x/c7/67/09/c7670938b27497bcc717aa24d73e1aa0.jpg" 
                alt="Healthcare" 
                className="rounded-2xl shadow-2xl object-cover h-[400px] w-full"
              />
              {/* Trust Badge overlay */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl hidden lg:block">
                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-full text-green-600">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Experience</p>
                    <p className="text-xl font-bold text-gray-900">30+ Years</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Trust {STORE_NAME}?</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: "Since 1992",
                desc: "Decades of experience in pharmaceutical retail in Bhilwara region.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              },
              {
                title: "100% Genuine",
                desc: "We source our products only from authorized distributors and top brands.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              },
              {
                title: "Fast Local Delivery",
                desc: "Same-day delivery for all Bhilwara city orders placed before 6 PM.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                )
              }
            ].map((item, i) => (
              <div key={i} className="p-8 border border-gray-100 rounded-2xl bg-gray-50 hover:shadow-lg transition-all group">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Products</h2>
              <p className="text-gray-600">Our best-selling medical essentials</p>
            </div>
            <Link to="/shop" className="text-blue-600 font-bold hover:underline">View All Products →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-sm overflow-hidden group border border-transparent hover:border-blue-100 transition-all flex flex-col">
                <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
                    Popular
                  </div>
                </Link>
                <div className="p-5 flex-grow flex flex-col">
                  <span className="text-xs font-semibold text-blue-500 uppercase tracking-wider mb-1">{product.category}</span>
                  <Link to={`/product/${product.id}`}>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">{product.name}</h3>
                  </Link>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-xl font-bold text-gray-900">₹{product.price}</span>
                    <button 
                      onClick={() => addToCart(product)}
                      className="bg-gray-100 p-2 rounded-lg text-gray-600 hover:bg-blue-600 hover:text-white transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p className="text-4xl font-extrabold mb-2">32+</p>
              <p className="text-blue-100">Years Excellence</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold mb-2">50k+</p>
              <p className="text-blue-100">Customers Served</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold mb-2">100%</p>
              <p className="text-blue-100">Quality Assured</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold mb-2">24/7</p>
              <p className="text-blue-100">Online Support</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
