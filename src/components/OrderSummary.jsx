import React from 'react';

const OrderSummary = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-xl font-bold mb-4">Order Summary</h3>
      {/* Summary details placeholder */}
      <button className="w-full bg-green-600 text-white py-3 rounded-lg font-bold mt-6">
        Place Order
      </button>
    </div>
  );
};

export default OrderSummary;
