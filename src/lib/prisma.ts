// this file is used to create a singleton instance of PrismaClient and export it for use in the rest of the application. 
// This ensures that we are not creating multiple instances of PrismaClient, which can lead to issues with database connections.

// we use pool here so that we can reuse the same connection for multiple queries, 
// which can improve performance and reduce the number of connections to the database.


import { PrismaClient } from "../generated/prisma";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { DATABASE_URL } from "../config/config";

const pool = new Pool({
  connectionString: DATABASE_URL,
});

const adapter = new PrismaPg(pool);

export const prisma = new PrismaClient({
  adapter,
});