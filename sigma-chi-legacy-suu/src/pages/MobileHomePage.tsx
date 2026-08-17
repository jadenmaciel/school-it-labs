// src/pages/MobileHomePage.tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Instagram, Menu as MenuIcon, Twitter } from "lucide-react";
import React from "react";

// --- Data consolidated from all pages ---

const rushEvents = [
  { date: "SEP 8", location: "MAIN QUAD", event: "MEET THE SIGS" },
  { date: "SEP 9", location: "TBA", event: "CASINO NIGHT" },
  { date: "SEP 10", location: "HOUSE", event: "LEADERSHIP NIGHT" },
  { date: "SEP 11", location: "TBA", event: "LITERATURE BONFIRE" },
  { date: "SEP 12", location: "WILL BE TEXTED", event: "INVITE DINNER" },
];

const greatAims = [
  {
    title: "FRIENDSHIP",
    description:
      "We believe that genuine friendship forms the foundation of our brotherhood, creating bonds that last a lifetime and support each member through every challenge and triumph.",
  },
  {
    title: "JUSTICE",
    description:
      "We stand for fairness, integrity, and doing what is right, both within our chapter and in our service to the community and world around us.",
  },
  {
    title: "LEARNING",
    description:
      "We are committed to academic excellence and personal growth, pushing each other to reach our full potential in all aspects of life.",
  },
];

const formFields = [
  { id: "fullName", label: "FULL NAME", type: "input", placeholder: "John Doe" },
  { id: "email", label: "EMAIL ADDRESS", type: "input", placeholder: "john.doe@example.com" },
  { id: "phone", label: "PHONE NUMBER", type: "input", placeholder: "(123) 456-7890" },
  { id: "about", label: "ABOUT YOU", type: "textarea", placeholder: "Tell us a bit about yourself..." },
];

export default function MobileHomePage(): JSX.Element {
  // Force mobile viewport on component mount
  React.useEffect(() => {
    // Set viewport meta tag
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.setAttribute('content', 
        'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
      );
    }
    // Add mobile class to body
    document.body.classList.add('mobile-body');
    return () => document.body.classList.remove('mobile-body');
  }, []);

  return (
    <div className="mobile-layout">
      {/* SECTION 1: Header and Rush Week */}
      <section className="relative min-h-screen flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-50 flex items-center justify-between w-full h-16 px-2 bg-black">
          <Button variant="ghost" size="icon">
            <MenuIcon className="w-6 h-6 text-white" />
          </Button>
          <h1 className="font-black text-white text-4xl tracking-wide">
            SIGMA CHI
          </h1>
          <div className="w-12 h-12" /> {/* Spacer */}
        </header>

        {/* Logo and Headings */}
        <div className="flex-grow flex flex-col justify-center items-center text-center py-16">
          <div className="text-6xl font-black tracking-wider">
            RUSH<br/>SIGMA CHI
          </div>
          <div className="mt-12">
            <h2 className="font-black text-5xl">2025 FALL</h2>
            <h2 className="font-black text-5xl mt-2">RUSH WEEK</h2>
          </div>
        </div>
      </section>

      {/* Event Schedule */}
      <section className="px-4 py-12">
        <div className="space-y-8">
          {rushEvents.map((item, index) => (
            <div key={index} className="flex justify-between items-center font-medium text-center text-sm">
              <div className="w-1/4">{item.date}</div>
              <div className="w-1/3">{item.location}</div>
              <div className="w-1/3">{item.event}</div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button size="lg" className="w-full h-12 bg-black text-white rounded-full font-bold text-base hover:bg-gray-800">
            JOIN THE BROTHERHOOD
          </Button>
        </div>
      </section>

      {/* SECTION 2: Three Great Aims */}
      <section className="py-12">
        <img
          className="w-full h-auto object-cover px-4"
          alt="Fraternity members at campus activities"
          src="/placeholder.svg"
        />
        <div className="px-4 mt-8">
          <h2 className="font-black text-5xl text-center">THREE GREAT AIMS</h2>
          <div className="mt-10 space-y-12">
            {greatAims.map((aim, index) => (
              <Card key={index} className="border-none shadow-none bg-transparent">
                <CardContent className="p-0">
                  <h3 className="font-black text-4xl">{aim.title}</h3>
                  <p className="font-medium text-base text-right mt-4 leading-relaxed">
                    {aim.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Brotherhood */}
      <section className="py-12">
        <h2 className="font-black text-5xl text-center mb-8">THE BROTHERHOOD</h2>
        
        {/* Philanthropy */}
        <div className="relative my-8">
          <div className="absolute top-1/2 -translate-y-1/2 -left-20 -rotate-90">
            <h3 className="font-bold text-3xl whitespace-nowrap">PHILANTHROPY</h3>
          </div>
          <img className="pl-12 w-full h-auto" src="/placeholder.svg" alt="Philanthropy event" />
          <p className="text-right pr-8 mt-2 font-medium">Making a difference in our community</p>
        </div>

        {/* Chapter Events */}
        <div className="relative my-12">
          <div className="absolute top-1/2 -translate-y-1/2 -right-28 rotate-90">
            <h3 className="font-bold text-3xl whitespace-nowrap">CHAPTER EVENTS</h3>
          </div>
          <img className="pr-12 w-full h-auto" src="/placeholder.svg" alt="Chapter event" />
          <p className="text-left pl-8 mt-2 font-medium">Strengthening our brotherhood bond</p>
        </div>
        
        {/* Social Life */}
        <div className="relative my-12">
          <div className="absolute top-1/2 -translate-y-1/2 -left-16 -rotate-90">
            <h3 className="font-bold text-3xl whitespace-nowrap">SOCIAL LIFE</h3>
          </div>
          <img className="pl-12 w-full h-auto" src="/placeholder.svg" alt="Social life event" />
          <p className="text-right pr-8 mt-2 font-medium">Building memories that last forever</p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="px-4 py-12">
        <Card className="bg-gray-900 text-white p-6 rounded-lg w-full">
          <CardContent className="p-0">
            <form className="space-y-6">
              {formFields.map((field) => (
                <div key={field.id} className="grid w-full items-center gap-1.5">
                  <Label htmlFor={field.id} className="text-sm font-semibold tracking-wider uppercase">
                    {field.label}
                  </Label>
                  {field.type === 'input' ? (
                    <Input type="text" id={field.id} placeholder={field.placeholder} className="bg-white text-black" />
                  ) : (
                    <Textarea id={field.id} placeholder={field.placeholder} className="bg-white text-black min-h-[100px]" />
                  )}
                </div>
              ))}
              <Button type="submit" className="w-full h-12 bg-white text-black font-bold hover:bg-gray-200">
                Submit
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white flex flex-col items-center justify-between p-4 gap-4 text-center">
        <p className="text-xs font-medium">© Sigma Chi at SUU</p>
        <div className="flex items-center gap-4">
          <a href="#" aria-label="Twitter"><Twitter className="w-6 h-6"/></a>
          <a href="#" aria-label="Instagram"><Instagram className="w-6 h-6"/></a>
        </div>
        <p className="text-xs font-medium">By: Jaden Maciel-Shapiro</p>
      </footer>
    </div>
  );
}