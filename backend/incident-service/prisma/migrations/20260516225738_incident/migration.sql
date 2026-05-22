-- CreateEnum
CREATE TYPE "IncidentType" AS ENUM ('ACCIDENT', 'TRAVAUX', 'ROUTE_FERMEE', 'EMBOUTEILLAGE');

-- CreateEnum
CREATE TYPE "IncidentStatus" AS ENUM ('SIGNALE', 'EN_COURS', 'RESOLU');

-- CreateTable
CREATE TABLE "Incident" (
    "id" TEXT NOT NULL,
    "type" "IncidentType" NOT NULL,
    "status" "IncidentStatus" NOT NULL DEFAULT 'SIGNALE',
    "description" TEXT NOT NULL,
    "zoneId" TEXT NOT NULL,
    "reporterId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Incident_pkey" PRIMARY KEY ("id")
);
