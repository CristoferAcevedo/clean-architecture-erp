import { Router } from "express";
import { AuthController } from "./authController";
import { AuthRepositoryImpl } from "../../infrastructure/repositories/auth.repository.impl";
import { AuthDatasourceImpl } from "../../infrastructure/datasources/auth.datasource.impl";


export class AuthRoutes {

    static get routes(): Router {
        const router = Router();

        const database = new AuthDatasourceImpl();

        const authRepository = new AuthRepositoryImpl(database);

        const authController = new AuthController(authRepository);

        router.post('/login', authController.loginUser);
        router.post('/register', authController.registerUser);

        return router;
    }
}
