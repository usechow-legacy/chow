import {
  IsAlpha,
  IsEmail,
  IsNumberString,
  IsString,
  Length,
  MaxLength,
  MinLength,
} from 'class-validator';

export class SignupDto {
  @IsNumberString()
  @Length(6, 6, { message: 'Code must be 6 digits long' })
  code: string;

  @IsAlpha()
  @Length(3, 63)
  firstname: string;

  @IsAlpha()
  @Length(3, 63)
  lastname: string;

  @IsEmail({ ignore_max_length: true }) // '@IsEmail' uses 254 as max email length, but we need 320
  @MaxLength(320)
  email: string;

  @MinLength(6)
  password: string;
}
