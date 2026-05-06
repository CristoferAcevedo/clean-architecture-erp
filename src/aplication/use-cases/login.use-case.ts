import { LoginUserDto } from "../../domain/dtos/auth/loginUser.dto";
import { UserEntity } from "../../domain/entities/user.entity";
import { AuthRepository } from "../../domain/repositories/auth.repository";


interface loginUseCase {
    execute: (user: LoginUserDto) => Promise<UserEntity>;
}

export class LoginUser implements loginUseCase {

    constructor(
        private readonly authRepository: AuthRepository
    ){}

    async execute(user: LoginUserDto): Promise<UserEntity>{
        try {
            return this.authRepository.login(user);
        } catch (error) {
            throw error;
        }
    };
}