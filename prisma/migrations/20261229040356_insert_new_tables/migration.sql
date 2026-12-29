-- CreateEnum
CREATE TYPE "STATUS" AS ENUM ('published', 'drafted');

-- CreateTable
CREATE TABLE "Events" (
    "id" UUID NOT NULL,
    "nameEvent" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "description" TEXT NOT NULL,
    "poster" TEXT,
    "status" "STATUS" NOT NULL DEFAULT 'published',

    CONSTRAINT "Events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TicketTypes" (
    "id" SERIAL NOT NULL,
    "eventsId" UUID,
    "name" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "quota" INTEGER NOT NULL,
    "sold" INTEGER NOT NULL,
    "SaleStart" TIMESTAMP(3) NOT NULL,
    "SaleEnd" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TicketTypes_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "TicketTypes" ADD CONSTRAINT "TicketTypes_eventsId_fkey" FOREIGN KEY ("eventsId") REFERENCES "Events"("id") ON DELETE SET NULL ON UPDATE CASCADE;
