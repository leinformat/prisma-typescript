// objects.controller.ts
import type { Request, Response } from "express";
import type { DBService } from "../types/types.d";

const ObjectsController = ({ DBService }:{ DBService: DBService }) => ({
  // ---------------------------------------------
  // LIST
  // ---------------------------------------------
  list: async (req: Request, res: Response) => {
    const data = await DBService.getRecords({
      objectType: req.params.objectType,
    });

    res.status(200).json({ success: true, data });
  },

  // ---------------------------------------------
  // CREATE
  // ---------------------------------------------
  create: async (req: Request, res: Response) => {
    const data = await DBService.createRecord({
      objectType: req.params.objectType,
      data: req.body.properties,
    });

    res.status(201).json({ success: true, data });
  },

  // ---------------------------------------------
  // DELETE
  // ---------------------------------------------
  remove: async (req: Request, res: Response) => {
    const data = await DBService.deleteRecord({
      objectType: req.params.objectType,
      id: req.params.id,
    });

    res.status(200).json({ success: true, data });
  },

  // ---------------------------------------------
  // UPDATE
  // ---------------------------------------------
  update: async (req: Request, res: Response) => {
    const data = await DBService.updateRecord({
      objectType: req.params.objectType,
      id: req.params.id,
      data: req.body.properties
    });

    res.status(200).json({ success: true, data });
  },
});

export default ObjectsController;