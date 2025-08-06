import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Put, 
  Param, 
  Delete,
  HttpCode,
  HttpStatus 
} from '@nestjs/common';
import { CreateRfidDto } from './dto/create-rfid.dto';
import { UpdateRfidDto } from './dto/update-rfid.dto';
import { RfidService } from './frid.service';

@Controller('rfid')
export class RfidController {
  constructor(private readonly rfidService: RfidService) {}

  @Get()
  findAll() {
    return this.rfidService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rfidService.findOne(id);
  }

  @Post()
  create(@Body() createRfidDto: CreateRfidDto) {
    return this.rfidService.create(createRfidDto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateRfidDto: UpdateRfidDto) {
    return this.rfidService.update(id, updateRfidDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    await this.rfidService.remove(id);
  }
}