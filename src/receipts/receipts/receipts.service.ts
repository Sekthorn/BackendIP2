import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Receipt } from './receipt.entity';
import { CreateReceiptDto } from './dto/create-receipt.dto';
import { UpdateReceiptDto } from './dto/update-receipt.dto';

@Injectable()
export class ReceiptsService {
  constructor(
    @InjectRepository(Receipt)
    private receiptRepo: Repository<Receipt>,
  ) {}

  findAll() {
    return this.receiptRepo.find();
  }

  findOne(id: string) {
    return this.receiptRepo.findOneBy({ id: Number(id) });
  }

  create(dto: CreateReceiptDto) {
    const receipt = this.receiptRepo.create(dto);
    return this.receiptRepo.save(receipt);
  }

  async update(id: string, dto: UpdateReceiptDto) {
    await this.receiptRepo.update(id, dto);
    return this.findOne(id);
  }

  remove(id: string) {
    return this.receiptRepo.delete(id);
  }
}
