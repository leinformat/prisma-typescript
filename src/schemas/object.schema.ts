import { z } from "zod";

export const createRecordSchema = z.object({
  body: z.object({
    title: z.string().trim().min(1).max(100),
    content: z.string().trim().max(1000).optional(),
    published: z.boolean().optional(),
    authorId: z.number().int(),
  }),
  params: z.object({
    objectType: z.string().min(1),
  }),
});

export const deleteRecordSchema = z.object({
  params: z.object({
    id: z.string().min(1).max(100),
    objectType: z.string().min(1),
  }),
});

export const updateRecordSchema = z.object({
  body: z
    .object({
      title: z.string().trim(),
      content: z.string(),
      published: z.boolean(),
      authorId: z.number().int(),
    })
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
      message: "At least one field must be provided",
    }),
  params: z.object({
    id: z.string().min(1).max(100),
    objectType: z.string().min(1),
  }),
});
