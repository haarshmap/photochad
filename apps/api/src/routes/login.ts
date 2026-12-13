import { Hono } from "hono";
import { registerValidator } from "./validator.ts";
import bcrypt from "bcryptjs";
import { db } from "./db";
import { eq } from "drizzle-orm";
import { Users } from "./db/schema";
import { env } from "cloudflare:workers";
import { jwt, sign } from "hono/jwt";
import { deleteCookie, setCookie } from "hono/cookie";

const login = new Hono();

login.post("/api/login", registerValidator, async (c) => {
  const { username, email, password } = c.req.valid("json");
  const signSecret = env.JWT_SECRET;
  const userPass = await db
    .select({ password: Users.password })
    .from(Users)
    .where(eq(Users.email, email));

  const isValid = await bcrypt.compare(password, userPass[0].password);

  if (!isValid) {
    return c.json(
      {
        success: false,
        message: "Invalid password",
      },
      401,
    );
  }

  const token = await sign(
    {
      email,
      exp: Math.floor(Date.now() / 1000) + 60 * 60,
    },
    signSecret,
  );
  setCookie(c, "auth_token", token, {
    httpOnly: true,
    secure: true,
    sameSite: "Lax",
    path: "/",
  });
  return c.json({
    success: true,
    message: "Login successful",
  });
});

export default login;
