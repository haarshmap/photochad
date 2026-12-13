import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
const rootLayout = () => (
  <>
    <div>
      <Link to="/">Photochad</Link>
      <br />
      <Link to="/register">register</Link>
      <br />
      <Link to="/login">login</Link>
      <br />
      <Link to="/logout">logout</Link>
    </div>
    <hr />
    <Outlet />
  </>
);

export const Route = createRootRoute({ component: rootLayout });
