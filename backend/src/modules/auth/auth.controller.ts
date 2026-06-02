import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Request, Response } from 'express';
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
  async register(@Body() dto: RegisterDto, @Req() request: Request, @Res({ passthrough: true }) response: Response) {
    const result = await this.auth.register(dto, this.sessionContext(request));
    this.setCookies(response, result.accessToken, result.refreshToken);
    return result;
  }

  @Public()
  @Post('login')
  async login(@Body() dto: LoginDto, @Req() request: Request, @Res({ passthrough: true }) response: Response) {
    const result = await this.auth.login(dto, this.sessionContext(request));
    this.setCookies(response, result.accessToken, result.refreshToken);
    return result;
  }

  @Post('refresh')
  async refresh(@CurrentUser() user: AuthUser, @Res({ passthrough: true }) response: Response) {
    const result = await this.auth.refresh(user);
    this.setCookies(response, result.accessToken, result.refreshToken);
    return result;
  }

  @Get('me')
  me(@CurrentUser() user: AuthUser) {
    return this.auth.me(user.sub);
  }

  @Post('logout')
  logout(@CurrentUser() user: AuthUser, @Res({ passthrough: true }) response: Response) {
    response.clearCookie('access_token');
    response.clearCookie('refresh_token');
    return this.auth.logout(user);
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
    const maxAge = Number(process.env.SESSION_ABSOLUTE_TTL_DAYS ?? 7) * 24 * 60 * 60 * 1000;
    response.cookie('access_token', accessToken, { httpOnly: true, sameSite: 'lax', secure, maxAge });
    response.cookie('refresh_token', refreshToken, { httpOnly: true, sameSite: 'lax', secure, maxAge });
  }

  private sessionContext(request: Request) {
    return {
      userAgent: request.headers['user-agent'],
      ipAddress: request.ip,
    };
  }
}
