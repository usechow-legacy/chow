import { IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';

export class CreateProjectDto {
  @Length(3, 63)
  physical_name: string;

  @Length(3, 63)
  logical_name: string;

  @IsString()
  @IsOptional()
  file_name: string;

  @IsString()
  @IsNotEmpty()
  product: string;
}
