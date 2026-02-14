import { IsString, IsOptional, IsBoolean } from 'class-validator';

export class RefreshTokenDto {
  @IsString()
  refreshToken: string;
}

export class LogoutDto {
  @IsString()
  refreshToken: string;

  @IsOptional()
  @IsBoolean()
  allDevices?: boolean;
}
