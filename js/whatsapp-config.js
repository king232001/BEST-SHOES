window.BOUTIQUE_WHATSAPP = {
  phone: "243995801080",
  defaultMessage:
    "Bonjour BEST SHOES, je souhaite passer une commande avec livraison à domicile. Merci.",
};

window.BOUTIQUE_WHATSAPP_URL = `https://wa.me/${window.BOUTIQUE_WHATSAPP.phone}?text=${encodeURIComponent(
  window.BOUTIQUE_WHATSAPP.defaultMessage
)}`;

window.boutiqueWhatsAppLink = (productLabel) => {
  const text = productLabel
    ? `Bonjour BEST SHOES, je souhaite commander : ${productLabel}. Livraison à domicile souhaitée. Merci.`
    : window.BOUTIQUE_WHATSAPP.defaultMessage;
  return `https://wa.me/${window.BOUTIQUE_WHATSAPP.phone}?text=${encodeURIComponent(text)}`;
};
