import { z } from "zod";

export const commentSchema = z.object({
  indiviualName: z.string(),
  dateTime: z.string(),
  comments: z.string(),
});

export const blogPostSchema = z.object({
  img: z.string().optional(),
  date: z.string(),
  title: z.string(),
  description: z.string(),
  comments: z.array(commentSchema),
});