import { IsEmail, IsNumberString, Length, MinLength } from "class-validator";

export class SignupDto {
  @IsNumberString()
  @Length(6, 6, { message: "Code must be 6 digits long" })
  code: string;

  @Length(2, 63)
  firstname: string;

  @Length(2, 63)
  lastname: string;

  @IsEmail()
  email: string;

  @MinLength(6)
  password: string;
}
