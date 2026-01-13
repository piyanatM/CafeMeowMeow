import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { type AppDispatch } from '../store'; 
import { fetchCafes, deleteCafe, selectCafes, selectLoading, selectError, type Cafe } from '../store/cafeSlice'; 
import CafeForm from './CafeForm';

/* สำหรับแสดง, แก้ไข, ลบรายการเมนูคาเฟ่ */
const CafeList: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const cafes = useSelector(selectCafes);
    const loading = useSelector(selectLoading);
    const error = useSelector(selectError);
    const [editingCafe, setEditingCafe] = useState<Cafe | undefined>(undefined); 

    useEffect(() => {
        dispatch(fetchCafes());
    }, [dispatch]);

    const handleEdit = (cafe: Cafe) => {
        setEditingCafe(cafe);
    };

    const handleCancelEdit = () => {
        setEditingCafe(undefined);
    };

    if (loading) return (
        <div className="font-mono flex flex-col items-center justify-center min-h-[70vh] p-8 bg-white">
            
            <p className="font-mono text-center text-stone-600 text-2xl p-8 flex items-center whitespace-nowrap">
                Loading...
                <img 
                    src="https://i.pinimg.com/originals/7b/52/2f/7b522f38a050baa36b37bdb227b5b3cd.gif"
                    className="h-10 w-10 object-contain ml-4"
                    alt="Loading Spinner" 
                />
            </p>

            <img 
                src="https://i.pinimg.com/originals/fc/7d/02/fc7d02b7cac9244168827bc342871823.gif" 
                alt="Loading Animation" 
                className="w-full max-w-xl h-auto object-contain rounded-lg" 
            />
        </div>
    );
    
    // 2. ตรวจสอบสถานะ Error (ถ้า Loading เสร็จแล้วยังมี Error)
    if (error) return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] p-8 bg-white">
            
            <p className="font-mono text-center text-red-600 font-bold text-xl p-8">
                Error : {error}
            </p>

            <img 
                // เปลี่ยน URL รูปภาพให้เป็น GIF Error ที่ถูกต้อง 
                src="https://i.pinimg.com/1200x/32/22/7e/32227e6675e29438bc4e72ecde3db707.jpg" 
                alt="Error Animation" 
                className="w-full max-w-xl h-auto object-contain rounded-lg" 
            />
            
        </div>
    );
        
    if (!Array.isArray(cafes)) {
        return <p className="text-center text-red-600">Error: Received invalid data from the server.</p>;
    }

    // **************** JSX *****************************
    return (
        // พื้นหลังรายการ: น้ำตาลอ่อน (Stone-100)
        <div className="bg-[url('https://i.pinimg.com/originals/7c/93/6a/7c936a817856e43be3c0c9bc20a4e241.gif')] bg-cover bg-no-repeat bg-center  
        p-6 rounded-xl shadow-xl w-full max-w-4xl mx-auto mt-8"> 
            <h2 className="text-3xl font-bold mb-4 text-orange-900 font-mono border-b pb-2 border-stone-300">Menu List</h2>
            {cafes.length === 0 ? (
                <p className="text-center font-mono text-white">No menu found. Add one above!</p>
            ) : (
                <ul className="space-y-4"> 
                    {
                        cafes.map((cafe) => (
                            // รายการ: พื้นหลังขาวอ่อน, ขอบน้ำตาล, Hover เหลืองอำพัน
                            <li key={cafe.id} className="flex items-center p-4 bg-stone-50 border border-stone-300 rounded-lg shadow-md transition duration-300 hover:bg-amber-100"> 
                                {/* ส่วนแสดงรูปภาพ (ซ้าย) */}
                                {cafe.imageUrl ? (
                                    <img src={cafe.imageUrl} 
                                        alt={cafe.food} 
                                        className="rounded-xl w-20 h-20 object-cover rounded-lg mr-4 border border-stone-400" 
                                        // Fallback image URL
                                        onError={(e) => { e.currentTarget.src = 'https://placehold.co/80x80/**a8a29e/57534e**?text=No+Image'; }} /> 
                                ) : (
                                    <div className="font-mono w-20 h-20 flex items-center justify-center bg-stone-300 text-stone-600 rounded-lg mr-4 text-xs p-2 text-center border border-stone-400">
                                        No Image
                                    </div>
                                )}
                                
                                {/* ส่วนข้อมูล (กลาง) */}
                                <div className="flex-grow">
                                    <h3 className="font-semibold text-xl text-stone-800 font-mono">{cafe.food}</h3>
                                    <p className="text-amber-700 font-bold text-lg font-mono">${cafe.price}</p> {/* ราคา: เหลืองอำพันเข้ม */}
                                </div>

                                {/* ส่วนปุ่ม (ขวา) */}
                                <div className="flex space-x-3 ml-4">
                                    {/* ปุ่มแก้ไขรายการเมนู: สีส้ม (Orange-500) */}
                                    <button onClick={() => handleEdit(cafe)}
                                        className="font-mono bg-orange-500 text-white hover:bg-orange-600 font-semibold p-2 transition-colors rounded-lg shadow-md" > 
                                        Edit
                                    </button>
                                    {/* ปุ่มลบรายการเมนู */}
                                    <button onClick={() => dispatch(deleteCafe(cafe.id))}
                                        className="font-mono bg-red-500 text-white hover:bg-red-600 font-semibold p-2 transition-colors rounded-lg shadow-md" > 
                                        Delete
                                    </button>
                                </div>
                            </li>
                        ))
                    }
                </ul>
            )}
            
            {/* Component ฟอร์มแก้ไข/เพิ่มเมนู */}
            {editingCafe && (
                <div className="mt-6 border-t pt-4 border-stone-300"> 
                    <CafeForm editingCafe={editingCafe} onCancelEdit={handleCancelEdit} />
                </div>
            )}
        </div>
    );
};
export default CafeList;