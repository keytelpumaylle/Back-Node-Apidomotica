import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Rfid } from './rfid.entity';
import { CreateRfidDto } from './dto/create-rfid.dto';
import { UpdateRfidDto } from './dto/update-rfid.dto';

@Injectable()
export class RfidService {
  constructor(
    @InjectRepository(Rfid)
    private rfidRepository: Repository<Rfid>,
  ) {}

  async findAll(): Promise<Rfid[]> {
    return this.rfidRepository.find();
  }

  async findOne(id: string): Promise<Rfid> {
    const rfid = await this.rfidRepository.findOne({ where: { id } });
    if (!rfid) {
      throw new NotFoundException(`RFID with ID ${id} not found`);
    }
    return rfid;
  }

  async create(createRfidDto: CreateRfidDto): Promise<Rfid> {
    

    const rfid = this.rfidRepository.create({
      id: uuidv4(),
      uuidCard: createRfidDto.uuidCard,
      createdAt: new Date(),
    });
    return this.rfidRepository.save(rfid);
  }

  async update(id: string, updateRfidDto: UpdateRfidDto): Promise<Rfid> {
    const rfid = await this.findOne(id);
    
    if (updateRfidDto.uuidCard !== undefined) {
      rfid.uuidCard = updateRfidDto.uuidCard;
    }

    return this.rfidRepository.save(rfid);
  }

  async remove(id: string): Promise<void> {
    const rfid = await this.findOne(id);
    await this.rfidRepository.remove(rfid);
  }
}