import { z } from "zod";

export const createTripSchema = z
  .object({
    title: z
      .string({ error: "Title is required" })
      .trim()
      .min(1, "Title is required")
      .max(100, "Title must be 100 characters or fewer"),
    budget: z
      .number({ error: "Budget is required" })
      .int("Budget must be a whole number")
      .positive("Budget must be greater than zero"),
    startDate: z.iso.date("Start date must be a valid date"),
    endDate: z.iso.date("End date must be a valid date"),
    userId: z
      .string({ error: "User ID is required" })
      .trim()
      .uuid("User ID must be a valid UUID"),
  })

  // .refine() allows you to create custom validation rules that aren't covered by the built-in validators.
  .refine(({ startDate, endDate }) => endDate >= startDate, {
    message: "End date must be on or after the start date",
    path: ["endDate"], // tells Zod to associate the validation error with the endDate field.
  });

export type CreateTripInput = z.infer<typeof createTripSchema>;

/*
For example:
const userSchema = z.object({
  name: z.string(),
  age: z.number(),
});

type User = z.infer<typeof userSchema>;

TypeScript understands this as:
type User = {
  name: string;
  age: number;
};
*/