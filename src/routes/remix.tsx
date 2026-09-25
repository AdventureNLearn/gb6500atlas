import { createFileRoute } from "@tanstack/react-router";
import { AtlasApp } from "@/components/atlas-app";

export const Route = createFileRoute("/remix")({
  component: RemixPage,
});

function RemixPage() {
  return <AtlasApp initialRoom="remix" />;
}
