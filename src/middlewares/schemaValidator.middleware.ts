import { ZodObject,ZodError } from "zod";
import type { Request, Response, NextFunction } from "express";

export const schemaValidation = 
(schema: ZodObject) => (req: Request, res: Response, next: NextFunction) =>{
  try {
    schema.parse({
      body: req.body.properties,
      params: req.params,
      query: req.query,
    });
    next();  
  } catch (error) {

    if (error instanceof ZodError) {
      const { issues } = error;
      const message =  issues;
      res.status(401).json({
        success: false,
        message,
      });
      return;
    }

    res.status(400).json({
      success: "Internal Server Error"
    });
  }
};