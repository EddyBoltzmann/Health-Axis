import { IsEmail, IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import type { Role } from '../../../common/types/role.type';

export class RegisterDto {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(8)
  password!: string;

  @IsString()
  displayName!: string;

  @IsOptional()
  @IsEnum(['PATIENT', 'PROVIDER', 'ADMIN'])
  role?: Role;
}

export class LoginDto {
  @IsEmail()
  email!: string;

  @IsString()
  password!: string;
}

export class TokenDto {
  @IsString()
  token!: string;
}

export class ForgotPasswordDto {
  @IsEmail()
  email!: string;
}

export class ResetPasswordDto {
  @IsString()
  token!: string;

  @IsString()
  @MinLength(8)
  password!: string;
}

export class OtpDto {
  @IsEmail()
  email!: string;

  @IsString()
  code!: string;
}
