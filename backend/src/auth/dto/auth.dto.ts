import {
  IsEmail,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

export class SignupDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  name: string;

  @IsOptional() @IsNumber() @Min(1) age?: number;
  @IsOptional() @IsNumber() @Min(1) weight?: number;
  @IsOptional() @IsNumber() @Min(1) height?: number;
  @IsOptional() @IsNumber() @Min(0) goalCalories?: number;
}

export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}
