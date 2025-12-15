import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
    // With Prisma 7, connection string is handled by config usually, 
    // but client instantiation might need explicit datasource url if environment variable injection works differently.
    // However, given the migration worked, let's try standard instantiation.
    // If it fails, we might need to pass datasource url here.
});

export default prisma;
