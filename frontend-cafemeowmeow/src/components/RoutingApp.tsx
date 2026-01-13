// src/components/RoutingApp.tsx

import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartItems } from '../store/cartSlice'; 
import Home from './Home';
import About from './About';
import CafeForm from './CafeForm';
import CafeList from './CafeList';
import CheckoutPage from './CheckoutPage';

interface RoutingAppProps {
    onCartClick: () => void;
}

const RoutingApp: React.FC<RoutingAppProps> = ({ onCartClick }) => {
    const cartItems = useSelector(selectCartItems);
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div className="min-h-screen bg-white rounded-md p-2 border border-white border-2"> 
            
            {/* -------------------- Navigation Bar -------------------- */}
            <nav className="p-6 w-full p-4 rounded-md shadow-lg bg-[url('https://i.pinimg.com/originals/63/4a/e1/634ae14cf31011a863666e5f4e5fd0ab.gif')] bg-cover bg-no-repeat bg-center 
                   relative">
                <ul className="flex space-x-2 justify-center items-center">
                    
                    <li className="p-2 rounded-md transition-colors
               bg-[url('https://i.pinimg.com/originals/a7/59/ad/a759ad546c24158a1c459b6927cecf10.gif')] shadow-lg bg-cover bg-center bg-no-repeat border border-white border-6 flex-grow ">
                            <Link to="/" className="font-mono text-3xl font-bold text-black justify-center text-orange-900 hover:text-orange-500 transition-colors block text-center">
                            Home</Link></li>

                    <li className="p-2 rounded-md transition-colors
               bg-[url('https://i.pinimg.com/originals/cc/59/8b/cc598b4e8af699a788b6f5ee510f7391.gif')] bg-cover bg-center bg-no-repeat border border-white border-6 flex-grow flex-shrink ">
                            <Link to="/about" className="font-mono text-3xl font-semibold text-black justify-center text-orange-900 hover:text-orange-500  transition-colors block text-center">
                            About</Link></li>

                    <li className="p-2 rounded-md transition-colors
               bg-[url('https://i.pinimg.com/originals/89/c9/07/89c90733cf74e36d6d03ed953ccc8489.gif')] bg-cover bg-center bg-no-repeat border border-white border-6 flex-grow flex-shrink">
                            <Link to="/cafes/list" className="font-mono text-3xl font-semibold text-black justify-center text-orange-900 hover:text-orange-500 transition-colors block text-center">
                            List/Edit/Delete Menu</Link></li>

                    <li className="p-2 rounded-md transition-colors
               bg-[url('https://i.pinimg.com/originals/86/5c/85/865c8506cde34bf6b3f5095a5be1e215.gif')] bg-cover bg-center bg-no-repeat border border-white border-6 flex-grow flex-shrink">
                            <Link to="/cafes/new" className="font-mono text-3xl font-semibold text-black justify-center text-orange-900 hover:text-orange-500  transition-colors block text-center">
                            Add New Menu</Link></li>
                    
                    {/* ❌ ลบ Link Checkout ที่เป็นข้อความออก เพื่อไม่ให้ซ้ำซ้อน */}
                    <li className="p-2 rounded-md transition-colors bg-[url('https://i.pinimg.com/originals/e5/88/e0/e588e085f8d59ce797e617260c15f5b3.gif')] bg-cover bg-center bg-no-repeat border border-white border-6 flex-grow flex-shrink">
                        <Link to="/checkout-success" className="font-mono text-3xl font-semibold text-black justify-center text-orange-900 hover:text-orange-500 transition-colors block text-center">Checkout</Link></li>
                    
                    {/* 🎯 ไอคอนตะกร้า: วิธีเดียวในการเปิด Sidebar */}
                    <li className="flex-shrink-0 ml-4">
                        <div 
                            className="relative p-2 rounded-full bg-orange-200 hover:bg-orange-300 transition cursor-pointer"
                            onClick={onCartClick} 
                        >
                            <span className="text-3xl">🛒</span>
                            {totalItems > 0 && (
                                <span className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center border-2 border-orange-200">
                                    {totalItems}
                                </span>
                            )}
                        </div>
                    </li>
                </ul>
            </nav>
            
            {/* -------------------- Routes -------------------- */}
            <div className="max-w-6xl mx-auto mt-4"> 
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/cafes/list" element={<CafeList />} />
                    <Route path="/cafes/new" element={<CafeForm />} />
                    <Route path="/cafes/edit/:id" element={<CafeForm />} />
                    <Route path="/checkout-success" element={<CheckoutPage />} /> 
                </Routes>
            </div>
        </div>
    );
};
export default RoutingApp;