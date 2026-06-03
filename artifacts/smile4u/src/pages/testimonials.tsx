import { motion } from "framer-motion";
import { TestimonialCard } from "@/components/TestimonialCard";

const allTestimonials = [
  {
    name: "Priya S.",
    location: "Nayagaon, Bihar",
    treatment: "Dental Implants",
    quote: "Dr. Aditya Bhushan transformed my smile completely. The implants look and feel like natural teeth! I highly recommend Bhushan Dental Clinic for excellent dental care.",
  },
  {
    name: "Rahul K.",
    location: "Nayagaon, Bihar",
    treatment: "Pediatric Care",
    quote: "My daughter used to fear dentists. Dr. Bhushan made her love coming here. The environment is so calm and welcoming — she now looks forward to her checkups!",
  },
  {
    name: "Fatima A.",
    location: "Bihar",
    treatment: "Root Canal",
    quote: "Best root canal experience — completely painless! The clinic is clean, the doctor is very gentle and thorough. I was in and out without any discomfort at all.",
  },
  {
    name: "Anjali R.",
    location: "Saran, Bihar",
    treatment: "Teeth Whitening",
    quote: "The whitening results were incredible! I got compliments from my whole family. The process was smooth and Dr. Bhushan explained everything step by step.",
  },
  {
    name: "Vikram D.",
    location: "Bihar",
    treatment: "Tooth Extraction",
    quote: "I was terrified of the extraction, but the team here made it so simple. Barely any pain, and recovery was surprisingly fast. Dr. Bhushan is truly skilled.",
  },
  {
    name: "Meera T.",
    location: "Nayagaon, Bihar",
    treatment: "Braces & Aligners",
    quote: "My orthodontic treatment was handled so professionally. Dr. Bhushan explained every step and my teeth are now perfectly aligned. Worth every rupee!",
  },
  {
    name: "Anand R.",
    location: "Bihar",
    treatment: "Regular Checkup",
    quote: "I've been coming here with my family for years. Trustworthy, honest, and Dr. Bhushan never recommends unnecessary treatments. A doctor you can truly trust.",
  },
  {
    name: "Sanya P.",
    location: "Saran, Bihar",
    treatment: "Complete Dentures",
    quote: "My mother got her dentures done here and the fit is perfect. She can eat everything now and her confidence is back. Grateful to Dr. Aditya Bhushan for his patience.",
  },
];

export default function Testimonials() {
  return (
    <div className="min-h-screen pt-20 pb-24 bg-muted/20">
      <section className="bg-primary/5 py-20 mb-16">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block py-1 px-4 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 uppercase tracking-wider">
              Patient Stories
            </span>
            <h1 className="text-5xl font-serif font-bold mb-6">What Our Patients Say</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Real experiences from families across Bihar who trust Bhushan Dental Clinic with their smiles.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allTestimonials.map((test, index) => (
            <TestimonialCard key={index} index={index} {...test} />
          ))}
        </div>
      </div>
    </div>
  );
}
