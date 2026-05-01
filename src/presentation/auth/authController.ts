import { Request,Response } from "express";
import { RegisterUserDTO } from "../../domain/dtos/auth/registerUser.dto";
// import { AuthRepository } from "../../domain/repositories/auth.repository";
import { RegisterUser } from "../../aplication/use-cases/register.use-case";

//controllador de usuarios
export class AuthController {

    //constructor de la clase, con inyección de dependencias del repositorio de autenticación
    constructor(
        private readonly registerUseCase: RegisterUser
    ){}

    //método para el login de usuarios
    loginUser = (req: Request, res: Response)  =>{

        const [error, registerDto] = RegisterUserDTO.create(req.body);
        res.json({message: 'Login successful'});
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