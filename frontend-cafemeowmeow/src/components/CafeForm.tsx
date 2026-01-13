import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { type AppDispatch } from '../store';
import { addCafe, updateCafe, type Cafe } from '../store/cafeSlice';

interface CafeFormProps {
    editingCafe?: Cafe; 
    onCancelEdit?: () => void; 
}

const CafeForm: React.FC<CafeFormProps> = ({ editingCafe, onCancelEdit }) => {
    const dispatch = useDispatch<AppDispatch>();
    
    const [food, setFood] = useState(editingCafe?.food || ''); 
    const [price, setPrice] = useState(editingCafe?.price || 0);
    const [imageUrl, setImageUrl] = useState(editingCafe?.imageUrl || '');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingCafe) {
                await dispatch(updateCafe({ id: editingCafe.id, food, price ,imageUrl })).unwrap();
                if (onCancelEdit) onCancelEdit();
            } else {
                await dispatch(addCafe({ food, price ,imageUrl})).unwrap();
                setFood('');
                setImageUrl('');
                setPrice(0); 
            }
        } catch (error) {
            console.error('Failed to save the menu:', error);
        }
    };
    
    // ************* JSX ************************
    return (
        // พื้นหลังฟอร์ม: เหลืองอำพันอ่อน (Amber-100)
        <div className="shadow-lg bg-cover bg-center bg-no-repeat border border-white border-4 p-6 rounded-lg shadow-xl w-full max-w-md mx-auto bg-[url('https://i.pinimg.com/originals/07/bb/8d/07bb8dd876fc0e6540a691894fd33313.gif')] bg-cover bg-no-repeat bg-center ">
            <h2 className="p-2 rounded-lg shadow-xl w-full max-w-md mx-auto bg-white text-center text-3xl font-bold font-mono mb-4 text-orange-900 border-b pb-2 border-stone-300">
                {editingCafe ? 'Edit Menu Item' : 'Add New Menu Item'} 
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* ช่องกรอกชื่อเมนู */}
                <div className='p-2 rounded-lg shadow-xl w-full max-w-md mx-auto bg-white '>
                    <label className="font-mono block text-orange-900 font-xl font-bold m-1">
                        Menu Item Name:
                        </label> 
                    <input
                        type="text" 
                        value={food} 
                        onChange={(e) => setFood(e.target.value)} 
                        // สีกรอบ: น้ำตาล/เหลืองอำพัน
                        className="font-mono w-full p-2 border border-stone-400 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500" 
                        required />
                </div>
                {/* ช่องกรอก ImageUrl */}
                <div className='p-2 rounded-lg shadow-xl w-full max-w-md mx-auto bg-white '>
                    <label className="block font-mono text-orange-900 font-xl font-bold m-1">Menu ImageUrl:</label> 
                    <input
                        type="text" 
                        value={imageUrl} 
                        onChange={(e) => setImageUrl(e.target.value)} 
                         // สีกรอบ: น้ำตาล/เหลืองอำพัน
                        className="font-mono w-full p-2 border border-stone-400 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500" 
                        required />
                </div>
                {/* ช่องกรอกราคา Price */}
                <div className='p-2 rounded-lg shadow-xl w-full max-w-md mx-auto bg-white '>
                    <label className="font-mono block text-orange-900 font-xl font-bold m-1 ">Price:</label>
                    <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))}
                         // สีกรอบ: น้ำตาล/เหลืองอำพัน
                        className="font-mono w-full p-2 border borde-stone-400 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500" 
                        required min="0" step="0.01" />
                </div>
                {/* ปุ่ม Submit Buttons */}
                <div className="flex space-x-2">
                    {/* ปุ่ม Add/Update: สีส้ม */}
                    <button type="submit"
                        className="font-mono bg-orange-200 font-bold text-xl text-orange-900 hover:text-white px-4 py-2 rounded-md hover:bg-orange-600 transition-colors flex-grow shadow-md" > 
                        {editingCafe ? 'Update' : 'Add'}
                    </button>
                    {/* ปุ่ม Cancel: สีน้ำตาลอ่อน */}
                    {editingCafe && onCancelEdit && (
                        <button type="button"
                            onClick={onCancelEdit}
                            className="bg-stone-500 text-white px-4 py-2 rounded-md hover:bg-stone-600 transition-colors shadow-md" > 
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};
export default CafeForm;