// src/orders/orders.controller.ts

import { Controller, Post, Body, Get, Param, ParseIntPipe, Res, HttpStatus } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Order } from './order.entity';
// ... (Interface OrderRequest ต้องถูกย้ายไปที่อื่น เช่น DTO)
interface OrderRequest {
    items: { food: string; price: number; quantity: number }[];
    total: number;
}

@Controller('orders') // 💡 กำหนด Base Route เป็น /orders
export class OrdersController {
    constructor(private readonly ordersService: OrdersService) { }

    // 🚀 POST /orders
    @Post()
    async create(@Body() orderData: OrderRequest): Promise<Order> {
        // Controller ส่งต่อข้อมูลไปยัง Service
        return this.ordersService.create(orderData);
    }

    // 🔍 GET /orders/:id
    @Get(':id')
    async getOne(@Param('id', ParseIntPipe) id: number): Promise<Order> {
        // Service จะจัดการการดึงข้อมูลและจัดการ Error (เช่น NotFoundException)
        return this.ordersService.findOne(id);
    }
}
