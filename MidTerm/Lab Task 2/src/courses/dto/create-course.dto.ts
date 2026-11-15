import { IsInt, IsNotEmpty, IsString, Max, MaxLength, Min } from 'class-validator';

export class CreateCourseDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(20)
  code: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(160)
  title: string;

  @IsNotEmpty()
  @IsInt()
  @Min(1)
  @Max(6)
  credits: number;
}
