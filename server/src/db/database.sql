CREATE EXTENSION IF NOT EXISTS "pgcrypto";

/*
    USERS TABLE
*/
CREATE TABLE "Users" (
    "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "name" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255) NOT NULL UNIQUE,
    "password" VARCHAR(255) NOT NULL,
    "role" VARCHAR(255) NOT NULL DEFAULT 'user',
    "created_at" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updated_at" TIMESTAMP NOT NULL DEFAULT NOW(),
    CHECK ("role" IN ('user', 'admin', 'manager'))
);

/*
    PRODUCTS TABLE
*/
CREATE TABLE "Products" (
    "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "name" VARCHAR(255) NOT NULL,
    "picture" VARCHAR(255) NOT NULL,
    "price" DECIMAL NOT NULL,
    "stock" INTEGER NOT NULL,
    "created_at" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updated_at" TIMESTAMP NOT NULL DEFAULT NOW(),
    CHECK ("stock" >= 0)
);

/*
    LOGS TABLE
*/
CREATE TABLE "Logs" (
    "id" SERIAL PRIMARY KEY,
    "user_id" UUID NOT NULL,
    "action" VARCHAR(255) NOT NULL,
    "affected_id" UUID NOT NULL,
    "affected_type" VARCHAR(50) NOT NULL CHECK ("affected_type" IN ('user', 'product')),
    "created_at" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updated_at" TIMESTAMP NOT NULL DEFAULT NOW(),
    FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE CASCADE
);

/*
    CAR TABLE
*/
CREATE TABLE "Car" (
    "id" SERIAL PRIMARY KEY,
    "user_id" UUID NOT NULL,
    "product_id" UUID NOT NULL,
    "created_at" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updated_at" TIMESTAMP NOT NULL DEFAULT NOW(),
    FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE CASCADE,
    FOREIGN KEY ("product_id") REFERENCES "Products"("id") ON DELETE CASCADE
)