
import { Controller, Post, Body } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {

  @Post('register')
  register(@Body() createUserDto: CreateUserDto) {

    return {
      message: 'User registered successfully',
      user: {
        fullName: createUserDto.fullName,
        email: createUserDto.email,
        age: createUserDto.age,
        phone: createUserDto.phone,
        accountType: createUserDto.accountType,
        address: createUserDto.address,
      },
    };
  }
}
