import { IsString, Matches, Length } from 'class-validator';

export class SendOtpDto {
  @IsString()
  @Matches(/^(\+880|880|0)?1[3-9]\d{8}$/, { message: 'Invalid BD phone number' })
  phone: string;
}
