import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCafes, selectCafes, selectLoading, selectError, type Cafe } from '../store/cafeSlice'; 
import { addToCart, selectCartItems } from '../store/cartSlice';
import { type AppDispatch } from '../store';

// Component สำหรับแสดงผลรายการเมนูคาเฟ่ 5 รายการแรก
const Home: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const cafes = useSelector(selectCafes);
    const loading = useSelector(selectLoading);
    const error = useSelector(selectError);
    const cartItems = useSelector(selectCartItems); // ดึงข้อมูลตะกร้าเพื่อแสดงจำนวนสินค้า

    useEffect(() => {
        dispatch(fetchCafes());
    }, [dispatch]);

    const handleAddToCart = (cafe: Cafe) => {
        dispatch(addToCart(cafe));
    };

    if (loading) 
    {
        return (
            <div className="font-mono flex flex-col items-center justify-center min-h-[70vh] p-8 bg-white">
                
                <p className="font-mono text-center text-stone-600 text-2xl p-8">Loading menu items...</p>

                <img 
                    src="https://i.pinimg.com/originals/f0/1a/7d/f01a7d5ad96ea4bcc1b4e8b7b3c03578.gif" 
                    alt="Network Error Animation" 
                    className="w-full max-w-xl h-auto object-contain rounded-lg" 
                />
                
            </div>
        );
    }
    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[70vh] p-8 p-8 bg-white">
                
                
                <p className="font-mono text-center text-red-600 font-bold text-xl p-8">
                    Error loading menu: {error}
                </p>

                <img 
                    src="https://i.pinimg.com/1200x/32/22/7e/32227e6675e29438bc4e72ecde3db707.jpg" 
                    alt="Network Error Animation" 
                    className="w-full max-w-xl h-auto object-contain rounded-lg " 
                />
                
            </div>
        );
    }

    const displayCafes = Array.isArray(cafes) ? cafes.slice(0, 5) : [];
    const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <div className="p-6 w-full mx-auto relative"> 
            {/* Header: น้ำตาลเข้ม */}
            <h1 className="flex items-center justify-center font-mono text-5xl font-extrabold mb-8 text-center text-orange-500 border-b pb-2 border-stone-300"> 
                <img 
        src="https://i.pinimg.com/originals/03/9d/22/039d2254b392f492ecda534bd7a848f3.gif"   
        alt="Sticker" 
        className="h-10 w-10 object-contain mr-3 animate-pulse"
    />
                Featured Menu Items

                <img 
        src="https://i.pinimg.com/originals/03/9d/22/039d2254b392f492ecda534bd7a848f3.gif"   
        alt="Sticker" 
        className="h-12 w-12 object-contain  ml-1 animate-pulse"
    />
            </h1>

            {displayCafes.length === 0 ? (
                <p className="font-mono text-center text-stone-500 text-xl py-10">
                    No items found. Please add new menu items via the List/Edit/Delete Menu tab.
                </p>
            ) : (
                <div className="font-mono grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
                    {displayCafes.map((cafe) => (
                        <div key={cafe.id} className="font-mono bg-stone-200 rounded-xl shadow-xl overflow-hidden transform hover:scale-105 transition duration-300 ease-in-out"> 
                            
                            {/* ส่วนแสดงรูปภาพ */}
                            {cafe.imageUrl ? (
                                <img 
                                    src={cafe.imageUrl} 
                                    alt={cafe.food} 
                                    className="w-full h-40 object-cover" 
                                    onError={(e) => { e.currentTarget.src = 'https://placehold.co/300x160/**a8a29e/57534e**?text=No+Image'; }} 
                                />
                            ) : (
                                <div className="font-mono w-full h-40 flex items-center justify-center bg-orange-500 text-stone-600 text-sm"> 
                                    No Image Available
                                </div>
                            )}

                            {/* ส่วนแสดงข้อมูล */}
                            <div className="p-4 text-center bg-orange-200"> 
                                <h3 className="font-mono font-semibold text-orange-900 text-amber-50 truncate mb-1">{cafe.food}</h3>
                                <p className="font-mono text-lg font-bold text-red-500">${cafe.price}</p>
                                
                                {/* ปุ่ม Add to Cart */}
                                <button
                                    onClick={() => handleAddToCart(cafe)}
                                    className="border-white border font-mono mt-3 w-full bg-orange-700 text-white py-2 rounded-md hover:bg-orange-900 transition-colors font-semibold"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
export default Home;