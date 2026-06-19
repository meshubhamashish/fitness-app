import { IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class UpdateDailyMetricsDto {
  @IsOptional()
  @IsString()
  userId?: string;

  @IsString()
  date: string; // YYYY-MM-DD

  @IsOptional()
  @IsNumber()
  @Min(0)
  waterIntake?: number; // in ml

  @IsOptional()
  @IsNumber()
  @Min(0)
  sleepHours?: number; // in hours

  @IsOptional()
  @IsNumber()
  @Min(0)
  weight?: number; // in kg
}
