import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { OrderItems } from './orderItem.entity';
@Entity()
export class Order {
    @PrimaryGeneratedColumn()
    id: number;

    // ราคารวมของคำสั่งซื้อทั้งหมด
    @Column('decimal', { precision: 10, scale: 2 })
    total: number;

    // วันที่และเวลาที่สั่งซื้อ
    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    timestamp: Date;

    // ความสัมพันธ์ One-to-Many: หนึ่ง Order มีหลาย OrderItem
    @OneToMany(() => OrderItems, orderItems => orderItems.order, {
        cascade: true // ให้บันทึก OrderItem พร้อมกับ Order
    })
    items: OrderItems[];

    // Column สำหรับ User ID (ถ้ามีการ Login)
    // @Column({ nullable: true })
    // userId: number;
}