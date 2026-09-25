import { createFileRoute } from "@tanstack/react-router";
import { AtlasApp } from "@/components/atlas-app";

export const Route = createFileRoute("/research/john-cullen")({
  component: CullenPage,
});

function CullenPage() {
  return <AtlasApp initialRoom="cullen" />;
}
