import { AuthDataSource } from "../../domain/datasources/auth.datasource";
import { LoginUserDto } from "../../domain/dtos/auth/loginUser.dto";
import { RegisterUserDTO } from "../../domain/dtos/auth/registerUser.dto";
import { UserEntity } from "../../domain/entities/user.entity";
import { AuthRepository } from "../../domain/repositories/auth.repository";


export class AuthRepositoryImpl implements AuthRepository{

    constructor(
        private readonly authDatasource: AuthDataSource
    ){}


    register(registerUserDto: RegisterUserDTO): Promise<UserEntity> {

        return this.authDatasource.register(registerUserDto);

    }

    login(loginUserDto: LoginUserDto): Promise<UserEntity> {
        return this.authDatasource.login(loginUserDto);
    }
}