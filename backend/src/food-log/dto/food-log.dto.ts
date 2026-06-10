import { IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateFoodLogDto {
  @IsOptional()
  @IsString()
  userId?: string; // defaults to 'user-1'

  @IsOptional()
  @IsString()
  date?: string; // YYYY-MM-DD, defaults to today

  @IsString()
  foodId: string;

  @IsNumber()
  @Min(0.1)
  quantity: number; // multiplier of the food's serving
}
