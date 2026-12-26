// Instellingen per plek waar de Dinel-configurator draait (het enige plekafhankelijke bestand).
window.DINEL = {
  dataUrl: "data/configurator.json",
  toonPrijs: true,                 // Ebora-verkoopprijs tonen; false = overal "prijs op aanvraag"
  ouderOrigins: ["https://ebora.nl", "https://www.ebora.nl"],
  artikelUrl: "https://ebora.nl/artikel/{id}/dinel.html",
  contactEmail: "info@ebora.nl",
  telefoon: "+31 26 370 68 30",
  privacyUrl: "https://www.ebora.nl/i/privacy-policy.html",
  levertijd: { nl: "ca. 2-4 weken", en: "approx. 2-4 weeks", de: "ca. 2-4 Wochen" }
};
