import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
const rootLayout = () => (
  <>
    <div>
      <Link to="/">home</Link>
      <br></br>
      <Link to="/register">register</Link>
    </div>
    <hr />
    <Outlet />
  </>
);

export const Route = createRootRoute({ component: rootLayout });
