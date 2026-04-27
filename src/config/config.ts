//use config file to load environment variables and 
// export them for use in the rest of the application.

import dotenv from 'dotenv';

dotenv.config({
    path: './.env'
});

export const NODE_ENV = process.env.NODE_ENV || 'development';
export const PORT = Number(process.env.PORT) || 4001;
export const DATABASE_URL = process.env.DATABASE_URL;
export const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
