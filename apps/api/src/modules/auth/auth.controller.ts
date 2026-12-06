import { Body, Controller, Get, HttpCode, Post, Req, UseGuards } from '@nestjs/common';
import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { AuthService } from './auth.service';
import { Public } from '../../common/decorators/public.decorator';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';

class RegisterBody {
  @IsOptional() @IsEmail() email?: string;
  @IsOptional() @IsString() phone?: string;
  @IsString() @MinLength(8) password!: string;
  @IsString() fullName!: string;
}

class LoginBody {
  @IsString() identifier!: string; // email atau phone
  @IsString() @MinLength(1) password!: string;
}

class RefreshBody {
  @IsString() refreshToken!: string;
}

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Public() @Post('register') @HttpCode(201)
  register(@Body() body: RegisterBody) {
    return this.auth.register(body);
  }

  @Public() @Post('login') @HttpCode(200)
  login(@Body() body: LoginBody, @Req() req: Request) {
    return this.auth.login(body.identifier, body.password, req.headers['user-agent'], req.ip);
  }

  @Public() @Post('refresh') @HttpCode(200)
  refresh(@Body() body: RefreshBody, @Req() req: Request) {
    return this.auth.refresh(body.refreshToken, req.headers['user-agent'], req.ip);
  }

  @Post('logout') @HttpCode(204)
  async logout(@Body() body: RefreshBody) {
    await this.auth.logout(body.refreshToken);
  }

  @Get('me')
  me(@CurrentUser() user: CurrentUserPayload) {
    return this.auth.me(user.sub);
  }
}
