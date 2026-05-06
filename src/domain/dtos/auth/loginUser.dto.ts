import { Validators } from "../../../config/validators";
import { RegisterUserDTO } from "./registerUser.dto";

export class LoginUserDto {

    private constructor(
        public email: string,
        public password: string
    ){}

    static create(object: {[key: string]: any}): [string?,LoginUserDto?] {

        const { email, password } = object;


        if(!email || typeof email !== 'string'){
            return ['Email is required and must be a string'];
        }

        if (!Validators.email.test(email)) {
            return ['Email is not valid'];
        }

        if(!password || typeof password !== 'string'){
            return ['Password is required and must be a string'];
        }
        if(password.length < 6){
            return ['Password must be at least 6 characters long'];
        }

        return ["", new LoginUserDto(email, password)];
    }
}