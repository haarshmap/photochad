import { Hono } from "hono";
import { deleteCookie } from "hono/cookie";
import { jwt } from "hono/jwt";

const logout = new Hono();

logout.post("/api/auth/logout", async (c) => {
  deleteCookie(c, "auth_token", {
    path: "/",
  });
  return c.json({
    success: true,
    message: "Login successful",
  });
});

logout.use("/api/auth/*", (c, next) => {
  const jwtMiddleware = jwt({
    secret: env.JWT_SECRET,
    alg: "HS256",
    cookie: "auth_token",
  });
  return jwtMiddleware(c, next);
});

logout.get("/api/auth/profile", async (c) => {
  const payload = c.get("jwtPayload");

  return c.json({
    user: payload,
  });
});

export default logout;
