// services/database/index.ts
import * as service from "./database.service";
import type { DBService } from "../../types/types.d";

export const dbService: DBService = {
  getRecords: service.getRecords,
  createRecord: service.createRecord,
  deleteRecord: service.deleteRecord,
  updateRecord: service.updateRecord
};