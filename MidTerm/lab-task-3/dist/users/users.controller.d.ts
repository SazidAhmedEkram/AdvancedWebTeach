import { CreateUserDto } from './dto/create-user.dto';
export declare class UsersController {
    register(createUserDto: CreateUserDto): {
        message: string;
        user: {
            fullName: string;
            email: string;
            age: number;
            phone: string;
            accountType: string;
            address: string | undefined;
        };
    };
}
