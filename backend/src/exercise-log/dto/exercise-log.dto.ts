import { IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateExerciseLogDto {
  @IsOptional()
  @IsString()
  userId?: string; // defaults to 'user-1'

  @IsOptional()
  @IsString()
  date?: string; // YYYY-MM-DD, defaults to today

  @IsString()
  exerciseId: string;

  @IsNumber()
  @Min(1)
  durationMinutes: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  weight?: number; // kg; falls back to the user's stored weight
}
