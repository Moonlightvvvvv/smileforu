import { motion } from "framer-motion";
import { AppointmentForm } from "@/components/AppointmentForm";
import { PaymentSection } from "@/components/PaymentSection";
import { MapPin, Phone, Mail, Clock, AlertTriangle } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen pb-0">
      <section className="bg-gradient-to-br from-primary/8 to-background py-24">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block py-1 px-4 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-6 uppercase tracking-wider">Get In Touch</span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Book an appointment, ask a question, or visit us in person. We're here for you every day.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16">

          {/* Contact Details */}
          <div className="space-y-10">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <h2 className="text-3xl font-serif font-bold mb-8">Clinic Information</h2>
              <div className="space-y-6">

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center shrink-0"><MapPin className="w-6 h-6 text-accent" /></div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Clinic Address</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      Bhushan Dental Clinic,<br />
                      Naya Gaon,<br />
                      Bihar – 841217, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center shrink-0"><Phone className="w-6 h-6 text-accent" /></div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone</h4>
                    <a href="tel:+919892616242" className="text-muted-foreground hover:text-accent transition-colors" data-testid="contact-phone">
                      +91 98926 16242 (Mobile & WhatsApp)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center shrink-0"><Mail className="w-6 h-6 text-accent" /></div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email</h4>
                    <a href="mailto:info@bhushandental.in" className="text-muted-foreground hover:text-accent transition-colors" data-testid="contact-email">
                      info@bhushandental.in
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Hours */}
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="bg-muted/30 rounded-2xl p-6 border border-border/40">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center"><Clock className="w-5 h-5 text-accent" /></div>
                <h3 className="font-bold text-xl">Visiting Hours</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-border/40">
                  <span className="text-muted-foreground">Monday – Saturday</span>
                  <span className="font-bold text-accent">10:00 AM – 10:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-muted-foreground">Sunday</span>
                  <span className="font-bold text-accent">10:30 AM – 2:00 PM</span>
                </div>
              </div>
            </motion.div>

            {/* Emergency */}
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-accent/5 p-6 rounded-2xl border border-accent/20 flex gap-4">
              <AlertTriangle className="w-8 h-8 text-accent shrink-0" />
              <div>
                <h4 className="font-bold text-accent mb-1">Dental Emergency?</h4>
                <p className="text-sm text-accent/80 mb-2">We provide immediate priority care for severe pain and dental injuries.</p>
                <a href="tel:+919892616242" className="text-accent font-bold hover:underline" data-testid="contact-emergency-call">
                  Call +91 98926 16242
                </a>
              </div>
            </motion.div>
          </div>

          {/* Appointment Form + Payment */}
          <div className="space-y-8">
            <motion.div
              id="appointment-form"
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
              className="bg-white p-8 md:p-10 rounded-3xl border border-border/60 shadow-xl shadow-accent/5"
            >
              <h2 className="text-3xl font-serif font-bold mb-2">Book an Appointment</h2>
              <p className="text-muted-foreground mb-8">Fill out the form below — you'll be redirected to WhatsApp to confirm instantly with Dr. Aditya Bhushan.</p>
              <AppointmentForm />
            </motion.div>
            <PaymentSection />
          </div>
        </div>
      </div>

      {/* Map — Naya Gaon, Bihar */}
      <section className="mt-8">
        <div className="relative h-[400px] w-full overflow-hidden shadow-2xl">
          <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-background/30 to-transparent h-8" />
          <iframe
            src="https://maps.google.com/maps?q=Naya+Gaon+Bihar+841217+India&output=embed&z=14"
            width="100%" height="100%"
            style={{ border: 0 }}
            allowFullScreen loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Bhushan Dental Clinic — Naya Gaon, Bihar 841217"
          />
        </div>
        <div className="bg-foreground text-white py-4 px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-primary shrink-0" />
            <span className="text-sm text-white/80">Bhushan Dental Clinic, Naya Gaon, Bihar – 841217, India</span>
          </div>
          <a href="https://maps.google.com/?q=Naya+Gaon+Bihar+841217+India" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-primary hover:text-white transition-colors whitespace-nowrap">
            Get Directions →
          </a>
        </div>
      </section>
    </div>
  );
}
