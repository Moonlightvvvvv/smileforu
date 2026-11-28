import { motion } from "framer-motion";
import { CheckCircle2, Award, Users, Heart, Star } from "lucide-react";
import clinicImg from "@/assets/gallery6.webp";
import doctorImg from "@/assets/doctor1.webp";

export default function About() {
  return (
    <div className="min-h-screen pt-20">

      {/* Hero */}
      <section className="bg-primary/5 py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block py-1 px-4 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 uppercase tracking-wider">
              About Us
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Our Legacy of Excellence</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Bhushan Dental Clinic is dedicated to delivering professional, compassionate dental care in Nayagaon, Bihar — combining modern treatment methods with a genuine commitment to patient well-being.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <img loading="lazy" decoding="async" src={clinicImg} alt="Bhushan Dental Clinic" className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/3]" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="space-y-6">
              <h2 className="text-4xl font-serif font-bold">Trusted Dental Care in Bihar</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Bhushan Dental Clinic was founded with a clear mission: to make high-quality dental care accessible and comfortable for families in Bihar. Under the leadership of Dr. Aditya Bhushan, the clinic provides comprehensive dental services tailored to each patient's needs.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe that great dental care is not just about treating teeth — it's about building lasting trust, reducing anxiety, and empowering patients with healthy smiles that last a lifetime.
              </p>
              <div className="pt-4">
                <div className="flex gap-4 items-start border-l-4 border-primary pl-6 py-2">
                  <p className="text-xl font-serif font-medium italic text-foreground">
                    "Our mission is to deliver pain-free, compassionate dental care that every patient in Bihar deserves."
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Lead Doctor */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <span className="inline-block py-1 px-4 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4 uppercase tracking-wider">
              Meet Our Doctor
            </span>
            <h2 className="text-4xl font-serif font-bold">Dr. Aditya Bhushan</h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl border border-border/60 shadow-xl overflow-hidden"
            >
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative overflow-hidden">
                  <img loading="lazy" decoding="async" src={doctorImg} alt="Dr. Aditya Bhushan" className="w-full h-full object-cover min-h-[320px]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <h3 className="text-3xl font-serif font-bold text-foreground mb-2">Dr. Aditya Bhushan</h3>
                  <p className="text-primary font-semibold mb-1">Chief Dental Surgeon</p>
                  <p className="text-muted-foreground text-sm mb-6">Founder & Lead Dentist, Bhushan Dental Clinic</p>
                  <div className="h-px w-12 bg-primary/30 mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Dr. Aditya Bhushan is the lead dentist and founder of Bhushan Dental Clinic. He provides comprehensive dental care with a focus on patient comfort, modern treatment methods, and long-term oral health. His patient-first approach has made the clinic a trusted name in Bihar.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Root Canal", "Implants", "Braces", "Cosmetic Dentistry", "Paediatric Care"].map((skill) => (
                      <span key={skill} className="text-xs bg-primary/8 text-primary border border-primary/20 rounded-full px-3 py-1 font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-serif font-bold mb-6">The Bhushan Dental Difference</h2>
            <p className="text-lg text-muted-foreground">We don't just treat teeth — we care for people. Here's why families in Bihar trust us.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Award, title: "Modern Standards", desc: "Up-to-date protocols for safety, hygiene, and clinical excellence." },
              { icon: Users, title: "Expert Care", desc: "Comprehensive expertise across all dental specialities under one roof." },
              { icon: CheckCircle2, title: "Modern Equipment", desc: "Advanced technology for precise, comfortable, pain-free treatments." },
              { icon: Heart, title: "Patient-First", desc: "A calm, welcoming environment designed to eliminate dental anxiety." },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border text-center hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <f.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
