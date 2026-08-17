import React from "react";
import PageContainer from "@/components/layout/PageContainer";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/mobile/Hero";
import RushSchedule, { type RushEvent } from "@/components/sections/mobile/RushSchedule";
import GreatAims, { type AimItem } from "@/components/sections/mobile/GreatAims";
import Philanthropy from "@/components/sections/mobile/Brotherhood/Philanthropy";
import ChapterEvents from "@/components/sections/mobile/Brotherhood/ChapterEvents";
import SocialLife from "@/components/sections/mobile/Brotherhood/SocialLife";
import ContactForm from "@/components/sections/mobile/ContactForm";
import Footer from "@/components/layout/Footer";

const rushEvents: RushEvent[] = [
  { date: "SEP 8 @ 5PM", location: "UPPER QUAD", event: "MEET THE SIGS" },
  { date: "SEP 9 @ 7PM", location: "STARLIGHT ROOM", event: "CASINO NIGHT" },
  { date: "SEP 10 @ 5PM", location: "UPPER QUAD", event: "FLAG FOOTBALL" },
  { date: "SEP 11 @ 6PM", location: "OFF-CAMPUS", event: "LITERATURE NIGHT" },
  { date: "SEP 12 @ 6PM", location: "WILL BE TEXTED", event: "INVITE DINNER" },
];

const greatAims: AimItem[] = [
  { title: "FRIENDSHIP", description: "We believe that genuine friendship forms the foundation of our brotherhood, creating bonds that last a lifetime and support each member through every challenge and triumph." },
  { title: "JUSTICE", description: "We stand for fairness, integrity, and doing what is right, both within our chapter and in our service to the community and world around us." },
  { title: "LEARNING", description: "We are committed to academic excellence and personal growth, pushing each other to reach our full potential in all aspects of life." },
];

// Reason: Form fields are now managed via RHF + Zod inside ContactForm itself

export default function MobileHomePage(): JSX.Element {
  React.useEffect(() => {
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
    }
    document.body.classList.add('mobile-body');
    return () => document.body.classList.remove('mobile-body');
  }, []);

  return (
    <div className="mobile-layout">
      <Header />
      <PageContainer>
        <Hero />
        <RushSchedule events={rushEvents} />
        <GreatAims aims={greatAims} />
        <section className="py-12">
          <h2 className="text-center mb-8">
            <img
              src="/assets/THE_BROTHERHOOD.png"
              alt="The Brotherhood"
              className="w-full max-w-[380px] h-auto mx-auto"
            />
          </h2>
          <Philanthropy />
          <ChapterEvents />
          <SocialLife />
        </section>
        <ContactForm />
      </PageContainer>
      <Footer />
    </div>
  );
}


