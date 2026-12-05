import { MessageCircle } from "lucide-react";
import { siteContent } from "@/data/content";

interface WhatsAppButtonProps {
  label?: string;
  prefillText?: string;
  className?: string;
  variant?: "dark" | "light" | "espresso";
}

export function WhatsAppButton({
  label = siteContent.contact.whatsappButtonLabel,
  prefillText = siteContent.contact.whatsappPrefill,
  className = "",
  variant = "dark",
}: WhatsAppButtonProps) {
  const cleanNumber = siteContent.contact.whatsappNumber.replace(/[^\d]/g, "");
  const href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(prefillText)}`;

  const variantStyles =
    variant === "light"
      ? "bg-cream text-espresso hover:bg-coconut"
      : variant === "espresso"
        ? "bg-espresso text-cream hover:bg-caramel"
        : "bg-[#1F5E3B] text-cream hover:bg-[#17482D]";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold shadow-soft transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel sm:text-base ${variantStyles} ${className}`}
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
