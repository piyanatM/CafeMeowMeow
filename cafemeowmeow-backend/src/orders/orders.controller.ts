// src/orders/orders.controller.ts

import { Controller, Post, Body, Get, Param, ParseIntPipe } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Order } from './order.entity'; // 💡 แก้ไขพาธ Entity

// DTO/Interface สำหรับ Request Body
interface OrderRequest {
    items: { food: string; price: number; quantity: number }[];
    total: number;
}

@Controller('orders')
export class OrdersController {
    constructor(private readonly ordersService: OrdersService) { }

    // 🚀 POST /orders
    @Post()
    async create(@Body() orderData: OrderRequest): Promise<Order> {
        return this.ordersService.create(orderData);
    }

    // 🔍 GET /orders/:id
    @Get(':id')
    async getOne(@Param('id', ParseIntPipe) id: number): Promise<Order> {
        return this.ordersService.findOne(id);
    }
}