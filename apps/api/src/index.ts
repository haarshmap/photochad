import { Hono } from "hono";
import { registerValidator } from "./validator.ts";
import { db } from "./db";
import { Users } from "./db/schema";
import { MyApp } from "~/Code/photochad/apps/web/src/app.tsx";

const app = new Hono();
app.post("/api/register", registerValidator, async (c) => {
  const { username, email, password } = c.req.valid("json");

  await db.insert(Users).values({
    username: username,
    email: email,
    password: password,
  });

  return c.json(
    {
      success: true,
      message: "Registration successful",
    },
    201,
  );
});

export default app;
