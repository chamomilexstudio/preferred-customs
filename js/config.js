/*
  Preferred Customs: site settings
  ---------------------------------
  This is the ONE place to change links and contact settings.
  Edit a value, save, and commit. No other file needs touching.
*/
window.SITE_CONFIG = {
  // Primary marketplace (ready-to-ship models)
  ebayUrl: "https://www.ebay.com/usr/preferredcustomsohio",

  // Secondary marketplace. Leave "" to hide every Etsy link on the site.
  // When ready, paste the full shop URL, e.g. "https://www.etsy.com/shop/YourShopName"
  etsyUrl: "",

  // Approved quotes are paid with an itemized PayPal invoice sent by email.
  // PayPal.Me lets the payer type any amount, so its button stays hidden unless
  // the owner approves showing it: set showPayPalMe to true.
  paypalMeUrl: "https://www.paypal.com/paypalme/preferredcustomsohio",
  showPayPalMe: false,

  // Where build requests are emailed if the form service is not set up yet.
  email: "support@preferredcustomsohio.com",

  // Form service (Formspree). Build requests are emailed to the address set in the Formspree form.
  // If this is ever set to "", the form opens the visitor's email app instead.
  formEndpoint: "https://formspree.io/f/mvkaeryk"
};
