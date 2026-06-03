import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Bot, ChevronDown } from "lucide-react";

interface Message { id: number; from: "bot" | "user"; text: string; }

const FAQ_REPLIES = ["Book an Appointment", "Clinic Timings", "Services Offered", "Location & Address", "Emergency Contact", "WhatsApp Us"];

const BOT_RESPONSES: Record<string, string> = {
  "Book an Appointment": "You can book an appointment by filling out the contact form, calling +91 98926 16242, or messaging us on WhatsApp. We'll confirm your slot within 1-2 hours!",
  "Clinic Timings": "We are open Monday to Saturday from 10:00 AM to 10:00 PM, and on Sundays from 10:30 AM to 2:00 PM.",
  "Services Offered": "We offer Root Canal Treatment, Dental Implants, Teeth Whitening, Orthodontic Braces & Aligners, Pediatric Dentistry, Fillings, Extractions, Complete Dentures, and much more!",
  "Location & Address": "We are located at Bhushan Dental Clinic, Naya Gaon, Bihar – 841217, India. Led by Dr. Aditya Bhushan.",
  "Emergency Contact": "For dental emergencies, call +91 98926 16242 immediately. We provide priority care for severe pain and dental injuries.",
  "WhatsApp Us": "You can reach Dr. Aditya Bhushan on WhatsApp at +91 98926 16242. Tap the green button on screen to message us instantly!",
};

const INITIAL_MESSAGE: Message = {
  id: 0, from: "bot",
  text: "Hello! I'm your Bhushan Dental Clinic assistant. How can I help you today? Ask me about appointments, timings, treatments, or our location.",
};

const CRIMSON = "hsl(356 68% 47%)";
const CRIMSON_DARK = "hsl(356 68% 38%)";
const CRIMSON_DEEPER = "hsl(356 68% 30%)";

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, open]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { id: Date.now(), from: "user", text: text.trim() }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const key = Object.keys(BOT_RESPONSES).find((k) => text.toLowerCase().includes(k.toLowerCase()));
      const response = BOT_RESPONSES[text] || (key ? BOT_RESPONSES[key] : null) || "Great question! For the best answer, please call +91 98926 16242 or WhatsApp Dr. Aditya Bhushan — our team is happy to assist you.";
      setTimeout(() => { setTyping(false); setMessages((prev) => [...prev, { id: Date.now() + 1, from: "bot", text: response }]); }, 900);
    }, 100);
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-24 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
        style={{ background: `linear-gradient(135deg, ${CRIMSON}, ${CRIMSON_DARK})`, boxShadow: `0 8px 24px ${CRIMSON}55` }}
        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
        data-testid="chatbot-toggle" aria-label="Open dental assistant chat"
      >
        <AnimatePresence mode="wait">
          {open
            ? <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><ChevronDown className="w-6 h-6 text-white" /></motion.span>
            : <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}><Bot className="w-6 h-6 text-white" /></motion.span>
          }
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-40 right-6 z-50 w-80 sm:w-96 rounded-3xl overflow-hidden shadow-2xl border border-border/20"
            style={{ backdropFilter: "blur(20px)" }}
          >
            <div className="px-5 py-4 flex items-center justify-between" style={{ background: `linear-gradient(135deg, ${CRIMSON}, ${CRIMSON_DEEPER})` }}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center"><Bot className="w-5 h-5 text-white" /></div>
                <div>
                  <p className="text-white font-semibold text-sm">Bhushan Dental</p>
                  <p className="text-white/70 text-xs flex items-center gap-1"><span className="w-2 h-2 bg-green-400 rounded-full inline-block" />Online now</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white transition-colors" data-testid="chatbot-close"><X className="w-5 h-5" /></button>
            </div>

            <div className="h-72 overflow-y-auto p-4 bg-white/95 space-y-3">
              {messages.map((msg) => (
                <motion.div key={msg.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.from === "user" ? "text-white rounded-br-sm" : "bg-muted text-foreground rounded-bl-sm"}`}
                    style={msg.from === "user" ? { background: `linear-gradient(135deg, ${CRIMSON}, ${CRIMSON_DARK})` } : undefined}
                  >{msg.text}</div>
                </motion.div>
              ))}
              {typing && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-muted px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1 items-center">
                    {[0, 1, 2].map((i) => (
                      <motion.span key={i} className="w-2 h-2 bg-muted-foreground/50 rounded-full block" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }} />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            <div className="px-4 py-2 bg-white/80 border-t border-border/30 flex gap-2 overflow-x-auto scrollbar-none">
              {FAQ_REPLIES.map((faq) => (
                <button
                  key={faq} onClick={() => sendMessage(faq)}
                  className="text-xs rounded-full px-3 py-1.5 whitespace-nowrap font-medium transition-all border shrink-0"
                  style={{ color: CRIMSON, borderColor: `${CRIMSON}40`, background: `${CRIMSON}08` }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = CRIMSON; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `${CRIMSON}08`; (e.currentTarget as HTMLButtonElement).style.color = CRIMSON; }}
                  data-testid={`chatbot-faq-${faq.toLowerCase().replace(/\s+/g, "-")}`}
                >{faq}</button>
              ))}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); sendMessage(input); }} className="flex gap-2 px-4 py-3 bg-white border-t border-border/40">
              <input
                type="text" value={input} onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about dental care..."
                className="flex-1 text-sm bg-muted/60 rounded-full px-4 py-2 outline-none border border-transparent focus:border-primary/30 transition-colors"
                data-testid="chatbot-input"
              />
              <button type="submit" disabled={!input.trim()} className="w-9 h-9 rounded-full flex items-center justify-center text-white transition-all disabled:opacity-40 shrink-0" style={{ background: `linear-gradient(135deg, ${CRIMSON}, ${CRIMSON_DARK})` }} data-testid="chatbot-send">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
