import { createFileRoute } from "@tanstack/react-router";
import DevzoLanding from "@/components/DevzoLanding";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DEVZO — Premium Websites, Portfolios & Resumes" },
      { name: "description", content: "DEVZO builds stunning websites, portfolios, landing pages and ATS-friendly resumes for students, freelancers and businesses." },
      { property: "og:title", content: "DEVZO — Build Your Professional Online Presence" },
      { property: "og:description", content: "Premium digital agency crafting websites, portfolios, resumes and landing pages that convert." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: DevzoLanding,
});
