import { IsString, IsOptional, MaxLength } from 'class-validator';

export class UpdateRfidDto {
  @IsString()
  @IsOptional()
  @MaxLength(20)
  uuidCard?: string;
}