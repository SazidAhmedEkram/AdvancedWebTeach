import { Type } from 'class-transformer';
import { IsEmail, IsInt, IsString, Min } from 'class-validator';

export class CreateEmployeeDto {
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  phone: string;

  @IsString()
  password: string;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  age: number;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  yearsOfWorking: number;
}
