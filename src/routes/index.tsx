import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: () => <Navigate to="/present/$slideId" params={{ slideId: "1" }} replace />,
});
