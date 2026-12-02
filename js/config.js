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

  // Used ONLY for approved quotes (see the Payment section of the site).
  paypalMeUrl: "https://www.paypal.com/paypalme/preferredcustomsohio",

  // Where build requests are emailed if the form service is not set up yet.
  email: "support@preferredcustomsohio.com",

  // Form service (Formspree). Build requests are emailed to the address set in the Formspree form.
  // If this is ever set to "", the form opens the visitor's email app instead.
  formEndpoint: "https://formspree.io/f/mvkaeryk"
};
