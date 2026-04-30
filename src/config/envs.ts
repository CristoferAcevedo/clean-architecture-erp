import 'dotenv/config';
import { get } from 'env-var';

// toma de las variables de entorno y aplica validaciones sobre las mismas
export const envs = {
    PORT: get('PORT').required().asPortNumber(),
}