import { Body, Controller, Post, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import type { AuthUser } from '../../common/types/role.type';
import { AuthService } from './auth.service';
import { ForgotPasswordDto, LoginDto, OtpDto, RegisterDto, ResetPasswordDto, TokenDto } from './dto/auth.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Public()
  @Post('register')
  async register(@Body() dto: RegisterDto, @Res({ passthrough: true }) response: Response) {
    const result = await this.auth.register(dto);
    this.setCookies(response, result.accessToken, result.refreshToken);
    return result;
  }

  @Public()
  @Post('login')
  async login(@Body() dto: LoginDto, @Res({ passthrough: true }) response: Response) {
    const result = await this.auth.login(dto);
    this.setCookies(response, result.accessToken, result.refreshToken);
    return result;
  }

  @Post('refresh')
  refresh(@CurrentUser() user: AuthUser) {
    return this.auth.refresh(user);
  }

  @Post('logout')
  logout(@Res({ passthrough: true }) response: Response) {
    response.clearCookie('access_token');
    response.clearCookie('refresh_token');
    return this.auth.logout();
  }

  @Public()
  @Post('forgot-password')
  forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.auth.requestPasswordReset(dto.email);
  }

  @Public()
  @Post('reset-password')
  resetPassword(@Body() _dto: ResetPasswordDto) {
    return this.auth.resetPassword();
  }

  @Public()
  @Post('verify-email')
  verifyEmail(@Body() _dto: TokenDto) {
    return this.auth.verifyEmail();
  }

  @Public()
  @Post('verify-otp')
  verifyOtp(@Body() _dto: OtpDto) {
    return this.auth.verifyOtp();
  }

  private setCookies(response: Response, accessToken: string, refreshToken: string) {
    const secure = process.env.NODE_ENV === 'production';
    response.cookie('access_token', accessToken, { httpOnly: true, sameSite: 'lax', secure });
    response.cookie('refresh_token', refreshToken, { httpOnly: true, sameSite: 'lax', secure });
  }
}
