import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity()
export class Cafe {
  @PrimaryGeneratedColumn()
  id: number;
  @Column({ length: 120 })
  food: string;
  @Column('decimal', { precision: 10, scale: 2 })
  price: number;
  @Column({ length: 255 })
  imageUrl: string;
}
