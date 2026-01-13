// src/components/CheckoutPage.tsx

import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectLastOrder } from '../store/cartSlice';

const CheckoutPage: React.FC = () => {
    const lastOrder = useSelector(selectLastOrder);
    const navigate = useNavigate();

    // หากไม่มี Order ล่าสุด หรือเข้าหน้าโดยตรงโดยไม่มี Order
    if (!lastOrder) {
        return (
            <div className="p-8 text-center">
                <h2 className="font-mono text-3xl font-bold mb-4 text-red-600">No Order Found</h2>
                <p className="font-mono">Please complete an order first.</p>
                <button 
                    onClick={() => navigate('/')} 
                    className="font-mono mt-4 bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                >
                    Go to Menu
                </button>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-2xl mx-auto bg-green-50 rounded-xl shadow-lg mt-8">
            <h2 className="text-4xl font-extrabold mb-6 text-green-700 border-b pb-2">
                ✅ Order Placed Successfully!
            </h2>
            
            <p className="mb-4 text-lg">
                <span className="font-semibold">Order ID:</span> {lastOrder.id}
            </p>
            <p className="mb-6 text-lg">
                <span className="font-semibold">Date:</span> {new Date(lastOrder.timestamp).toLocaleString()}
            </p>

            <h3 className="text-2xl font-bold mb-3 text-gray-800">Order Items:</h3>
            <ul className="space-y-3 mb-6 border p-4 rounded bg-white">
                {lastOrder.items.map((item, index) => (
                    <li key={index} className="flex justify-between border-b last:border-b-0 pb-2">
                        <span>{item.food} x {item.quantity}</span>
                        <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                    </li>
                ))}
            </ul>

            <div className="text-right text-3xl font-extrabold text-green-800 pt-4 border-t-2 border-green-300">
                Total Paid: ${lastOrder.total.toFixed(2)}
            </div>

            <button 
                onClick={() => navigate('/')} 
                className="font-mono mt-6 w-full bg-blue-500 text-white p-3 rounded-xl text-lg font-semibold hover:bg-blue-600 transition"
            >
                Return to Cafe Menu
            </button>
        </div>
    );
};

export default CheckoutPage;