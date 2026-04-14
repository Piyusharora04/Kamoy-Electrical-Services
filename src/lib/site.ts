export const SITE = {
  businessName: "Kamoy Electrical Services",
  city: "Portmore",
  phone: {
    e164: "+18761234567",
    display: "(876) 123-4567",
  },
  whatsapp: {
    // WhatsApp uses digits only in wa.me
    digits: "18761234567",
  },
} as const;

export function telHref() {
  return `tel:${SITE.phone.e164}`;
}

export function waHref(message?: string) {
  const base = `https://wa.me/${SITE.whatsapp.digits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
