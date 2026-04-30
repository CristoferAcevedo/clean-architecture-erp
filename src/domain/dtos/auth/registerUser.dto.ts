import { Validators } from "../../../config/validators";

export class RegisterUserDTO {

    private constructor(
        public name: string, 
        public email: string, 
        public password: string
    ){}

    static create(object: {[key: string]: any}): [string?,RegisterUserDTO?] {

        const { name, email, password } = object;

        if(!name || typeof name !== 'string'){
            return ['Name is required and must be a string'];
        }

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

        return ["", new RegisterUserDTO(name, email, password)];
    }

}
