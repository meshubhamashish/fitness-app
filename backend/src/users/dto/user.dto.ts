import { IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class UpdateUserDto {
  @IsOptional() @IsString() name?: string;
  @IsOptional() @IsNumber() @Min(1) age?: number;
  @IsOptional() @IsNumber() @Min(1) weight?: number; // kg
  @IsOptional() @IsNumber() @Min(1) height?: number; // cm
  @IsOptional() @IsNumber() @Min(0) goalCalories?: number;
}
