// src/App.tsx

import React, { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import RoutingApp from './components/RoutingApp'; 
import CartSidebar from './components/CartSidebar'; 

const App: React.FC = () => {
    // สถานะสำหรับเปิด/ปิด Sidebar
    const [isCartOpen, setIsCartOpen] = useState(false);
    const toggleCart = () => setIsCartOpen(prev => !prev);

    return (
        <BrowserRouter> {/* 🎯 BrowserRouter ห่อหุ้มทั้งหมด */}
            <div className="p-6 rounded-md transition-colors bg-[url('https://i.pinimg.com/originals/c0/62/d3/c062d3709cfb8f58e08775efd7b06f14.gif')] shadow-lg bg-cover bg-center bg-no-repeat border border-white border-8 min-h-screen bg-amber-50 m-auto space-y-8 space-x-5"> 
                
                <h1 className="flex items-center whitespace-nowrap m-10 max-w-7xl rounded-lg shadow-xl w-full mx-auto bg-white text-center p-8 font-mono text-5xl md:text-8xl font-bold text-orange-900">
                    <img src="https://i.pinimg.com/originals/3c/65/c3/3c65c3aafb7249dbf5e5360c3b95e293.gif" alt="Sticker" className="h-17 w-17 object-contain ml-1 mr-5 animate-pulse" />
                    Cafe Management App 
                    <img src="https://i.pinimg.com/originals/3c/65/c3/3c65c3aafb7249dbf5e5360c3b95e293.gif" alt="Sticker" className="h-17 w-17 object-contain ml-5 mr-1 animate-pulse" />
                </h1> 
                
                <div className="relative flex">
                    <main className="flex-grow">
                        {/* 🎯 ส่ง onCartClick Handler ลงไป */}
                        <RoutingApp onCartClick={toggleCart} /> 
                    </main>
                    
                    {/* แสดง CartSidebar เมื่อ isCartOpen เป็น true */}
                    {isCartOpen && (
                        <div className="fixed top-0 right-0 h-screen z-50 shadow-2xl">
                            <CartSidebar onDismiss={toggleCart} /> 
                        </div>
                    )}
                </div>
            </div>
        </BrowserRouter>
    );
};
export default App;