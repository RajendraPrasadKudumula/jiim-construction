/**
 * ============================================================================
 * JIM DEVELOPERS — PROJECTS LIST (EASY TO EDIT OR ADD NEW PROJECTS)
 * ============================================================================
 * HOW TO ADD A NEW PROJECT:
 * Copy one block inside "items: [ ... ]", paste it, and change:
 * - category: "hotels" | "villas" | "plots" | "houses"
 * - title: Project Name
 * - description: Short summary
 * - image: Path to image inside assets/images/projects/<project-folder>/
 * - url: Link to its detail page
 * ============================================================================
 */

window.PROJECTS_CONTENT = {
  hero: {
    eyebrow: "THE PORTFOLIO",
    title: "Explore our developments.",
    description: "Browse our development categories and featured project."
  },

  filters: [
    { key: "all", label: "All Projects" },
    { key: "hotels", label: "Hotels" },
    { key: "villas", label: "Luxury Villas" },
    { key: "plots", label: "Residential Plots" },
    { key: "houses", label: "Residential Houses" }
  ],

  items: [
    {
      category: "villas",
      eyebrow: "JIM DEVELOPERS",
      title: "Sindu Villas",
      description: "Tirupati 4BHK With Pent house Podium Villas — Project information subject to approval",
      image: "assets/images/projects/sindu-villas/sindu-villas.jpg",
      imageAlt: "Sindu Villas",
      url: "pages/sindu-villas.html",
      linkText: "Explore"
    },
    {
      category: "hotels",
      eyebrow: "JIM DEVELOPERS",
      title: "Hospitality",
      description: "Explore our hospitality development focus. No specific project is listed as completed.",
      image: "assets/images/projects/hotels/hospitality.jpg",
      imageAlt: "Hotels & Hospitality",
      url: "pages/hotels.html",
      linkText: "Explore"
    },
    {
      category: "plots",
      eyebrow: "JIM DEVELOPERS",
      title: "Residential Plots",
      description: "Explore land development possibilities and enquire about availability.",
      image: "assets/images/projects/plots/residential-plots.jpg",
      imageAlt: "Residential Plots",
      url: "pages/plots.html",
      linkText: "Explore"
    },
    {
      category: "houses",
      eyebrow: "JIM DEVELOPERS",
      title: "Residential Houses",
      description: "Independent houses, duplex concepts and custom construction enquiries.",
      image: "assets/images/projects/houses/residential-houses.jpg",
      imageAlt: "Residential Houses",
      url: "pages/houses.html",
      linkText: "Explore"
    }
  ]
};
