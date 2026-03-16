/*
  Warnings:

  - A unique constraint covering the columns `[moduleId,order]` on the table `QuizQuestion` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "QuizQuestion_moduleId_order_key" ON "QuizQuestion"("moduleId", "order");
