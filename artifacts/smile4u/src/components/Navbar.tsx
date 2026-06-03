import { Link, useLocation } from "wouter";
import { Menu, X, Phone, Calendar } from "lucide-react";
import { useState, useEffect } from "react";

const CRIMSON = "hsl(356 68% 47%)";
const CRIMSON_DARK = "hsl(356 68% 38%)";

function scrollToAppointmentForm() {
  const el = document.getElementById("appointment-form");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Treatments", path: "/treatments" },
    { name: "Gallery", path: "/gallery" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Media", path: "/media" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  function handleBookAppointment(closeMobile?: boolean) {
    if (closeMobile) setMobileMenuOpen(false);
    if (location === "/contact") {
      scrollToAppointmentForm();
    } else {
      setLocation("/contact");
      setTimeout(scrollToAppointmentForm, 350);
    }
  }

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-lg shadow-sm border-b border-border/50"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">

        {/* Brand */}
        <Link href="/">
          <div className="cursor-pointer flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: CRIMSON }}>
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                <path d="M12 3 C8.5 3 6 6 6 9 C6 11 6.8 13.5 7.5 16 C8.2 18.5 8.5 21 10 23 C10.5 24 11.5 24 12 23 C12.5 24 13.5 24 14 23 C15.5 21 15.8 18.5 16.5 16 C17.2 13.5 18 11 18 9 C18 6 15.5 3 12 3Z" fill="white" />
              </svg>
            </div>
            <div>
              <div className="text-lg font-serif font-bold leading-tight" style={{ color: CRIMSON }}>
                Bhushan Dental Clinic
              </div>
              <div className="text-xs font-sans font-normal text-muted-foreground hidden sm:block leading-tight">
                Dr. Aditya Bhushan
              </div>
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.path}>
              <div
                className="text-sm font-medium transition-colors cursor-pointer"
                style={location === link.path ? { color: CRIMSON, fontWeight: 600 } : { color: "hsl(220 15% 40%)" }}
                onMouseEnter={(e) => { if (location !== link.path) (e.currentTarget as HTMLElement).style.color = CRIMSON; }}
                onMouseLeave={(e) => { if (location !== link.path) (e.currentTarget as HTMLElement).style.color = "hsl(220 15% 40%)"; }}
              >
                {link.name}
              </div>
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+919892616242"
            className="text-sm font-medium flex items-center gap-1.5 transition-colors"
            style={{ color: "hsl(220 15% 50%)" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = CRIMSON)}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "hsl(220 15% 50%)")}
          >
            <Phone className="w-3.5 h-3.5" />
            +91 98926 16242
          </a>
          <button
            onClick={() => handleBookAppointment()}
            className="flex items-center gap-2 text-sm font-semibold text-white rounded-full px-5 py-2.5 transition-all active:scale-95 shadow-md"
            style={{ background: `linear-gradient(135deg, ${CRIMSON}, ${CRIMSON_DARK})` }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = `linear-gradient(135deg, ${CRIMSON_DARK}, hsl(356 68% 30%))`)}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = `linear-gradient(135deg, ${CRIMSON}, ${CRIMSON_DARK})`)}
            data-testid="nav-book-appointment"
          >
            <Calendar className="w-4 h-4" />
            Book Appointment
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden p-2" style={{ color: CRIMSON }} onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-white/96 backdrop-blur-xl border-b border-border/60 shadow-xl py-4 px-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.path}>
              <div
                onClick={() => setMobileMenuOpen(false)}
                className="text-base py-3 px-2 border-b border-border/25 rounded-sm"
                style={location === link.path ? { color: CRIMSON, fontWeight: 600 } : { color: "hsl(220 20% 30%)", fontWeight: 500 }}
              >
                {link.name}
              </div>
            </Link>
          ))}
          <button
            onClick={() => handleBookAppointment(true)}
            className="mt-3 w-full flex items-center justify-center gap-2 text-sm font-semibold text-white rounded-full px-5 py-3.5 active:scale-95 transition-transform shadow-md"
            style={{ background: `linear-gradient(135deg, ${CRIMSON}, ${CRIMSON_DARK})` }}
            data-testid="nav-mobile-book"
          >
            <Calendar className="w-4 h-4" />
            Book Appointment
          </button>
          <a href="tel:+919892616242" className="mt-1 w-full flex items-center justify-center gap-2 text-sm font-medium py-2" style={{ color: "hsl(220 15% 50%)" }}>
            <Phone className="w-4 h-4" />
            +91 98926 16242
          </a>
        </div>
      )}
    </header>
  );
}
