import { Router } from "express";
import { AuthRoutes } from "./auth/authRoutes";


export class AppRoutes {

    static get routes(): Router {
        const router = Router();

        router.use('/api/auth', AuthRoutes.routes)
        // router.use('/api/users')
        // router.use('/api/products')

        return router;
    }
}
