import { IsString, IsNotEmpty, MaxLength, IsOptional, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    example: 'Juan Pérez',
    description: 'Nombre completo del usuario',
    maxLength: 150,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  name: string;

  @ApiPropertyOptional({
    example: 'cbe1992a-e0b7-4c9a-9671-279045ebbf7f',
    description: 'ID del RFID asignado al usuario. Es opcional.',
  })
  @IsUUID()
  @IsOptional()
  rfidId?: string;
}
