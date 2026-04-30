import { AuthDataSource } from "../../domain/datasources/auth.datasource";
import { RegisterUserDTO } from "../../domain/dtos/auth/registerUser.dto";
import { UserEntity } from "../../domain/entities/user.entity";
import { CustomError } from "../../domain/errors/custom.error";

export class AuthDatasourceImpl implements AuthDataSource {


    async register(registerUserDto: RegisterUserDTO): Promise<UserEntity> {
        
        const {name,email,password} = registerUserDto;

        try {


            return new UserEntity("1", name, email, password, ["user"]);
            
        } catch (error) {
            if(error instanceof Error){
                throw error;
            }

            throw CustomError.internalServerError()
        }

    }


}