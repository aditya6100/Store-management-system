import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ShippingScreen = () => {
  const navigate = useNavigate();
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    const shippingAddress = { address, city, postalCode, country };
    localStorage.setItem('shippingAddress', JSON.stringify(shippingAddress));
    navigate('/payment');
  };

  return (
    <div className="min-h-full flex items-center justify-center bg-background font-sans">
      <div className="bg-card p-10 rounded-3xl shadow-2xl w-full max-w-md border border-border transform transition-all duration-300 hover:scale-105">
        <h1 className="text-4xl font-extrabold text-primary-dark text-center mb-8 tracking-tight">Shipping Details</h1>
        <form onSubmit={submitHandler}>
          <div className="mb-6">
            <label className="block text-textSecondary text-sm font-semibold mb-2" htmlFor="address">
              Address
            </label>
            <input
              type="text"
              id="address"
              placeholder="Enter your address"
              className="shadow-sm appearance-none border border-border rounded-xl w-full py-3 px-4 text-textPrimary leading-tight focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-transparent transition duration-200"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-textSecondary text-sm font-semibold mb-2" htmlFor="city">
              City
            </label>
            <input
              type="text"
              id="city"
              placeholder="Enter your city"
              className="shadow-sm appearance-none border border-border rounded-xl w-full py-3 px-4 text-textPrimary leading-tight focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-transparent transition duration-200"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-textSecondary text-sm font-semibold mb-2" htmlFor="postalCode">
              Postal Code
            </label>
            <input
              type="text"
              id="postalCode"
              placeholder="Enter postal code"
              className="shadow-sm appearance-none border border-border rounded-xl w-full py-3 px-4 text-textPrimary leading-tight focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-transparent transition duration-200"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              required
            />
          </div>
          <div className="mb-8">
            <label className="block text-textSecondary text-sm font-semibold mb-2" htmlFor="country">
              Country
            </label>
            <input
              type="text"
              id="country"
              placeholder="Enter your country"
              className="shadow-sm appearance-none border border-border rounded-xl w-full py-3 px-4 text-textPrimary leading-tight focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-transparent transition duration-200"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="bg-primary hover:bg-primary-light text-white font-bold py-3 px-4 rounded-xl focus:outline-none focus:shadow-outline w-full text-xl transition duration-300 transform hover:scale-105 shadow-lg"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
};

export default ShippingScreen;