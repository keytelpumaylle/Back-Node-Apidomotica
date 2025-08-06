import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Rfid } from './rfid.entity';
import { RfidController } from './rfid.controller';
import { RfidService } from './frid.service';

@Module({
  imports: [TypeOrmModule.forFeature([Rfid])],
  controllers: [RfidController],
  providers: [RfidService],
})
export class RfidModule {}