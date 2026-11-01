
import {
  IsString,
  IsNotEmpty,
  MinLength,
  IsEmail,
  Matches,
  IsInt,
  Min,
  Max,
  IsIn,
  IsOptional,
} from 'class-validator';

import { Type } from 'class-transformer';

export class CreateUserDto {

  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  fullName!: string;

  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/)
  password!: string;

  @Type(() => Number)
  @IsInt()
  @Min(18)
  @Max(60)
  age!: number;

  @IsString()
  @IsNotEmpty()
  @Matches(/^01\d{9}$/)
  phone!: string;

  @IsNotEmpty()
  @IsIn(['student', 'teacher'])
  accountType!: string;

  @IsOptional()
  @IsString()
  @MinLength(10)
  address?: string;
}
