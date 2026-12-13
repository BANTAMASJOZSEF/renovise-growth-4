import { createFileRoute, Outlet } from "@tanstack/react-router";

/**
 * Layout for /szolgaltatasok and /szolgaltatasok/<slug>.
 * The listing lives in szolgaltatasok.index.tsx, the detail pages in
 * szolgaltatasok.$slug.tsx.
 */
export const Route = createFileRoute("/szolgaltatasok")({
  component: ServicesLayout,
});

function ServicesLayout() {
  return <Outlet />;
}
