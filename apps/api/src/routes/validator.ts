import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

export const registerSchema = z.object({
  username: z.string(),
  email: z.string().email(),
  password: z.string().min(10, { message: "Password must be 10 characters" }),
});

export const registerValidator = zValidator(
  "json",
  registerSchema,
  (result, c) => {
    if (!result.success) {
      return c.json(
        {
          errors: result.error.issues.map((issue) => issue.message),
        },
        400,
      );
    }
  },
);
