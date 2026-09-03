-- CreateEnum
CREATE TYPE "ContentType" AS ENUM ('ACADEMIC', 'CREATIVE');

-- CreateEnum
CREATE TYPE "EducationLevel" AS ENUM ('UNIVERSITY', 'SCHOOL');

-- CreateEnum
CREATE TYPE "CreativeType" AS ENUM ('POEM', 'PROSE', 'EBOOK', 'OTHERS');

-- AlterTable
ALTER TABLE "Note" ADD COLUMN     "board" TEXT,
ADD COLUMN     "contentType" "ContentType",
ADD COLUMN     "creativeType" "CreativeType",
ADD COLUMN     "degree" TEXT,
ADD COLUMN     "educationLevel" "EducationLevel",
ADD COLUMN     "schoolClass" INTEGER,
ADD COLUMN     "semester" INTEGER,
ADD COLUMN     "university" TEXT;
