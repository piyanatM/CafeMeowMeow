import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { Provider } from 'react-redux';
import store from './store/index.tsx';
// สร้าง Root สำหรับการ Render ที่มี id='root' ในไฟล์ index.html
ReactDOM.createRoot(document.getElementById('root')!).render(
  // ใช้ React.StrictMode เพื่อตรวจสอบและแจ้งเตือนแนวทางปฏิบัติที่ไม่เหมาะสม
  <React.StrictMode> 
    <Provider store={store}>
      <App /> {/* Render คอมโพเนนต์หลักของแอปพลิเคชัน */}
    </Provider>
  </React.StrictMode>,
);