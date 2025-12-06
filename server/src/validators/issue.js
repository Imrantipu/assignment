import { z } from "zod";

const locationSchema = z
  .object({
    address: z.string().optional(),
    lat: z.number().optional(),
    lng: z.number().optional(),
  })
  .optional();

const baseIssue = {
  title: z.string().min(3),
  description: z.string().min(10),
  category: z.string().min(2),
  priority: z.enum(["normal", "high"]).optional(),
  location: locationSchema,
  photos: z.array(z.string()).optional(),
};

export const createIssueSchema = z.object({
  ...baseIssue,
});

export const updateIssueSchema = z
  .object({
    title: z.string().min(3).optional(),
    description: z.string().min(10).optional(),
    category: z.string().min(2).optional(),
    priority: z.enum(["normal", "high"]).optional(),
    location: locationSchema,
    photos: z.array(z.string()).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

export const statusUpdateSchema = z.object({
  status: z.enum(["pending", "in-progress", "resolved", "closed"]),
  message: z.string().min(3),
});

export const assignSchema = z.object({
  staffId: z.string().min(1),
});
