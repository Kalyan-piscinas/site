import { createFileRoute } from "@tanstack/react-router";
import { App } from "@/App";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kalyan Piscinas - Limpeza profissional em Bauru-SP" },
      {
        name: "description",
        content:
          "Limpeza e manutencao profissional de piscinas em Bauru-SP. Agua cristalina, segura e sem preocupacao. Orcamentos: (14) 99835-4936.",
      },
      { property: "og:title", content: "Kalyan Piscinas - Bauru-SP" },
      {
        property: "og:description",
        content: "Limpeza e manutencao profissional de piscinas. Bauru-SP e regiao.",
      },
    ],
  }),
  component: App,
});
