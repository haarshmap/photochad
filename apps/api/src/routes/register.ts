import { Hono } from "hono";
import bcrypt from "bcryptjs";
import { registerValidator } from "./validator.ts";
import { db } from "./db";
import { Users } from "./db/schema";

const register = new Hono();

register.post("/api/register", registerValidator, async (c) => {
  const { username, email, password } = c.req.valid("json");

  const salt = bcrypt.genSaltSync(10);
  const hash = bcrypt.hashSync(password, salt);

  await db
    .insert(Users)
    .values({
      username: username,
      email: email,
      password: hash,
    })
    .onConflictDoNothing({ target: Users.email });

  return c.json(
    {
      success: true,
      message: "Registration successful",
    },
    201,
  );
});

export default register;
