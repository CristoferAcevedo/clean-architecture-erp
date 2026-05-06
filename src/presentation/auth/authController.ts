import { Request,Response } from "express";
import { RegisterUserDTO } from "../../domain/dtos/auth/registerUser.dto";
// import { AuthRepository } from "../../domain/repositories/auth.repository";
import { RegisterUser } from "../../aplication/use-cases/register.use-case";
import { LoginUserDto } from "../../domain/dtos/auth/loginUser.dto";
import { LoginUser } from "../../aplication/use-cases/login.use-case";

//controllador de usuarios
export class AuthController {

    //constructor de la clase, con inyección de dependencias del repositorio de autenticación
    constructor(
        private readonly registerUseCase: RegisterUser,
        private readonly loginUseCase: LoginUser
    ){}

    //método para el login de usuarios
    loginUser = (req: Request, res: Response)  =>{

        const [error, loginDto] = LoginUserDto.create(req.body);
        if (error) {
            return res.status(400).json({ error });
        }

        this.loginUseCase.execute(loginDto!)
            .then((user) => {
                res.status(200).json({ message: 'Login successful', user });
            })
            .catch((err) => {
                res.status(500).json({ error: 'Internal server error' });
            });
    }

    //método para el registro de usuarios
    registerUser = (req: Request, res: Response) => {
        const [error, registerDto] = RegisterUserDTO.create(req.body);
        if (error) {
            return res.status(400).json({ error });
        }

        this.registerUseCase.execute(registerDto!)
            .then((user) => {
                res.status(201).json({ message: 'User registered successfully', user });
            })
            .catch((err) => {
                res.status(500).json(error);
            });
    }
}