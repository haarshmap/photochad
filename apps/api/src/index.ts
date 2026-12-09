import { Hono } from "hono";
import { registerValidator } from "./validator.ts";
import { db } from "./db";
import { Users } from "./db/schema";
import { MyApp } from "~/Code/photochad/apps/web/src/app.tsx";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { jwt, sign } from "hono/jwt";
import { deleteCookie, setCookie } from "hono/cookie";
import dotenv from "dotenv";
dotenv.config();

const app = new Hono();
app.post("/api/register", registerValidator, async (c) => {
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

app.post("/api/login", registerValidator, async (c) => {
  const { username, email, password } = c.req.valid("json");
  const signSecret = "key";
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

app.post("/api/auth/logout", async (c) => {
  deleteCookie(c, "auth_token", {
    path: "/",
  });
  return c.json({
    success: true,
    message: "Login successful",
  });
});

app.use("/api/auth/*", (c, next) => {
  const jwtMiddleware = jwt({
    secret: process.env.JWT_SECRET,
    alg: "HS256",
    cookie: "auth_token",
  });
  return jwtMiddleware(c, next);
});

app.get("/api/auth/profile", async (c) => {
  const payload = c.get("jwtPayload");

  return c.json({
    user: payload,
  });
});

export default app;
