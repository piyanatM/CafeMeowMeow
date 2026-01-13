// src/orders/orders.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
// 🎯 แก้ไขพาธ: อ้างอิงถึงไฟล์ในโฟลเดอร์เดียวกัน (ใช้ ./filename)
import { Order } from './order.entity';
import { OrderItems } from './orderItem.entity';

@Module({
    imports: [
        // ลงทะเบียน Repository สำหรับ Module นี้
        TypeOrmModule.forFeature([Order, OrderItems]),
    ],
    controllers: [OrdersController],
    providers: [OrdersService],
})
export class OrdersModule { }