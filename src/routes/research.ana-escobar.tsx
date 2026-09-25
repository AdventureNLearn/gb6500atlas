import { createFileRoute } from "@tanstack/react-router";
import { AtlasApp } from "@/components/atlas-app";

export const Route = createFileRoute("/research/ana-escobar")({
  component: AnaPage,
});

function AnaPage() {
  return <AtlasApp initialRoom="escobar" />;
}
