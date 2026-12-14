/**
 * ============================================================================
 * JIM DEVELOPERS — CATEGORY PAGES CONTENT (HOTELS, VILLAS, PLOTS, HOUSES)
 * ============================================================================
 * Easy to edit for non-developers:
 * - Store project photos inside: assets/images/projects/<project-folder>/
 * - Update hero / overview text for any category.
 * - Add or remove photos anytime inside each category's `gallery.items` list.
 * ============================================================================
 */

window.CATEGORIES_CONTENT = {
  hotels: {
    hero: {
      eyebrow: "HOTELS & HOSPITALITY · TIRUPATI",
      title: "JIM HOTELS",
      description: "From landmark hotel architecture to calm guest journeys, built for enduring hospitality value."
    },
    overview: {
      image: "assets/images/projects/hotels/hospitality.jpg",
      imageAlt: "JIM Hotels twilight architectural facade and reflecting court",
      caption: "HOSPITALITY ARCHITECTURE",
      eyebrow: "DESIGNED WITH INTENTION",
      title: "Crafted for memorable stays.",
      description: "Every hotel commission balances grand arrival volume with quiet acoustic retreats—uniting durable stone finishes, natural daylight, and seamless operational flow.",
      specs: [
        { icon: "pillar", label: "Arrival", value: "Grand Porte-Cochère" },
        { icon: "sun", label: "Volume", value: "Double-Height Atriums" },
        { icon: "layers", label: "Suites", value: "Acoustic sanctuary" },
        { icon: "shield", label: "Delivery", value: "Turnkey Craftsmanship" }
      ],
      buttonText: "Discuss Your Requirements ↗",
      buttonUrl: "pages/contact.html#enquiry"
    },
    gallery: {
      eyebrow: "ARCHITECTURAL GALLERY",
      title: "Hospitality spaces in motion.",
      subtitle: "Continuous exhibition showcase · Hover to pause · Drag or click any frame to inspect.",
      items: [
        {
          src: "assets/images/projects/hotels/hospitality.jpg",
          title: "Twilight Arrival Facade",
          tag: "Exterior",
          caption: "Illuminated stone colonnade, warm timber soffits and reflecting arrival pool."
        },
        {
          src: "assets/images/projects/hotels/hotels-lobby.jpg",
          title: "Double-Height Lobby Atrium",
          tag: "Lobby",
          caption: "Fluted stone columns, forest-marble reception desk and serene water reflection court."
        },
        {
          src: "assets/images/projects/hotels/hotels-suite.jpg",
          title: "Presidential Suite Retreat",
          tag: "Suites",
          caption: "Teakwood slatted ceilings, garden-facing glass spans and calm ivory finishes."
        },
        {
          src: "assets/images/projects/hotels/hotels-courtyard.jpg",
          title: "Courtyard & Reflecting Pool",
          tag: "Amenities",
          caption: "Emerald-tiled reflecting pool framed by cantilevered dining pavilions at dusk."
        },
        {
          src: "assets/images/pages/about-architecture.jpg",
          title: "Open Pavilion Promenade",
          tag: "Exterior",
          caption: "Shaded stone walkways overlooking landscaped water courts."
        },
        {
          src: "assets/images/pages/about-philosophy.jpg",
          title: "Atrium Lounge & Stair",
          tag: "Lobby",
          caption: "Daylit sculptural circulation with vertical timber louvers."
        }
      ]
    }
  },

  villas: {
    hero: {
      eyebrow: "LUXURY VILLAS · TIRUPATI",
      title: "SINDU VILLAS",
      description: "Explore premium villa concepts designed around comfort, light, space and contemporary living.",
      buttonText: "Explore Sindu Villas ↗",
      buttonUrl: "pages/sindu-villas.html"
    },
    overview: {
      image: "assets/images/projects/villas/luxury-villas.jpg",
      imageAlt: "Cantilevered luxury travertine villa at dusk",
      caption: "ELEVATED VILLA LIVING",
      eyebrow: "DESIGNED WITH INTENTION",
      title: "A more considered way to live.",
      description: "Spacious double-height living areas, shaded terraces and private garden courts engineered for multi-generational family comfort.",
      specs: [
        { icon: "compass", label: "Orientation", value: "Vastu-Aligned Plans" },
        { icon: "sun", label: "Daylight", value: "Cross-Ventilated" },
        { icon: "layers", label: "Privacy", value: "Podium Elevation" },
        { icon: "shield", label: "Structure", value: "Long-Life Materials" }
      ],
      buttonText: "Discuss Your Requirements ↗",
      buttonUrl: "pages/contact.html#enquiry"
    },
    gallery: {
      eyebrow: "RESIDENCE GALLERY",
      title: "Life inside our villa concepts.",
      subtitle: "Hover to pause · Drag or click any centered frame to inspect full-scale views.",
      items: [
        {
          src: "assets/images/projects/villas/luxury-villas.jpg",
          title: "Cantilevered Dusk Elevation",
          tag: "Exterior",
          caption: "Travertine stone planes paired with warm timber soffits and landscaped terraces."
        },
        {
          src: "assets/images/projects/sindu-villas/sindu-villas.jpg",
          title: "Sindu Villas — Podium Living",
          tag: "Exterior",
          caption: "4BHK with penthouse podium elevation engineered in Tirupati."
        },
        {
          src: "assets/images/projects/sindu-villas/terrace-garden-pavilion.jpg",
          title: "Terrace Garden & Pergola Pavilion",
          tag: "Terrace",
          caption: "Stepping-stone terrace court with vertical green planting and slatted shade."
        },
        {
          src: "assets/images/projects/sindu-villas/double-height-living.jpg",
          title: "Double-Height Living Core",
          tag: "Interiors",
          caption: "Sunlit full-height living volume anchored by a sculpted stone feature wall."
        },
        {
          src: "assets/images/projects/sindu-villas/marble-dining-kitchen.jpg",
          title: "Marble Dining & Kitchen",
          tag: "Dining",
          caption: "Bespoke stone dining and island kitchen bathed in natural daylight."
        },
        {
          src: "assets/images/projects/sindu-villas/primary-suite-bedroom.jpg",
          title: "Master Suite Sanctuary",
          tag: "Bedroom",
          caption: "Quiet proportions with tall cove-lit drapery and warm architectural finishes."
        }
      ]
    },
    focus: {
      eyebrow: "OUR FOCUS",
      title: "Explore the possibilities.",
      items: [
        {
          eyebrow: "01",
          icon: "layers",
          title: "Podium Villas",
          description: "Elevated living areas with parking at the lower level."
        },
        {
          eyebrow: "02",
          icon: "crest",
          title: "Independent Villas",
          description: "Individual homes with distinct architectural character."
        },
        {
          eyebrow: "03",
          icon: "grid",
          title: "Gated Community Villas",
          description: "Community-minded residential development concepts."
        }
      ]
    }
  },

  plots: {
    hero: {
      eyebrow: "RESIDENTIAL PLOTS · TIRUPATI",
      title: "The right foundation for what comes next.",
      description: "Explore residential plot development, access planning and future home possibilities."
    },
    overview: {
      image: "assets/images/projects/plots/residential-plots.jpg",
      imageAlt: "Masterplanned palm avenue residential layout at golden hour",
      caption: "PLANNED INFRASTRUCTURE",
      eyebrow: "DESIGNED WITH INTENTION",
      title: "Form meets clarity.",
      description: "Every plotted community begins with clear road widths, structured drainage, green avenues and practical parcel geometry ready for your custom home.",
      specs: [
        { icon: "grid", label: "Layout", value: "Balanced Grid Parcels" },
        { icon: "compass", label: "Facings", value: "East & North Options" },
        { icon: "pillar", label: "Avenues", value: "Paved Internal Roads" },
        { icon: "shield", label: "Clarity", value: "Transparent Verification" }
      ],
      buttonText: "Discuss Your Requirements ↗",
      buttonUrl: "pages/contact.html#enquiry"
    },
    gallery: {
      eyebrow: "LAYOUT GALLERY",
      title: "Envision your future address.",
      subtitle: "Hover to pause · Drag or click any centered frame to inspect full-scale views.",
      items: [
        {
          src: "assets/images/projects/plots/residential-plots.jpg",
          title: "Golden-Hour Palm Boulevard",
          tag: "Masterplan",
          caption: "Wide internal avenues framed by native palms and structured boundary walls."
        },
        {
          src: "assets/images/pages/about-architecture.jpg",
          title: "Community Entry Pavilion",
          tag: "Infrastructure",
          caption: "Shaded stone arrival court welcoming residents home."
        },
        {
          src: "assets/images/projects/houses/residential-houses.jpg",
          title: "Ready for Custom Homes",
          tag: "Possibilities",
          caption: "Generous plot proportions suited for independent family residences."
        },
        {
          src: "assets/images/projects/villas/luxury-villas.jpg",
          title: "Villa-Grade Parcel Sizing",
          tag: "Possibilities",
          caption: "Space for setback gardens, terraces and multi-car parking."
        },
        {
          src: "assets/images/pages/cta-background.jpg",
          title: "Landscaped Enclave Character",
          tag: "Masterplan",
          caption: "Calm, low-density urban edges planned around Tirupati."
        }
      ]
    },
    focus: {
      eyebrow: "OUR FOCUS",
      title: "Explore the possibilities.",
      items: [
        {
          eyebrow: "01",
          icon: "grid",
          title: "Plotted Layouts",
          description: "Site planning and residential plot concepts."
        },
        {
          eyebrow: "02",
          icon: "compass",
          title: "Access & Infrastructure",
          description: "Road access and infrastructure details shared when verified."
        },
        {
          eyebrow: "03",
          icon: "location",
          title: "Plot Enquiries",
          description: "Ask about available sizes, facing options and site visits."
        }
      ]
    }
  },

  houses: {
    hero: {
      eyebrow: "RESIDENTIAL HOUSES · TIRUPATI",
      title: "Homes made for real life.",
      description: "Independent houses, duplex homes and residential construction shaped by everyday needs."
    },
    overview: {
      image: "assets/images/projects/houses/residential-houses.jpg",
      imageAlt: "Contemporary independent residence with warm timber and stone facade",
      caption: "BESPOKE FAMILY HOMES",
      eyebrow: "DESIGNED WITH INTENTION",
      title: "Built around everyday rituals.",
      description: "From morning cross-breezes to quiet pooja corners and practical kitchen storage, we build independent and duplex homes that age gracefully.",
      specs: [
        { icon: "ruler", label: "Proportions", value: "Zero-Waste Floorplates" },
        { icon: "sun", label: "Ventilation", value: "Bright Natural Light" },
        { icon: "layers", label: "Typology", value: "Independent & Duplex" },
        { icon: "shield", label: "Structure", value: "Verified Quality Mix" }
      ],
      buttonText: "Discuss Your Requirements ↗",
      buttonUrl: "pages/contact.html#enquiry"
    },
    gallery: {
      eyebrow: "RESIDENCE GALLERY",
      title: "Thoughtful details at every turn.",
      subtitle: "Hover to pause · Drag or click any centered frame to inspect full-scale views.",
      items: [
        {
          src: "assets/images/projects/houses/residential-houses.jpg",
          title: "Warm Stone & Timber Elevation",
          tag: "Exterior",
          caption: "Deep recessed balconies shielding glass spans from afternoon heat."
        },
        {
          src: "assets/images/pages/about-philosophy.jpg",
          title: "Duplex Staircase Lightwell",
          tag: "Interiors",
          caption: "Warm oak treads and vertical louvers anchoring multilevel living."
        },
        {
          src: "assets/images/projects/sindu-villas/sindu-villas.jpg",
          title: "Elevated Terrace Profile",
          tag: "Exterior",
          caption: "Generous roof-deck extensions for family evenings."
        },
        {
          src: "assets/images/projects/hotels/hotels-suite.jpg",
          title: "Calm Bedroom Craft",
          tag: "Interiors",
          caption: "Tactile wood grain and clean storage lines built for restful sleep."
        },
        {
          src: "assets/images/pages/about-architecture.jpg",
          title: "Verandah & Court Flow",
          tag: "Courtyards",
          caption: "Indoor-outdoor transitions rooted in traditional South Indian comfort."
        }
      ]
    },
    focus: {
      eyebrow: "OUR FOCUS",
      title: "Explore the possibilities.",
      items: [
        {
          eyebrow: "01",
          icon: "pillar",
          title: "Independent Houses",
          description: "Homes planned for individual requirements."
        },
        {
          eyebrow: "02",
          icon: "layers",
          title: "Duplex Residences",
          description: "Flexible, contemporary multilevel living."
        },
        {
          eyebrow: "03",
          icon: "ruler",
          title: "Custom Homes",
          description: "Residential construction enquiries for personal projects."
        }
      ]
    }
  }
};
