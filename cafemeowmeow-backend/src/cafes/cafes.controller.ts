import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { CafesService } from './cafes.service';
import { Cafe } from './cafe.entity';
// เพื่อกำหนดว่าคลาสนี้จะจัดการ Request ที่มี Base Route เป็น '/cafes'
@Controller('cafes')
export class CafesController {
  constructor(
    // private readonly: กำหนดตัวแปรสำหรับเก็บ Service และป้องกันการแก้ไข
    private readonly cafesService: CafesService,
  ) {}

  @Get()
  findAll(): Promise<Cafe[]> {
    // เรียกใช้เมธอด findAll() ของ Service เพื่อดึงรายการคาเฟ่ทั้งหมด
    return this.cafesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Cafe> {
    // แปลงค่า id จาก string เป็น integer ก่อนส่งให้ Service
    return this.cafesService.findOne(parseInt(id));
  }

  @Post()
  create(@Body() cafe: Cafe): Promise<Cafe> {
    // เรียกใช้เมธอด create() ของ Service เพื่อบันทึกข้อมูล
    return this.cafesService.create(cafe);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() cafe: Cafe): Promise<Cafe> {
    // แปลง id เป็น integer แล้วส่งให้ Service
    return this.cafesService.update(parseInt(id), cafe);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    // แปลง id เป็น integer แล้วเรียกใช้เมธอด remove() ของ Service
    return this.cafesService.remove(parseInt(id));
  }
}
