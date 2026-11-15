import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsString, MaxLength, Min } from 'class-validator';

export class CreateEnrollmentDto {
  @IsNotEmpty()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  studentId: number;

  @IsNotEmpty()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  courseId: number;

  @IsNotEmpty()
  @IsString()
  @MaxLength(40)
  semester: string;
}
