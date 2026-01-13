import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cafe } from './cafe.entity';

//เพื่อระบุว่าคลาสนี้สามารถ Injected อื่นได้
@Injectable()
export class CafesService {
  constructor(
    @InjectRepository(Cafe)
    // ประกาศตัวแปร private สำหรับเก็บ Repository เพื่อใช้ในการติดต่อฐานข้อมูล
    private cafesRepository: Repository<Cafe>, 
  ) {}
  // ฟังก์ชันดึงรายการคาเฟ่ทั้งหมด
  async findAll(): Promise<Cafe[]> {
    return this.cafesRepository.find(); // ใช้เมธอด find() ของ Repository
  }
  // ฟังก์ชันดึงคาเฟ่ตาม ID
  async findOne(id: number): Promise<Cafe> {
    const cafe = await this.cafesRepository.findOneBy({ id }); 
    
    // ตรวจสอบว่าพบคาเฟ่หรือไม่
    if (!cafe) {
      throw new NotFoundException(`Food with ID ${id} not found`); 
    }
    return cafe;
  }

  // ฟังก์ชันสร้างคาเฟ่ใหม่
  async create(cafe: Cafe): Promise<Cafe> {
    return this.cafesRepository.save(cafe); 
  }

  // ฟังก์ชันอัปเดตข้อมูลคาเฟ่
  async update(id: number, cafe: Partial<Cafe>): Promise<Cafe> {
    const existingCafe = await this.cafesRepository.findOneBy({ id });
    if (!existingCafe) {
      throw new NotFoundException(`Food with ID ${id} not found`);
    }
    await this.cafesRepository.update(id, cafe);
    const updatedCafe = await this.cafesRepository.findOneBy({ id });
    if (!updatedCafe) { 
      throw new NotFoundException(`Food with ID ${id} not found after update`);
    }
    return updatedCafe;
  }

  // ฟังก์ชันลบคาเฟ่
  async remove(id: number): Promise<void> {
    const existingCafe = await this.cafesRepository.findOneBy({ id });
    if (!existingCafe) {
      throw new NotFoundException(`Food with ID ${id} not found`);
    }
    await this.cafesRepository.delete(id); // ใช้เมธอด delete() ของ Repository
  }
}