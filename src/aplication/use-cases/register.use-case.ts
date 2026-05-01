import { RegisterUserDTO } from "../../domain/dtos/auth/registerUser.dto";
import { UserEntity } from "../../domain/entities/user.entity";
import { AuthRepository } from "../../domain/repositories/auth.repository";


interface RegisterUseCase {
    execute: (user: RegisterUserDTO) => Promise<UserEntity>;
}

export class RegisterUser implements RegisterUseCase {

    constructor(
        // dependencies
        private readonly authRepository: AuthRepository
    ){}
    
    async execute(user: RegisterUserDTO): Promise<UserEntity> {
        try {
            // Implementation for register use case
            return await this.authRepository.register(user);
        } catch (error) {
            console.error('Error registering user:', error);
            throw error; 
        }
    }
}