import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Order } from './order.entity';
// import { Cafe } from './Cafe'; // ไม่จำเป็นต้องใช้, เก็บข้อมูลที่สำคัญพอ

@Entity()
export class OrderItems {
    @PrimaryGeneratedColumn()
    id: number;

    // ชื่ออาหาร/เมนู (สามารถเก็บเป็น string ได้เลย ป้องกันราคาหรือชื่อใน Cafe entity เปลี่ยนแปลง)
    @Column({ length: 120 })
    food: string;

    // ราคา ณ ตอนที่สั่งซื้อ (เพื่อบันทึกประวัติที่ถูกต้อง)
    @Column('decimal', { precision: 10, scale: 2 })
    price: number;

    // จำนวนที่สั่ง
    @Column('int')
    quantity: number;

    // ความสัมพันธ์ Many-to-One: หลาย OrderItem อยู่ในหนึ่ง Order
    @ManyToOne(() => Order, order => order.items)
    order: Order;

    // หากต้องการทราบว่า OrderItem นี้มาจาก Cafe ID ไหน
    // @Column()
    // cafeId: number;
}