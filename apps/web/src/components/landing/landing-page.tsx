"use client";

import { AuthorSection } from "./author-section";
import { BooksSection } from "./books-section";
import { ContactFooter } from "./contact-footer";
import { FeaturedBookSection } from "./featured-book-section";
import { HeroSection } from "./hero-section";
import { PlatformsSection } from "./platforms-section";
import { TestimonialsSection } from "./testimonials-section";
import { VideoSection } from "./video-section";

export default function LandingPage() {
  return (
    <main className="w-full">
      <HeroSection />
      <AuthorSection />
      <FeaturedBookSection />
      <BooksSection />
      <TestimonialsSection />
      <VideoSection />
      <PlatformsSection />
      <ContactFooter />
    </main>
  );
}

