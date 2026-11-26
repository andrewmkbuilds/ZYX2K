import { createFileRoute } from "@tanstack/react-router";
import Grain from "@/components/landing/Grain";
import HeroMark from "@/components/landing/HeroMark";
import LandingFooter from "@/components/landing/LandingFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ZYX2K | Coming Soon" },
      {
        name: "description",
        content:
          "ZYX2K is an independent clothing label based in Dubai. Something new is coming.",
      },
      { property: "og:title", content: "ZYX2K | Coming Soon" },
      {
        property: "og:description",
        content: "ZYX2K is an independent clothing label based in Dubai. Something new is coming.",
      },
      { property: "og:type", content: "website" },
      { name: "theme-color", content: "#000000" },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <main className="relative flex min-h-[100svh] flex-col overflow-hidden bg-black text-white">
      <Grain />
      <HeroMark />
      <LandingFooter />
    </main>
  );
}