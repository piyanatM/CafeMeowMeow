import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';

// ----------------------------------------------------
// 1. การตั้งค่าตัวแปรสภาพแวดล้อม (.env)
// ----------------------------------------------------

dotenv.config(); // 👈 สั่งโหลดตัวแปรทั้งหมดในไฟล์ .env เข้าสู่ process.env

console.log('Environment variables:', {
  // แสดงผลตัวแปร DB เพื่อตรวจสอบการตั้งค่า
  DB_HOST: process.env.DB_HOST,
  DB_PORT: process.env.DB_PORT,
  DB_NAME: process.env.DB_NAME,
});

// ----------------------------------------------------
// 2. ฟังก์ชันหลักสำหรับเริ่มต้นแอปพลิเคชัน (Bootstrap)
// ----------------------------------------------------

async function bootstrap() {
  // สร้างอินสแตนซ์ของแอปพลิเคชัน NestJS โดยใช้ AppModule เป็นโมดูลหลัก
  const app = await NestFactory.create(AppModule);

  // ✅ เพิ่มบรรทัดนี้: เปิดใช้งาน CORS (Cross-Origin Resource Sharing)
  // เพื่ออนุญาตให้ React Frontend (หรือโดเมน/พอร์ตอื่น) สามารถเชื่อมต่อกับ Backend ได้
  app.enableCors();

  // สั่งให้แอปพลิเคชันเริ่มรับฟังการเชื่อมต่อ (Listen)
  // โดยใช้พอร์ตที่กำหนดใน process.env.PORT หรือใช้ 3000 เป็นค่าเริ่มต้น
  await app.listen(process.env.PORT ?? 3000);
}
console.log('**************************************************************');
console.log('Starting Backend...AT PORT:', process.env.PORT ?? 3000);
console.log('**************************************************************');

// เรียกใช้ฟังก์ชัน bootstrap เพื่อเริ่มต้นเซิร์ฟเวอร์
void bootstrap();