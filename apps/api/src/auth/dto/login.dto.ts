import { IsEmail, MaxLength, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail({ ignore_max_length: true }) // '@IsEmail' uses 254 as max email length, but we need 320
  @MaxLength(320)
  email: string;

  @MinLength(6)
  password: string;
}
