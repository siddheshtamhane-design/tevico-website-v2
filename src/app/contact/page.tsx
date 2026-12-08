import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { Faq } from "@/components/sections/Faq";
import { HiwCta } from "@/components/how-it-works/HiwCta";

export const metadata: Metadata = {
  title: "Contact us — Tevico by Comprinno",
  description: "Talk to a Tevico expert. Share your query and we will get back to you shortly.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      {/* the form, on a pale teal band */}
      <section className="border-y border-primary-20 bg-[linear-gradient(180deg,#F5FBFA,#EEF8F6)] py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Contact"
            title={
              <>
                Still confused? We are here to <strong>help!</strong>
              </>
            }
            subtitle="Fill out the form below. We will get back to you shortly."
          />
          <div className="mx-auto mt-10 max-w-2xl">
            <ContactForm />

            <div className="my-8 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.14em] text-foreground/55">
              <span aria-hidden className="h-px flex-1 bg-primary-50/60" />
              or
              <span aria-hidden className="h-px flex-1 bg-primary-50/60" />
            </div>

            <p className="flex items-center justify-center gap-3 text-base font-semibold">
              <span className="flex size-10 items-center justify-center rounded-full bg-background ring-1 ring-primary-50">
                <Mail className="size-4 text-secondary" aria-hidden />
              </span>
              Write to us at{" "}
              <a href="mailto:connect@tevi.co" className="text-secondary underline underline-offset-4 hover:text-primary">
                connect@tevi.co
              </a>
            </p>
          </div>
        </Container>
      </section>

      <Faq
        eyebrow="FAQ"
        title={
          <>
            Have any <strong>doubts?</strong>
          </>
        }
        subtitle="We have all the answers."
      />
      <HiwCta talkHref="mailto:connect@tevi.co" />
    </>
  );
}
