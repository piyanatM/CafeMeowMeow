import { Module } from '@nestjs/common';
import { CafesController } from './cafes.controller';
import { CafesService } from './cafes.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cafe } from './cafe.entity';

@Module({

  imports: [
    // กำหนดค่า TypeOrmModule ให้รู้จัก Entity ที่ใช้ในโมดูลนี้ บอก TypeORM ว่าจะใช้ Entity 'Cafe' ในโมดูลนี้
    TypeOrmModule.forFeature([Cafe]), 
  ],
  controllers: [CafesController], // กำหนดให้ CafesController จัดการเส้นทาง (Routes) ที่เกี่ยวข้องกับคาเฟ่
  providers: [CafesService], // กำหนดให้ CafesService สามารถInject ไปยัง Controller หรือ Services อื่น ๆ ได้
})

export class CafesModule {}
