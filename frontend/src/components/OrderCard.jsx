import React from 'react';

const OrderCard = ({ order }) => {
  return (
    <div className="border p-4 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold">Order ID: #12345</h2>
      <p>User: John Doe</p>
      <p>Total: ₹199.99</p>
    </div>
  );
};

export default OrderCard;