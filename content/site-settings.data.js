/**
 * ============================================================================
 * JIM DEVELOPERS — GLOBAL SITE SETTINGS (EASY TO EDIT)
 * ============================================================================
 * HOW TO EDIT THIS FILE:
 * 1. Only change the text inside quotes ("...").
 * 2. Do NOT delete commas (,), colons (:), or curly brackets ({ }).
 * 3. To change the logo, replace the file at: assets/images/logo/jim-logo.png
 *    (or update the "logo" path below).
 * 4. Save this file and refresh your browser to see your changes!
 * ============================================================================
 */

window.SITE_SETTINGS = {
  brand: {
    nameFirst: "JIM",
    nameSecond: "DEVELOPERS",
    tagline: "DESIGNING DREAMS AND BUILDING LEGACIES",
    logo: "assets/images/logo/jim-developers-logo.svg",
    logoAlt: "JIM Developers Logo",
    homeUrl: "index.html"
  },

  /* Top navigation bar links */
  navigation: [
    { id: "home", label: "Home", url: "index.html" },
    { id: "about", label: "About", url: "pages/about.html" },
    { id: "projects", label: "Projects", url: "pages/projects.html" },
    { id: "hotels", label: "Hotels", url: "pages/hotels.html" },
    { id: "villas", label: "Luxury Villas", url: "pages/villas.html" },
    { id: "plots", label: "Plots", url: "pages/plots.html" },
    { id: "houses", label: "Houses", url: "pages/houses.html" },
    { id: "contact", label: "Contact", url: "pages/contact.html" }
  ],

  headerButton: {
    label: "Enquire Now",
    url: "pages/contact.html#enquiry"
  },

  headerActions: {
    visitLabel: "Site Visit",
    visitAriaLabel: "Schedule a site visit appointment",
    visitUrl: "pages/contact.html?visit=1#enquiry",
    whatsappNumber: "919391928599",
    whatsappAriaLabel: "Chat with JIM Developers on WhatsApp",
    whatsappMessage: "Hello JIM Developers, I would like to enquire about your projects and schedule an appointment."
  },

  /* Shared Call-To-Action banner shown near the bottom of pages */
  ctaSection: {
    eyebrow: "LET'S BEGIN",
    titleLine1: "Your Dream Property",
    titleLine2: "Begins Here.",
    description: "Tell us what you envision. We'll help you take the next step.",
    primaryButtonText: "Enquire Now ↗",
    primaryButtonUrl: "pages/contact.html#enquiry",
    secondaryButtonText: "Schedule a Site Visit",
    secondaryButtonUrl: "pages/contact.html?visit=1#enquiry",
    backgroundImage: "assets/images/pages/cta-background.jpg"
  },

  /* Footer shown at the bottom of every page */
  footer: {
    brandName: "JIM DEVELOPERS",
    tagline: "Building Visions. Creating Landmarks.",
    description: "Thoughtfully planned spaces for living, business and the future.",
    exploreTitle: "Explore",
    exploreLinks: [
      { label: "About Us", url: "pages/about.html" },
      { label: "Our Projects", url: "pages/projects.html" },
      { label: "Luxury Villas", url: "pages/villas.html" },
      { label: "Residential Plots", url: "pages/plots.html" }
    ],
    connectTitle: "Connect",
    location: "Tirupati, Andhra Pradesh, India",
    contactLinkLabel: "Contact & Enquiries ↗",
    contactLinkUrl: "pages/contact.html",
    note: "Official contact details will be published after verification.",
    copyrightOwner: "JIM DEVELOPERS",
    bottomRightText: "Designed for what comes next."
  },

  floatingContact: {
    url: "pages/contact.html#enquiry",
    ariaLabel: "Send a property enquiry"
  }
};
