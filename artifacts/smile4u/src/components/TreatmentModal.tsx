import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "./ui/button";

export interface TreatmentDetail {
  title: string;
  tag: string;
  tagColor: string;
  overview: string;
  what: string;
  procedure: string[];
  benefits: string[];
  faq: { q: string; a: string }[];
}

export const TREATMENT_DETAILS: Record<string, TreatmentDetail> = {
  "Regular Oral Checkups": {
    title: "Regular Oral Checkups",
    tag: "Preventive",
    tagColor: "bg-green-50 text-green-700",
    overview: "A comprehensive oral health examination performed every 6 months to detect dental issues early and keep your teeth and gums in perfect health.",
    what: "Regular checkups involve a thorough examination of your teeth, gums, bite, and soft tissues. Early detection prevents costly, painful problems down the line.",
    procedure: [
      "Visual examination of all teeth and gums",
      "Check for cavities, cracks, and wear",
      "Gum pocket depth measurements",
      "Bite and jaw alignment assessment",
      "Oral cancer screening",
      "X-rays if required",
    ],
    benefits: ["Catch problems early before they worsen", "Save money on future complex treatments", "Maintain fresh breath and clean teeth", "Professional advice on home care routine"],
    faq: [
      { q: "How often should I get a checkup?", a: "Every 6 months for most patients. Dr. Bhushan may recommend more frequent visits based on your oral health." },
      { q: "Does it hurt?", a: "No. A routine checkup is completely painless. You may feel mild pressure during gum probing." },
      { q: "How long does it take?", a: "Usually 30–45 minutes including cleaning and X-rays if needed." },
    ],
  },
  "Teeth Cleaning": {
    title: "Teeth Cleaning (Scaling & Polishing)",
    tag: "Preventive",
    tagColor: "bg-green-50 text-green-700",
    overview: "Professional scaling removes hardened plaque (tartar) and surface stains that brushing alone cannot eliminate, leaving teeth visibly cleaner.",
    what: "Even with excellent brushing habits, tartar builds up over time. Professional cleaning removes this buildup, protecting against gum disease and tooth decay.",
    procedure: ["Ultrasonic scaling to break up tartar", "Hand scaling for precision areas", "Polishing to remove surface stains", "Flossing between all teeth", "Fluoride rinse for enamel strength"],
    benefits: ["Prevents gum disease and cavities", "Fresher breath", "Brighter, whiter looking teeth", "Healthier gums that don't bleed"],
    faq: [
      { q: "Will cleaning make my teeth sensitive?", a: "Mild sensitivity for 1–2 days is normal. This quickly subsides." },
      { q: "How often should I get cleaning done?", a: "Every 6 months for most patients." },
    ],
  },
  "Fillings & Restorations": {
    title: "Fillings & Restorations",
    tag: "Restorative",
    tagColor: "bg-blue-50 text-blue-700",
    overview: "Tooth-coloured composite and ceramic fillings restore decayed or damaged teeth with a natural appearance and long-lasting strength.",
    what: "Modern fillings are mercury-free and match the natural shade of your tooth. They restore function and prevent further decay from spreading.",
    procedure: ["Local anaesthesia for comfort", "Remove decayed tissue", "Clean and shape the cavity", "Apply composite resin in layers", "Cure and polish for natural finish"],
    benefits: ["Natural tooth colour — invisible filling", "Mercury-free and safe", "Preserves maximum healthy tooth structure", "Restores full biting strength"],
    faq: [
      { q: "How long do fillings last?", a: "Composite fillings last 7–10 years with proper care." },
      { q: "Is the procedure painful?", a: "No. Local anaesthesia ensures a comfortable, pain-free experience." },
    ],
  },
  "Root Canal Treatment": {
    title: "Root Canal Treatment (RCT)",
    tag: "Restorative",
    tagColor: "bg-blue-50 text-blue-700",
    overview: "Pain-free root canal therapy saves infected or severely damaged teeth from extraction using precision rotary endodontics for lasting results.",
    what: "When the nerve inside a tooth becomes infected or inflamed, root canal treatment removes the infection, cleans the canals, and seals the tooth — saving it from removal.",
    procedure: ["Local anaesthesia for complete comfort", "Access opening in the tooth", "Rotary files to clean all root canals", "Antimicrobial irrigation", "Canal shaping and obturation (sealing)", "Temporary or permanent crown placement"],
    benefits: ["Saves your natural tooth", "Eliminates pain and infection", "Prevents spread to adjacent teeth", "Restores full biting function"],
    faq: [
      { q: "Is RCT painful?", a: "No. Modern RCT is no more uncomfortable than getting a filling. You will be fully numb throughout." },
      { q: "How many sittings are needed?", a: "Usually 1–2 sittings depending on the severity of infection." },
      { q: "Do I need a crown after RCT?", a: "Yes, a crown is strongly recommended to protect the treated tooth from fracture." },
    ],
  },
  "Fixed Teeth": {
    title: "Fixed Teeth (Crowns & Bridges)",
    tag: "Prosthetic",
    tagColor: "bg-purple-50 text-purple-700",
    overview: "Permanent crowns and bridges replace missing or severely damaged teeth with a strong, natural-looking fixed solution that restores your smile.",
    what: "Crowns cap damaged or root-treated teeth. Bridges replace missing teeth by anchoring to adjacent teeth. Both are fixed and non-removable.",
    procedure: ["Tooth preparation under anaesthesia", "Digital impressions taken", "Temporary crown/bridge placed", "Custom restoration fabricated in lab", "Final cementation with permanent adhesive"],
    benefits: ["Looks and feels like natural teeth", "Restores chewing ability", "Prevents shifting of adjacent teeth", "Long-lasting — 10–15 years or more"],
    faq: [
      { q: "How long does it take?", a: "Usually 2–3 sittings over 1–2 weeks." },
      { q: "Are they permanent?", a: "Yes, crowns and bridges are cemented in place and cannot be removed at home." },
    ],
  },
  "Removable Teeth": {
    title: "Removable Teeth (Partial Dentures)",
    tag: "Prosthetic",
    tagColor: "bg-purple-50 text-purple-700",
    overview: "Custom-crafted removable partial dentures designed for comfort and aesthetics, restoring function and confidence when some natural teeth remain.",
    what: "Partial dentures clip onto existing teeth and fill the gaps left by missing teeth. They are removable for cleaning and sleeping.",
    procedure: ["Oral examination and impressions", "Custom fabrication in dental lab", "Fitting and adjustments", "Instructions for care and use"],
    benefits: ["Affordable tooth replacement option", "Improves chewing and speech", "Prevents remaining teeth from shifting", "Easy to adjust if teeth change"],
    faq: [
      { q: "How do I care for partial dentures?", a: "Remove at night, soak in cleaning solution, and brush them before reinserting." },
      { q: "Will they look natural?", a: "Modern dentures are designed to closely match your natural teeth and gum colour." },
    ],
  },
  "Complete Dentures": {
    title: "Complete Dentures",
    tag: "Prosthetic",
    tagColor: "bg-purple-50 text-purple-700",
    overview: "Full upper and lower dentures fabricated with precision for a secure fit, natural appearance, and comfortable everyday function when all teeth are missing.",
    what: "Complete dentures replace an entire arch of missing teeth. They rest on the gums and provide essential chewing function and facial support.",
    procedure: ["Multiple impressions at different stages", "Bite registration for correct jaw position", "Try-in with wax teeth for aesthetics", "Final processing and delivery", "Follow-up adjustments"],
    benefits: ["Restores full chewing ability", "Improves facial appearance and support", "Boosts confidence and self-esteem", "Affordable solution for complete tooth loss"],
    faq: [
      { q: "How long until I get used to dentures?", a: "Most patients adapt within 4–6 weeks. Speech and eating become natural with practice." },
      { q: "How long do they last?", a: "5–7 years, after which relining or replacement may be needed as the jaw changes." },
    ],
  },
  "Dental Implants": {
    title: "Dental Implants",
    tag: "Implantology",
    tagColor: "bg-cyan-50 text-cyan-700",
    overview: "Titanium implants are permanently anchored to the jawbone, providing the gold standard in tooth replacement with a natural look, feel, and lifelong function.",
    what: "An implant is a small titanium post surgically placed into the jawbone. It acts as an artificial root, onto which a crown is attached — giving you a permanent, natural-feeling tooth.",
    procedure: ["Comprehensive X-ray and planning", "Minor surgical implant placement under anaesthesia", "3–6 months healing (osseointegration)", "Abutment placement", "Custom crown fabrication and attachment"],
    benefits: ["Looks, feels, and functions like a natural tooth", "Preserves jawbone and prevents bone loss", "No impact on adjacent teeth", "Permanent — can last a lifetime with proper care"],
    faq: [
      { q: "Is implant surgery painful?", a: "The procedure is performed under local anaesthesia. Post-surgical discomfort is mild and managed with medication." },
      { q: "Am I a candidate for implants?", a: "Most healthy adults are candidates. Dr. Bhushan will assess bone density and health during consultation." },
      { q: "How long do implants last?", a: "With proper care, dental implants can last a lifetime." },
    ],
  },
  "Pediatric Dental Care": {
    title: "Pediatric Dental Care",
    tag: "Paediatric",
    tagColor: "bg-orange-50 text-orange-700",
    overview: "Gentle, child-friendly dentistry in a warm, calming environment. Preventive care, fluoride treatments, and cavity management for children of all ages.",
    what: "Children's dental health forms the foundation for a lifetime of healthy smiles. Early dental visits help prevent problems and reduce dental anxiety for life.",
    procedure: ["Child-friendly examination and cleaning", "Fluoride application to strengthen enamel", "Dental sealants to protect molars", "Cavity fillings with gentle technique", "Parent guidance on home care"],
    benefits: ["Builds positive dental habits from childhood", "Prevents cavities and gum problems", "Early detection of orthodontic issues", "Pain-free, fear-free experience"],
    faq: [
      { q: "When should my child's first dental visit be?", a: "Within 6 months of the first tooth appearing, or by age 1." },
      { q: "How do you handle anxious children?", a: "Dr. Bhushan uses a gentle, slow approach with distraction techniques to keep children calm and comfortable." },
    ],
  },
  "Extractions": {
    title: "Tooth Extractions",
    tag: "Oral Surgery",
    tagColor: "bg-red-50 text-red-700",
    overview: "Safe, gentle extractions — from simple cases to complex surgical procedures — performed with precise technique to minimise discomfort and recovery time.",
    what: "Sometimes a tooth cannot be saved and must be removed. Modern extraction techniques make this a quick, virtually pain-free procedure.",
    procedure: ["Local anaesthesia for complete numbness", "Gentle loosening of tooth with elevators", "Careful extraction with forceps", "Socket cleaning and gauze packing", "Aftercare instructions provided"],
    benefits: ["Eliminates pain from severely damaged teeth", "Prevents spread of infection", "Creates space for orthodontic treatment", "Quick recovery with proper aftercare"],
    faq: [
      { q: "How long is recovery?", a: "Most patients recover fully within 3–5 days. Avoid hard foods and vigorous rinsing for 48 hours." },
      { q: "Is it painful?", a: "No. The area is fully numbed before the procedure. You may feel pressure but not pain." },
    ],
  },
  "Instant Teeth Whitening": {
    title: "Instant Teeth Whitening",
    tag: "Cosmetic",
    tagColor: "bg-pink-50 text-pink-700",
    overview: "Professional in-chair whitening delivers dramatically brighter results in a single session using clinic-grade safe bleaching agents.",
    what: "In-office whitening is the fastest and most effective way to brighten your smile. Results are visible immediately and can lighten teeth by several shades.",
    procedure: ["Gum protection barrier applied", "Professional whitening gel applied to teeth", "Light activation (if applicable)", "Multiple sessions in a single appointment", "Final shade comparison"],
    benefits: ["Immediate results in one visit", "Safer than over-the-counter products", "Supervised for sensitivity management", "Brighter smile boosts confidence"],
    faq: [
      { q: "How long do results last?", a: "6 months to 2 years with good oral hygiene and avoiding staining foods/drinks." },
      { q: "Will it damage my enamel?", a: "Professional whitening is safe when done under dental supervision." },
      { q: "Is it suitable for everyone?", a: "Not recommended for children under 18, pregnant women, or those with severe sensitivity." },
    ],
  },
  "Orthodontic Treatment": {
    title: "Orthodontic Treatment (Braces & Aligners)",
    tag: "Orthodontics",
    tagColor: "bg-indigo-50 text-indigo-700",
    overview: "Metal braces, ceramic braces, and crystal-clear invisible aligners to gradually straighten teeth and correct bites for a perfectly aligned smile.",
    what: "Orthodontic treatment uses gentle, continuous pressure to move teeth into their ideal positions. The type of braces depends on the complexity of the case and patient preference.",
    procedure: ["Consultation, X-rays, and photos", "Custom treatment plan and appliance selection", "Braces bonding or aligner delivery", "Regular adjustment visits (every 4–6 weeks)", "Retainer use after completion"],
    benefits: ["Straighter, more attractive smile", "Better bite reduces wear and jaw pain", "Easier to clean teeth reduce decay risk", "Long-lasting results with retainer use"],
    faq: [
      { q: "How long does treatment take?", a: "Average 12–24 months depending on the complexity of tooth movement needed." },
      { q: "Do braces hurt?", a: "Mild soreness for 2–3 days after each adjustment is normal. Over-the-counter pain relief helps." },
      { q: "What age is best for braces?", a: "Ideal in teenage years, but orthodontic treatment is successful at any age." },
    ],
  },
  "Superspecialized Consultations": {
    title: "Superspecialized Consultations",
    tag: "Specialist Care",
    tagColor: "bg-amber-50 text-amber-700",
    overview: "Expert consultations and advanced treatment planning for complex dental cases requiring detailed assessment and a comprehensive care approach.",
    what: "Some dental conditions require in-depth specialist evaluation beyond a routine checkup. These consultations involve thorough diagnosis and a customised multi-step treatment plan.",
    procedure: ["Detailed clinical examination", "Advanced imaging (CBCT, OPG) if needed", "Review of medical and dental history", "Comprehensive treatment plan discussion", "Coordination of all required treatments"],
    benefits: ["Accurate diagnosis for complex cases", "Avoid unnecessary or incorrect treatment", "Personalised treatment roadmap", "Clear understanding of costs and timeline"],
    faq: [
      { q: "When do I need a specialist consultation?", a: "For complex implant cases, severe gum disease, jaw pain, significant bite problems, or when unsure about a diagnosis." },
      { q: "How long is the consultation?", a: "30–60 minutes to allow thorough assessment and discussion." },
    ],
  },
  "Conscious Sedation": {
    title: "Conscious Sedation (Laughing Gas)",
    tag: "Sedation",
    tagColor: "bg-teal-50 text-teal-700",
    overview: "Nitrous oxide (laughing gas) sedation enables a completely calm, anxiety-free dental experience for both adults and children — without the risks of general anaesthesia.",
    what: "Conscious sedation relaxes you deeply while keeping you awake and responsive. It's ideal for anxious patients, children, or longer procedures. It wears off within minutes after the mask is removed.",
    procedure: ["Health screening and consent", "Nitrous oxide delivered through a nasal mask", "Gradual relaxation within 3–5 minutes", "Treatment performed comfortably", "Oxygen given to clear sedation quickly"],
    benefits: ["Eliminates dental anxiety completely", "Safe for both children and adults", "No needles required for sedation", "Wears off fast — drive home in 30 minutes", "Makes longer procedures feel shorter"],
    faq: [
      { q: "Is it safe?", a: "Yes. Nitrous oxide has been used safely in dentistry for over 150 years. Dr. Bhushan monitors you throughout." },
      { q: "Will I be unconscious?", a: "No. You remain awake, responsive, and in control at all times." },
      { q: "Who should avoid it?", a: "Patients with certain respiratory conditions or in the first trimester of pregnancy should inform Dr. Bhushan." },
    ],
  },
};

interface TreatmentModalProps {
  treatment: string | null;
  onClose: () => void;
}

export function TreatmentModal({ treatment, onClose }: TreatmentModalProps) {
  const detail = treatment ? TREATMENT_DETAILS[treatment] : null;

  return (
    <AnimatePresence>
      {detail && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-xl bg-white z-50 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-br from-primary to-primary/80 px-6 py-6 flex items-start justify-between gap-4 shrink-0">
              <div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full mb-3 inline-block ${detail.tagColor}`}>
                  {detail.tag}
                </span>
                <h2 className="text-2xl font-serif font-bold text-white leading-tight">{detail.title}</h2>
              </div>
              <button onClick={onClose} className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors shrink-0 mt-1" aria-label="Close">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto">
              <div className="p-6 space-y-8">

                {/* Overview */}
                <div>
                  <p className="text-muted-foreground leading-relaxed text-base">{detail.overview}</p>
                </div>

                {/* What is it */}
                <div>
                  <h3 className="text-lg font-serif font-bold text-foreground mb-3 flex items-center gap-2">
                    <span className="w-6 h-6 bg-primary/10 rounded-lg flex items-center justify-center text-primary text-xs font-bold">?</span>
                    About This Treatment
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{detail.what}</p>
                </div>

                {/* Procedure */}
                <div>
                  <h3 className="text-lg font-serif font-bold text-foreground mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                      <ChevronRight className="w-4 h-4" />
                    </span>
                    Treatment Steps
                  </h3>
                  <ol className="space-y-3">
                    {detail.procedure.map((step, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
                        <span className="text-foreground/80 text-sm leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Benefits */}
                <div>
                  <h3 className="text-lg font-serif font-bold text-foreground mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    </span>
                    Key Benefits
                  </h3>
                  <ul className="space-y-2.5">
                    {detail.benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span className="text-foreground/80 text-sm">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* FAQ */}
                <div>
                  <h3 className="text-lg font-serif font-bold text-foreground mb-4">Frequently Asked Questions</h3>
                  <div className="space-y-4">
                    {detail.faq.map((item, i) => (
                      <div key={i} className="bg-muted/40 rounded-2xl p-4 border border-border/40">
                        <p className="font-semibold text-foreground text-sm mb-2">Q: {item.q}</p>
                        <p className="text-muted-foreground text-sm leading-relaxed">{item.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="p-5 border-t border-border/40 bg-white shrink-0 flex gap-3">
              <Link href="/contact" onClick={onClose} className="flex-1">
                <Button className="w-full rounded-xl gap-2 font-semibold">
                  Book This Treatment
                </Button>
              </Link>
              <a href="https://wa.me/919892616242" target="_blank" rel="noopener noreferrer" className="flex-1">
                <Button variant="outline" className="w-full rounded-xl gap-2 border-primary/30 text-primary hover:bg-primary hover:text-white">
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
