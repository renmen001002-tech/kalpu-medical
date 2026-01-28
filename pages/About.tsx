
import React from 'react';
import { STORE_NAME, OWNER_NAME, ESTABLISHED_YEAR, LOCATION } from '../constants';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-6">Serving Bhilwara Since {ESTABLISHED_YEAR}</h1>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            Kalpesh Medicals has been a cornerstone of the Bhilwara healthcare community for over three decades. Founded in {ESTABLISHED_YEAR} by <span className="font-bold text-gray-900">{OWNER_NAME}</span>, our mission has always been simple: to provide accessible, genuine, and high-quality medical supplies to every household.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            Starting as a small local pharmacy, we have grown into a trusted medical store recognized for our unwavering commitment to customer care and pharmaceutical ethics.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div className="bg-blue-50 p-6 rounded-2xl">
              <p className="text-3xl font-bold text-blue-600 mb-1">30+</p>
              <p className="text-gray-600 font-medium">Years Experience</p>
            </div>
            <div className="bg-green-50 p-6 rounded-2xl">
              <p className="text-3xl font-bold text-green-600 mb-1">100%</p>
              <p className="text-gray-600 font-medium">Authenticity</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <img 
            src="https://picsum.photos/seed/pharmacist/800/1000" 
            alt="The Medical Store" 
            className="rounded-3xl shadow-2xl object-cover"
          />
          <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-2xl hidden lg:block">
            <p className="text-blue-600 font-bold italic text-lg">"Your Health, Our Responsibility."</p>
            <p className="text-gray-500 text-sm mt-2">— {OWNER_NAME}, Founder</p>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-[3rem] p-12 md:p-20 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Commitment</h2>
        <div className="max-w-3xl mx-auto space-y-8 text-lg text-gray-600">
          <p>
            At {STORE_NAME}, we understand that medical needs are urgent. That's why we focus on maintaining a comprehensive stock of life-saving drugs, surgical equipment, and daily wellness products. 
          </p>
          <p>
            We pride ourselves on being more than just a retail store; we are your local healthcare partners. Every product on our shelves undergoes strict quality checks to ensure you receive only the best.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
