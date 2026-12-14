/**
 * ============================================================================
 * JIM DEVELOPERS — CONTACT PAGE CONTENT (EASY TO EDIT)
 * ============================================================================
 * Update phone number, office address, email, or map link right here.
 * Optional: paste a Formspree/Web3Forms URL into `form.formEndpoint` to receive
 * emails directly on GitHub Pages or any static host without Netlify.
 * ============================================================================
 */

window.CONTACT_CONTENT = {
  hero: {
    eyebrow: "GET IN TOUCH",
    title: "Let’s create something meaningful.",
    description: "Connect with our team to discuss projects, property enquiries and private site visits."
  },

  intro: {
    eyebrow: "JIM DEVELOPERS · CONCIERGE DESK",
    title: "A conversation is where it starts.",
    subtitle: "Based in Tirupati, Andhra Pradesh, India — available by appointment, phone and WhatsApp."
  },

  details: [
    {
      icon: "location",
      type: "address",
      label: "Office Address",
      value: "19-9-3/A/2, Jaya Nager, Near Ramanuja Circle, Tirupati.",
      href: "#contactMap",
      actionLabel: "View on Map ↓",
      copyText: "19-9-3/A/2, Jaya Nager, Near Ramanuja Circle, Tirupati."
    },
    {
      icon: "compass",
      type: "phone",
      label: "Phone & WhatsApp",
      value: "+91 93919 28599",
      href: "tel:+919391928599",
      actionLabel: "Call Desk",
      whatsappNumber: "919391928599",
      copyText: "+91 93919 28599"
    },
    {
      icon: "shield",
      type: "email",
      label: "Direct Email",
      value: "Office@Jimdevelopers.com",
      href: "mailto:Office@Jimdevelopers.com",
      actionLabel: "Email Us",
      copyText: "Office@Jimdevelopers.com"
    }
  ],

  form: {
    eyebrow: "INTERACTIVE ENQUIRY DESK",
    title: "Tell us what you're looking for.",
    formEndpoint: "",
    whatsappNumber: "919391928599",
    directEmail: "Office@Jimdevelopers.com",
    propertyOptions: [
      "Sindhu Villas",
      "Hotels & Hospitality",
      "Luxury Villas",
      "Residential Plots",
      "Residential Houses",
      "Site Visit"
    ],
    visitSlots: [
      "Flexible / Any Time",
      "Morning (10:00 AM – 1:00 PM)",
      "Afternoon (2:00 PM – 5:00 PM)",
      "Evening (5:00 PM – 7:00 PM)"
    ],
    quickPrompts: [
      "Please share floor plans & project dossier.",
      "I would like to schedule a private site visit in Tirupati.",
      "Share pricing, available units and facing options.",
      "Interested in custom residential construction details."
    ],
    submitText: "Send Enquiry ↗"
  },

  map: {
    eyebrow: "FIND US",
    title: "Located in Tirupati.",
    mapTitle: "Tirupati map",
    mapEmbedUrl: "https://www.google.com/maps?q=Tirupati%2C%20Andhra%20Pradesh&output=embed",
    note: "General city map; guided directions to 19-9-3/A/2, Jaya Nager are shared upon booking."
  }
};
