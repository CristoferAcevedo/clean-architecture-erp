import { RegisterUserDTO } from "../dtos/auth/registerUser.dto";
import { UserEntity } from "../entities/user.entity";


export abstract class AuthRepository {

    // abstract login(loginDto: LoginUserDTO): Promise<UserEntity>;

    abstract register(registerUserDto:RegisterUserDTO): Promise<UserEntity>;
}