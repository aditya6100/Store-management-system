import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PaymentScreen = () => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('PayPal');

  const submitHandler = (e) => {
    e.preventDefault();
    localStorage.setItem('paymentMethod', JSON.stringify(paymentMethod));
    navigate('/placeorder');
  };

  return (
    <div className="min-h-full flex items-center justify-center bg-background font-sans">
      <div className="bg-card p-10 rounded-3xl shadow-2xl w-full max-w-md border border-border transform transition-all duration-300 hover:scale-105">
        <h1 className="text-4xl font-extrabold text-primary-dark text-center mb-8 tracking-tight">Payment Method</h1>
        <form onSubmit={submitHandler}>
          <div className="mb-8">
            <label className="inline-flex items-center text-textSecondary text-lg">
              <input
                type="radio"
                className="form-radio h-5 w-5 text-primary-light focus:ring-primary-light border-border rounded-full"
                name="paymentMethod"
                value="PayPal"
                checked={paymentMethod === 'PayPal'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span className="ml-3 font-semibold">PayPal or Credit Card</span>
            </label>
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

export default PaymentScreen;