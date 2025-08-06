import { IsString, IsOptional, MaxLength, IsUUID } from 'class-validator';

export class UpdateUserDto {
  @IsString()
  @IsOptional()
  @MaxLength(150)
  name?: string;

  @IsUUID()
  @IsOptional()
  rfidId?: string;
}