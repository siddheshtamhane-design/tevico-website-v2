"use client";

import { ArrowRight, Clock, Lightbulb, MessageSquare, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HiwHero } from "@/components/how-it-works/HiwHero";

// What the diamond shows in turn on the Contact page
const STAGES = [
  { label: "Message us", caption: "Tell us what you need.", Icon: MessageSquare },
  { label: "Meet an expert", caption: "Someone who knows your cloud.", Icon: UserCheck },
  { label: "Get a plan", caption: "A clear fix for your problem.", Icon: Lightbulb },
  { label: "Quick reply", caption: "We get back to you shortly.", Icon: Clock },
];

export function ContactHero() {
  return (
    <HiwHero
      crumb="Contact us"
      title={
        <>
          Cannot wait? Talk to an <strong className="font-bold text-secondary">expert</strong> now!
        </>
      }
      subtitle="Our experts are just a step away. Share your query and we will get back with an effective solution in no time."
      actions={
        <Button href="#contact-form" className="px-6">
          Get in touch <ArrowRight className="size-4" aria-hidden />
        </Button>
      }
      stages={STAGES}
    />
  );
}
