import { LoginUserDto } from "../dtos/auth/loginUser.dto";
import { RegisterUserDTO } from "../dtos/auth/registerUser.dto";
import { UserEntity } from "../entities/user.entity";


export abstract class AuthRepository {

    abstract login(loginDto: LoginUserDto): Promise<UserEntity>;

    abstract register(registerUserDto:RegisterUserDTO): Promise<UserEntity>;
}