import express from "express";
import ObjectsController from "../controllers/objects.controller";
import { asyncHandler } from "../utils/asyncHandler";
import type { DBService } from "../types/types.d";
import { schemaValidation } from "../middlewares/schemaValidator.middleware";
import { createRecordSchema, deleteRecordSchema, updateRecordSchema } from "../schemas/object.schema";


export default function objectRoutes({ DBService }: { DBService: DBService }) {
  const router = express.Router({ mergeParams: true });
  const controller = ObjectsController({ DBService });

  router.get("/", asyncHandler(controller.list));
  router.post("/",schemaValidation(createRecordSchema), asyncHandler(controller.create));
  router.delete("/:id",schemaValidation(deleteRecordSchema), asyncHandler(controller.remove));
  router.patch("/:id",schemaValidation(updateRecordSchema), asyncHandler(controller.update));

  return router;
}