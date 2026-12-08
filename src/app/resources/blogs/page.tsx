import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { BlogsHero } from "@/components/resources/ResourceHeroes";
import { GuidesSignup } from "@/components/resources/Cards";
import { BlogList } from "@/components/resources/BlogList";

export const metadata: Metadata = {
  title: "Blogs — Tevico by Comprinno",
  description: "Practical guides on cloud cost, security and operations.",
};

export default function BlogsPage() {
  return (
    <>
      <BlogsHero />
      <section className="py-16 sm:py-20">
        <Container>
          <BlogList />
        </Container>
      </section>
      <GuidesSignup />
    </>
  );
}
