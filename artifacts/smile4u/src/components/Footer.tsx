import { Link } from "wouter";
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-1 text-white">Bhushan Dental Clinic</h3>
            <p className="text-primary text-sm font-medium mb-4">Dr. Aditya Bhushan</p>
            <p className="text-muted/80 mb-6 text-sm leading-relaxed">
              Professional dental care in Nayagaon, Bihar. Comprehensive treatments delivered with a
              focus on patient comfort, modern methods, and long-term oral health.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl mb-4 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "About", "Treatments", "Gallery", "Testimonials", "Blog", "Contact"].map((link) => (
                <li key={link}>
                  <Link href={link === "Home" ? "/" : `/${link.toLowerCase()}`}>
                    <div className="text-muted/80 hover:text-white transition-colors cursor-pointer text-sm">
                      {link}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl mb-4 text-white">Contact Info</h4>
            <ul className="space-y-4 text-sm text-muted/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>
                  Bhushan Dental Clinic,<br />
                  Nayagaon,<br />
                  Bihar – 841217, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+919892616242" className="hover:text-white transition-colors">
                  +91 98926 16242
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:info@bhushandardental.in" className="hover:text-white transition-colors">
                  info@bhushandental.in
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif text-xl mb-4 text-white">Opening Hours</h4>
            <ul className="space-y-3 text-sm text-muted/80">
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Monday – Saturday</span>
                <span className="text-white font-medium">10 AM – 10 PM</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Sunday</span>
                <span className="text-white font-medium">10:30 AM – 2 PM</span>
              </li>
              <li className="pt-2">
                <a
                  href="tel:+919892616242"
                  className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors font-medium"
                >
                  <Phone className="w-4 h-4" />
                  Call for Emergency
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-muted/60">
          <p>&copy; {new Date().getFullYear()} Bhushan Dental Clinic, Nayagaon, Bihar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
