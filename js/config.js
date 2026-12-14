/* Fixture Of Merit: the one settings file.
   CONFIRMED facts only (Google Maps listing + the owner's WhatsApp reply, 14 Dec 2026). */
window.SITE = {
  name: "Fixture Of Merit",
  area: "Ang Mo Kio, Singapore",
  whatsapp: {
    phone: "6584686633",
    messages: {
      en: "Hi, I'd like a quote for a bathroom renovation",
      zh: "你好，我想为浴室翻新报价"
    }
  },
  /* day 0 = Sunday ... 6 = Saturday; [open, close] in 24h, null = closed */
  hours: { 0: [12, 16], 1: null, 2: [12, 17], 3: [12, 17], 4: [12, 17], 5: [12, 17], 6: [12, 16] },
  maps: {
    link: "https://www.google.com/maps/search/?api=1&query=Fixture+Of+Merit+Ang+Mo+Kio",
    embed: "https://www.google.com/maps?q=Fixture+Of+Merit+Ang+Mo+Kio&output=embed"
  }
};
window.WA_CONFIG = window.SITE.whatsapp;
