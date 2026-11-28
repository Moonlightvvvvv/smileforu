import { HeroSection } from "@/components/HeroSection";
import { StatsCounter } from "@/components/StatsCounter";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Stethoscope,
  Sparkles,
  Shield,
  Baby,
  Smile,
  Activity,
  Syringe,
  CheckCircle2,
  Smile as SmileIcon,
  Zap,
  Crown,
  HeartPulse,
  Star,
} from "lucide-react";

import { FAQS } from "@/lib/seo";
import doctor1 from "@/assets/doctor1.webp";

import gallery1 from "@/assets/gallery1.webp";
import gallery2 from "@/assets/gallery2.webp";
import gallery3 from "@/assets/gallery3.webp";
import gallery4 from "@/assets/gallery4.webp";
import gallery5 from "@/assets/gallery5.webp";
import gallery6 from "@/assets/gallery6.webp";

const stats = [
  { end: 5000, label: "Happy Smiles Created", icon: SmileIcon },
  { end: 2000, label: "Root Canal Treatments", icon: Stethoscope },
  { end: 1500, label: "Pediatric Patients", icon: Baby },
  { end: 800, label: "Teeth Extracted", icon: Activity },
  { end: 300, label: "Dental Implants", icon: Shield },
  { end: 600, label: "Orthodontic Cases", icon: HeartPulse },
  { end: 200, label: "Whitening Sessions", icon: Sparkles },
  { end: 1, label: "Specialist Doctor", icon: Star, suffix: "" },
];

const featuredServices = [
  {
    icon: Stethoscope,
    title: "Root Canal Treatment",
    description:
      "Pain-free, precision root canal therapy using rotary endodontics for lasting relief.",
    image: gallery4,
  },
  {
    icon: Sparkles,
    title: "Teeth Whitening",
    description:
      "Professional-grade whitening for a brighter, more confident smile in just one session.",
    image: gallery2,
  },
  {
    icon: Shield,
    title: "Dental Implants",
    description:
      "Permanent, natural-looking implants anchored securely for the perfect bite.",
    image: gallery5,
  },
  {
    icon: Baby,
    title: "Pediatric Dental Care",
    description:
      "Gentle, child-friendly dentistry designed to make your little ones love the dentist.",
    image: gallery1,
  },
  {
    icon: Syringe,
    title: "Conscious Sedation",
    description:
      "Laughing gas sedation for completely anxiety-free dental experiences for all ages.",
    image: gallery6,
  },
  {
    icon: Smile,
    title: "Orthodontic Braces",
    description:
      "Metal, ceramic braces and clear aligners for a perfectly aligned smile.",
    image: gallery3,
  },
];

const testimonials = [
  {
    name: "Priya S.",
    location: "Bihar",
    treatment: "Dental Implants",
    quote:
      "Dr. Aditya Bhushan transformed my smile completely. The implants look and feel like natural teeth! Highly recommend Bhushan Dental Clinic for excellent care.",
  },
  {
    name: "Rahul K.",
    location: "Nayagaon",
    treatment: "Pediatric Care",
    quote:
      "My daughter used to fear dentists. Dr. Bhushan made her love coming here. The environment is so calming and professional.",
  },
  {
    name: "Fatima A.",
    location: "Bihar",
    treatment: "Root Canal",
    quote:
      "Best root canal experience — completely painless! The clinic is clean and Dr. Bhushan is very gentle and thorough.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />

      {/* Stats Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block py-1 px-4 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4 uppercase tracking-wider">
              Our Track Record
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">
              Numbers That Speak
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 overflow-hidden">
            {stats.map((stat, i) => (
              <StatsCounter
                key={i}
                end={stat.end}
                label={stat.label}
                icon={stat.icon}
                suffix={stat.suffix !== undefined ? stat.suffix : "+"}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Quality Services Description */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block py-1 px-4 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4 uppercase tracking-wider">
              Quality Services
            </span>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Bhushan Dental Clinic offers regular oral checkups, teeth
              cleaning, fillings and restorations, root canal treatment, fixed
              and removable teeth, complete dentures, dental implants, pediatric
              dental care, orthodontic treatment, cosmetic dentistry, and
              superspecialized consultations — all delivered with a commitment
              to patient comfort and long-term oral health.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-24 bg-gradient-to-br from-primary/5 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-4 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-6 uppercase tracking-wider">
                Our Clinic
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                Trusted Dental Care in Bihar
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Bhushan Dental Clinic is dedicated to delivering professional,
                compassionate dental care to families in Nayagaon, Bihar. Led by
                Dr. Aditya Bhushan, we combine modern treatment methods with a
                genuine focus on patient comfort and lasting oral health.
              </p>
              <div className="space-y-3 mb-10">
                {[
                  "Modern dental equipment",
                  "All treatments under one roof",
                  "Led by Dr. Aditya Bhushan",
                  "Patient-first, pain-free approach",
                ].map((point, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-foreground/80">{point}</span>
                  </div>
                ))}
              </div>
              <Link href="/about">
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full px-8 border-accent text-accent hover:bg-accent hover:text-white"
                >
                  Discover Our Story
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="grid grid-cols-2 gap-4"
            >
              {[gallery1, gallery2, gallery3, gallery4].map((img, i) => (
                <div key={i} className="overflow-hidden rounded-2xl shadow-lg">
                  <img loading="lazy" decoding="async"
                    src={img}
                    alt="Inside Bhushan Dental Clinic, Nayagaon, Bihar"
                    className="w-full h-40 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="inline-block py-1 px-4 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4 uppercase tracking-wider">
                Our Treatments
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
                Comprehensive Treatments
              </h2>
              <p className="text-lg text-muted-foreground">
                From routine checkups to dental implants and orthodontics — all
                treatments under one roof.
              </p>
            </div>
            <Link href="/treatments">
              <Button className="rounded-full gap-2 bg-accent hover:bg-accent/90 text-white shrink-0">
                View All 14 Treatments <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service, index) => (
              <ServiceCard key={index} index={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Meet Dr. Aditya Bhushan */}
      <section className="py-24 bg-muted/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block py-1 px-4 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4 uppercase tracking-wider">
              Your Doctor
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Meet Dr. Aditya Bhushan
            </h2>
            <p className="text-lg text-muted-foreground">
              Founder and Lead Dentist at Bhushan Dental Clinic, dedicated to
              compassionate, modern dental care for every patient.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl border border-border/60 shadow-xl overflow-hidden"
            >
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative overflow-hidden min-h-[300px]">
                  <img loading="lazy" decoding="async"
                    src={doctor1}
                    alt="Dr. Aditya Bhushan"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 bg-accent/10 text-accent rounded-full px-3 py-1 text-xs font-semibold mb-4 w-fit">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    Lead Dental Surgeon
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-foreground mb-1">
                    Dr. Aditya Bhushan
                  </h3>
                  <p className="text-muted-foreground text-sm font-medium mb-2">
                    Chief Dental Surgeon & Founder
                  </p>
                  <p className="text-muted-foreground text-sm mb-6">
                    Bhushan Dental Clinic, Nayagaon, Bihar
                  </p>
                  <div className="h-px w-12 bg-accent/30 mb-6" />
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    Dr. Aditya Bhushan provides comprehensive dental care with a
                    focus on patient comfort, modern treatment methods, and
                    long-term oral health. His patient-first approach has made
                    Bhushan Dental Clinic a trusted name in Bihar.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Root Canal",
                      "Implants",
                      "Braces",
                      "Whitening",
                      "Paediatric",
                      "Cosmetics",
                    ].map((s) => (
                      <span
                        key={s}
                        className="text-xs bg-primary/8 text-primary border border-primary/20 rounded-full px-3 py-1 font-medium"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-foreground/95 to-primary/90" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block py-1 px-4 rounded-full bg-white/10 text-white/80 text-sm font-semibold mb-4 uppercase tracking-wider">
              Patient Stories
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-white">
              Stories of Transformation
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Hear from patients whose smiles and lives have been changed at
              Bhushan Dental Clinic.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, index) => (
              <TestimonialCard key={index} index={index} {...test} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ — visible content that matches the FAQPage structured data */}
      <section className="py-24 bg-muted/20" id="faq">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-14">
            <span className="inline-block py-1 px-4 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4 uppercase tracking-wider">
              Common Questions
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Questions Patients Ask Us
            </h2>
            <p className="text-lg text-muted-foreground">
              Straight answers about timings, treatment cost and pain — from Dr.
              Aditya Bhushan's desk in Nayagaon, Bihar.
            </p>
          </div>
          <div className="space-y-4">
            {FAQS.map((item, i) => (
              <details
                key={i}
                className="group rounded-2xl border border-border bg-white p-6 shadow-sm open:shadow-md transition-shadow"
                open={i === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-semibold text-foreground marker:hidden">
                  {item.q}
                  <span className="shrink-0 text-accent transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
          <p className="mt-10 text-center text-muted-foreground">
            Still unsure? Call{" "}
            <a className="font-semibold text-accent" href="tel:+919892616242">
              +91 98926 16242
            </a>{" "}
            or{" "}
            <Link href="/contact" className="font-semibold text-accent underline">
              book an appointment
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block py-1 px-4 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-6 uppercase tracking-wider">
              Ready to Start?
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Your Perfect Smile Awaits
            </h2>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
              Book a consultation with Dr. Aditya Bhushan today. Our team at
              Bhushan Dental Clinic is ready to give you the dental care you
              deserve.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="rounded-full px-10 py-6 text-base bg-accent hover:bg-accent/90 text-white font-semibold shadow-xl"
                >
                  Book Appointment
                </Button>
              </Link>
              <a
                href="https://wa.me/919892616242?text=Hello%20Bhushan%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-10 py-6 text-base border-accent text-accent hover:bg-accent hover:text-white font-semibold"
                >
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
