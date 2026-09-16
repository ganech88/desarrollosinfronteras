"use client";

import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";

const WA_NUMBER = "5491132749508";
const WA_TEXT = "Hola! Me gustaría hacer una consulta a Desarrollo Sin Fronteras.";

export function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_TEXT)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp"
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 transition-all duration-300 hover:scale-105 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <span className="flex items-center justify-center w-14 h-14 rounded-full">
        <MessageCircle size={26} className="fill-white" />
      </span>
    </a>
  );
}
