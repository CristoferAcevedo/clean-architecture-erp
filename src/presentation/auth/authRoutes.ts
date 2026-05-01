import { Router } from "express";
import { AuthController } from "./authController";
import { AuthRepositoryImpl } from "../../infrastructure/repositories/auth.repository.impl";
import { AuthDatasourceImpl } from "../../infrastructure/datasources/auth.datasource.impl";
import { RegisterUser } from "../../aplication/use-cases/register.use-case";


export class AuthRoutes {

    static get routes(): Router {
        const router = Router();

        const database = new AuthDatasourceImpl();

        const authRepository = new AuthRepositoryImpl(database);

        const registerUseCase = new RegisterUser(authRepository);

        const authController = new AuthController(registerUseCase);


        router.post('/login', authController.loginUser);
        router.post('/register', authController.registerUser);

        return router;
    }
}
