import express, { Router } from 'express';

interface Options {
    port?: number;
    router: Router
}

export class Server {

    public readonly app = express();
    private readonly port:number;
    private readonly router: Router;

    constructor(options: Options){
        this.port = options.port || 3000;
        this.router = options.router;
    }

    async start(){

        //midelware
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));

        this.app.use(this.router);

        this.app.listen(this.port, () => {
            console.log(`Server is running on port ${this.port}`);
        });
    }

}