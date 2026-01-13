// src/app.module.ts

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CafesModule } from './cafes/cafes.module';
import { OrdersModule } from './orders/orders.module';

// 🎯 Import Entities จากพาธที่คาดหวัง
import { Cafe } from './cafes/cafe.entity';
import { Order } from './orders/order.entity';
import { OrderItems } from './orders/orderItem.entity';

@Module({
    imports: [
        ConfigModule.forRoot({ envFilePath: '.env', isGlobal: true }),

        // TypeORM Connection
        TypeOrmModule.forRoot({
            type: 'mysql',
            host: process.env.DB_HOST ?? 'localhost',
            port: parseInt(process.env.DB_PORT ?? '3306', 10),
            username: process.env.DB_USERNAME ?? 'root',
            password: process.env.DB_PASSWORD ?? '123456789',
            database: process.env.DB_NAME ?? 'cafemeowmeow',

            // 🎯 Entities ทั้งหมดถูกระบุที่นี่
            entities: [Cafe, Order, OrderItems],
            synchronize: false,
        }),

        // Feature Modules
        CafesModule,
        OrdersModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
