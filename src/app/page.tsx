"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Shield, Sparkles, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumSizeLargeTitles"
        background="fluid"
        cardStyle="soft-shadow"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="32 Pearls Dental"
      button={{
        text: "Book Now",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars",
      }}
      title="Transform Your Smile at 32 Pearls Dental"
      description="Expert dental care, professional treatments, and a welcoming environment. Dr. Dhaval Sood is dedicated to your oral health."
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CM5XB0MaNQEsQZLyRoTaYZIxun/uploaded-1776182984133-35g01mm1.jpg?_wi=1"
      imageAlt="32 Pearls Dental Clinic Branding"
      buttons={[
        {
          text: "Book Now",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="Your Trusted Dental Experts"
      description="Located in Lachumiere, Shillong, we provide comprehensive dental services with a focus on patient comfort and long-term oral health."
      metrics={[
        {
          value: "10+ Years",
          title: "Experience",
        },
        {
          value: "5.0",
          title: "Rating",
        },
        {
          value: "Daily",
          title: "Available",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CM5XB0MaNQEsQZLyRoTaYZIxun/uploaded-1776182984133-d62nl4c9.jpg?_wi=1"
      imageAlt="Clinic Location and Environment"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Tooth Replacement",
          description: "High-quality implants and bridges for natural-looking results.",
          icon: Sparkles,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/dentist-hands-working-young-woman-patient-with-dental-tools_613910-21176.jpg",
              imageAlt: "Tooth Replacement Procedure",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/dentist-curing-female-patient-s-teeth_23-2147862071.jpg",
              imageAlt: "Professional Tooth Restoration",
            },
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CM5XB0MaNQEsQZLyRoTaYZIxun/uploaded-1776182984133-35g01mm1.jpg?_wi=2",
          imageAlt: "dental clinic tooth replacement service",
        },
        {
          title: "Comprehensive Oral Care",
          description: "Regular checkups and professional cleanings for lifelong health.",
          icon: Shield,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/skilled-dentist-uniform-mask-curing-teeth-patient_651396-1401.jpg",
              imageAlt: "Oral Care Routine",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/dentist-examining-female-patient-teeth-with-mouth-mirror_107420-65288.jpg",
              imageAlt: "Comprehensive Dental Exam",
            },
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CM5XB0MaNQEsQZLyRoTaYZIxun/uploaded-1776182984133-d62nl4c9.jpg?_wi=2",
          imageAlt: "dental clinic tooth replacement service",
        },
        {
          title: "Smile Correction",
          description: "Advanced cosmetic dentistry solutions to brighten your smile.",
          icon: Star,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/dental-procedure-installing-braces-close-up-dentistry-braces-teeth_169016-67309.jpg",
              imageAlt: "Smile Correction",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-happy-superstitious-woman-crossing-her-fingers_273609-13841.jpg",
              imageAlt: "Cosmetic Dental Surgery",
            },
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CM5XB0MaNQEsQZLyRoTaYZIxun/uploaded-1776182984132-bjh4denm.jpg?_wi=1",
          imageAlt: "dental clinic tooth replacement service",
        },
      ]}
      title="Our Specialized Services"
      description="We offer a wide range of dental treatments tailored to your individual needs."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          title: "Excellent Service",
          quote: "The care I received was professional and pain-free. Highly recommended!",
          name: "Sarah J.",
          role: "Patient",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-image-dentist-examining-female-s-teeth-dentistry_613910-11817.jpg",
        },
        {
          id: "2",
          title: "Great Results",
          quote: "My smile has never looked better. Thank you to the whole team!",
          name: "Mark D.",
          role: "Patient",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-dentist-smiling-with-arms-crossed-dental-clinic_158595-7723.jpg",
        },
        {
          id: "3",
          title: "Highly Professional",
          quote: "Dr. Sood is very thorough and explains everything clearly.",
          name: "Elena R.",
          role: "Patient",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-african-american-healthcare-expert-looking-camera_637285-11471.jpg",
        },
        {
          id: "4",
          title: "Friendly Clinic",
          quote: "Always a welcoming atmosphere, even for someone who fears the dentist!",
          name: "David K.",
          role: "Patient",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-happy-client-dental-clinic_23-2149206242.jpg",
        },
        {
          id: "5",
          title: "Top Quality",
          quote: "Professional services with modern techniques. Simply the best.",
          name: "Anita M.",
          role: "Patient",
          imageSrc: "http://img.b2bpic.net/free-photo/enthusiastic-sassy-goodlooking-redhead-caucasian-girl-lean-head-palms-look-amused-intrigued-listen-interesting-story-pleased-smiling-laughing-silly-jokes-standing-blue-background-excited-happy_1258-309684.jpg",
        },
      ]}
      title="Patient Stories"
      description="Hear what our patients say about their experience with Dr. Dhaval Sood."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "How can I book an appointment?",
          content: "Please call Dr. Dhaval Sood at +91 97740 88716 or 0364-7960116.",
        },
        {
          id: "2",
          title: "What are your opening hours?",
          content: "We are open Tuesday through Monday, 10:00 AM - 6:00 PM (Sundays until 1:00 PM).",
        },
        {
          id: "3",
          title: "Where is the clinic located?",
          content: "We are located near Meghalaya Guardian, Lachumiere, Shillong, Meghalaya.",
        },
      ]}
      title="Common Questions"
      description="Information regarding our appointments and services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Contact Us"
      title="Ready for your best smile?"
      description="Call us to schedule your appointment today or fill the form for inquiries."
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CM5XB0MaNQEsQZLyRoTaYZIxun/uploaded-1776182984132-bjh4denm.jpg?_wi=2"
      imageAlt="Dental Consultation Room"
      inputPlaceholder="Enter your email for updates"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Services",
              href: "#features",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Call Us",
              href: "tel:+919774088716",
            },
            {
              label: "Location",
              href: "#",
            },
          ],
        },
      ]}
      logoText="32 Pearls"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
