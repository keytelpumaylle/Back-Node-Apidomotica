import { IsString, IsNotEmpty, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRfidDto {
  @ApiProperty({
    example: 'AB12-CD34-EF56',
    description: 'UUID de la tarjeta RFID, máximo 20 caracteres.',
    maxLength: 20,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  uuidCard: string;
}
