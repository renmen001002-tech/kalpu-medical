
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Checkout: React.FC = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: 'Bhilwara',
    pincode: '',
    payment: 'upi'
  });

  if (cart.length === 0) {
    navigate('/shop');
    return null;
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      clearCart();
      alert("Order placed successfully! We will contact you shortly.");
      navigate('/');
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-10">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping Information</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input 
                  required
                  type="text" 
                  name="name" 
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  name="phone" 
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input 
                required
                type="email" 
                name="email" 
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Detailed Address</label>
              <textarea 
                required
                name="address" 
                value={formData.address}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                rows={3}
                placeholder="House No., Street, Area"
              ></textarea>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                <input 
                  disabled
                  type="text" 
                  name="city" 
                  value={formData.city}
                  className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pincode</label>
                <input 
                  required
                  type="text" 
                  name="pincode" 
                  value={formData.pincode}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="311001"
                />
              </div>
            </div>

            <div className="pt-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Payment Method</h2>
              <div className="space-y-4">
                {[
                  { id: 'upi', label: 'UPI (Paytm/GPay/PhonePe)', icon: '⚡' },
                  { id: 'card', label: 'Debit/Credit Card', icon: '💳' },
                  { id: 'cod', label: 'Cash on Delivery (Bhilwara only)', icon: '🏠' }
                ].map(p => (
                  <label key={p.id} className={`flex items-center p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    formData.payment === p.id ? 'border-blue-600 bg-blue-50' : 'border-gray-100'
                  }`}>
                    <input 
                      type="radio" 
                      name="payment" 
                      value={p.id} 
                      checked={formData.payment === p.id}
                      onChange={handleInputChange}
                      className="hidden" 
                    />
                    <span className="text-2xl mr-4">{p.icon}</span>
                    <span className="font-semibold text-gray-900">{p.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <button 
              disabled={loading}
              type="submit"
              className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg flex items-center justify-center space-x-2 disabled:bg-blue-400"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Processing...</span>
                </>
              ) : (
                <span>Place Order - ₹{cartTotal}</span>
              )}
            </button>
          </form>
        </div>

        {/* Mini Order Summary */}
        <div className="hidden lg:block">
          <div className="bg-gray-50 rounded-3xl p-8 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Your Order</h2>
            <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 mb-6">
              {cart.map(item => (
                <div key={item.id} className="flex space-x-4">
                  <img src={item.image} className="w-16 h-16 object-cover rounded-lg" />
                  <div className="flex-grow">
                    <h4 className="font-semibold text-gray-900 line-clamp-1">{item.name}</h4>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-bold text-gray-900">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="pt-6 border-t border-gray-200">
              <div className="flex justify-between text-lg font-bold">
                <span>Total Amount</span>
                <span className="text-blue-600">₹{cartTotal}</span>
              </div>
              <p className="text-xs text-gray-500 mt-2 italic text-center">Estimated delivery: 2-4 Hours (Local)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
