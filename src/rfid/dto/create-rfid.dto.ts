import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class CreateRfidDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  uuidCard: string;
}