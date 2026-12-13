import { Hono } from "hono";
import register from "./routes/register.ts";
import login from "./routes/login.ts";
import logout from "./routes/logout.ts";
import { registerValidator } from "./routes/validator.ts";
import { db } from "./db";
import { Users } from "./db/schema";
import { MyApp } from "~/Code/photochad/apps/web/src/app.tsx";
import { eq } from "drizzle-orm";
import { jwt, sign } from "hono/jwt";
import { deleteCookie, setCookie } from "hono/cookie";
import { env } from "cloudflare:workers";

const app = new Hono();
app.route("/", register);
app.route("/", login);
app.route("/", logout);
export default app;
