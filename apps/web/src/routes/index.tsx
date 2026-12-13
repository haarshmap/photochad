import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="p-2">
      <h3>Photochad</h3>
      <br />
      <a href="/register">register</a>
      <br />
      <a href="/login">login</a>
      <br />
      <a href="/logout">logout</a>
    </div>
  );
}
