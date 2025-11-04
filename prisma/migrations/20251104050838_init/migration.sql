-- CreateTable
CREATE TABLE "products" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "tagline" TEXT NOT NULL,
    "specialization" TEXT NOT NULL,
    "images" TEXT[],

    CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);
