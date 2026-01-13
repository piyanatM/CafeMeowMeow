// src/orders/orders.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity';
import { OrderItems } from './orderItem.entity';

interface OrderRequest {
    items: { food: string; price: number; quantity: number }[];
    total: number;
}

@Injectable()
export class OrdersService {
    constructor(
        // NestJS จะ Inject Repository ให้
        @InjectRepository(Order)
        private readonly orderRepository: Repository<Order>,
        @InjectRepository(OrderItems)
        private readonly orderItemRepository: Repository<OrderItems>,
    ) {}

    // 🚀 Logic การสร้างคำสั่งซื้อ (POST /orders)
    async create(orderData: OrderRequest): Promise<Order> {
        const newOrder = new Order();
        newOrder.total = orderData.total;

        const orderItems = orderData.items.map(itemData => {
            const item = new OrderItems();
            item.food = itemData.food;
            item.price = itemData.price;
            item.quantity = itemData.quantity;
            return item;
        });

        newOrder.items = orderItems;

        // 🎯 บันทึก: ทำงานได้ถ้าพาธ Entity ใน Module ถูกต้อง
        return this.orderRepository.save(newOrder);
    }

    // 🔍 Logic การดูรายละเอียด Order (GET /orders/:id)
    async findOne(id: number): Promise<Order> {
        const order = await this.orderRepository.findOne({
            where: { id },
            relations: ['items']
        });

        if (!order) {
            throw new NotFoundException(`Order with ID ${id} not found`);
        }
        return order;
    }
}
