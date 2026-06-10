import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto, LoginDto } from './dto/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  signup(@Body() dto: SignupDto) {
    return { user: this.authService.signup(dto) };
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
    return { user: this.authService.login(dto) };
  }
}
