import { IsIn, IsNotEmpty, IsString, Length } from "class-validator";

export class CreateSectionDto {
  @Length(3, 63)
  logical_name: string;

  @Length(3, 63)
  physical_name: string;

  @IsNotEmpty()
  @IsString()
  @IsIn(["models", "pages"], {
    message: 'entity_type must be "models" or "pages"',
  })
  entity_type: string;
}
