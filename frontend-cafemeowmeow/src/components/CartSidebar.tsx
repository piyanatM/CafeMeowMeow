// src/components/CartSidebar.tsx

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { type AppDispatch } from '../store/';
import { 
    selectCartItems, 
    selectCartTotal, 
    checkoutCart, 
    selectCheckoutLoading,
    increaseQuantity, 
    decreaseQuantity, 
    removeFromCart 
} from '../store/cartSlice'; 

interface CartSidebarProps {
    onDismiss: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ onDismiss }) => { 
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const cartItems = useSelector(selectCartItems);
    const total = useSelector(selectCartTotal);
    const isLoading = useSelector(selectCheckoutLoading);

    const handleCheckout = async () => {
        if (cartItems.length === 0) {
            alert('Your cart is empty. Please add items before checking out.');
            return;
        }
        try {
            await dispatch(checkoutCart(cartItems)).unwrap();
            navigate('/checkout-success'); 
            onDismiss(); 
        } catch (error) {
            alert('Payment failed. Please try again. Check console for details.');
            console.error('Checkout Error:', error);
        }
    };
    
    const handleIncrease = (id: number) => dispatch(increaseQuantity(id));
    const handleDecrease = (id: number) => dispatch(decreaseQuantity(id));
    const handleRemove = (id: number) => dispatch(removeFromCart(id));

    return (
        <div className="w-80 border-l border-gray-300 p-4 shadow-2xl bg-white h-full flex flex-col">
            
            <div className="flex justify-between items-center border-b pb-2 mb-4">
                <h2 className="text-2xl font-bold text-orange-700">
                    🛒 Your Order ({cartItems.length} items)
                </h2>
                <button 
                    onClick={onDismiss} 
                    className="text-gray-500 text-3xl hover:text-gray-700"
                >
                    &times;
                </button>
            </div>
            
            <div className="flex-grow overflow-y-auto space-y-3 mb-4 pr-1">
                {cartItems.length === 0 ? (
                    <p className="text-gray-500 text-center py-4">Your cart is empty.</p>
                ) : (
                    <ul className="space-y-3">
                        {cartItems.map(item => (
                            <li key={item.id} className="p-3 bg-gray-50 rounded-lg shadow-sm border border-gray-200">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="font-semibold text-gray-800">{item.food}</span>
                                    <button onClick={() => handleRemove(item.id)} className="text-red-500 hover:text-red-700 text-sm transition" title="Remove item">&times; Remove</button>
                                </div>
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center space-x-2">
                                        <button onClick={() => handleDecrease(item.id)} className="bg-gray-200 text-gray-700 hover:bg-gray-300 w-6 h-6 rounded flex items-center justify-center">-</button>
                                        <span className="font-bold w-4 text-center">{item.quantity}</span>
                                        <button onClick={() => handleIncrease(item.id)} className="bg-gray-200 text-gray-700 hover:bg-gray-300 w-6 h-6 rounded flex items-center justify-center">+</button>
                                    </div>
                                    <span className="font-bold text-lg text-amber-700">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            
            <div className="mt-auto pt-4 border-t border-gray-300">
                <div className="flex justify-between font-bold text-xl mb-4 text-gray-900">
                    <span>Total:</span>
                    <span>${total.toFixed(2)}</span>
                </div>
                
                <button
                    onClick={handleCheckout}
                    disabled={cartItems.length === 0 || isLoading}
                    className={`w-full p-3 rounded-lg font-semibold text-white transition duration-200
                        ${cartItems.length === 0 || isLoading 
                            ? 'bg-gray-400 cursor-not-allowed' 
                            : 'bg-blue-600 hover:bg-blue-700 shadow-md'
                        }`}
                >
                    {isLoading ? 'Processing...' : 'Proceed to Checkout'}
                </button>
            </div>
        </div>
    );
};

export default CartSidebar;