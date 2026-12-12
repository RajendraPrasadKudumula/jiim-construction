/**
 * ============================================================================
 * JIM DEVELOPERS — HOME PAGE CONTENT (EASY TO EDIT)
 * ============================================================================
 * HOW TO EDIT THIS FILE:
 * - Change text inside quotes ("...").
 * - To replace an image or video, either overwrite the file inside
 *   assets/images/ or assets/videos/, OR change the file path below.
 * ============================================================================
 */

window.HOME_CONTENT = {
  /* 1. Top Hero Video */
  heroVideo: {
    src: "assets/videos/hero.mp4",
    width: 1280,
    height: 720
  },

  /* 2. Brand Identity Section ("The Signature Wing") */
  brandIdentity: {
    kicker: "JIM DEVELOPERS · OUR BRAND IDENTITY",
    title: "The Signature Wing",
    description: "JIM Developers is built on a bold vision — to create more than structures, to create landmarks that inspire, endure, and define tomorrow.",

    rows: [
      {
        id: "brand-heart-title",
        layout: "image-left",
        type: "single-image",
        image: "assets/images/brand/signature-wing.png",
        imageAlt: "The Signature Wing emblem",
        kicker: "01 / The Signature Wing",
        title: "At the Heart of Our Identity",
        bodyHtml: "At the heart of our identity is The Signature Wing — a powerful symbol of <strong>ambition, elevation, freedom, and limitless possibility.</strong> Like a wing that rises above the ordinary, it represents our relentless pursuit of progress, distinction, and excellence."
      },
      {
        id: "brand-rising-title",
        layout: "image-right",
        type: "single-image",
        image: "assets/images/brand/rising-architecture.png",
        imageAlt: "Rising Architecture emblem",
        kicker: "02 / The Rising Architecture",
        title: "Strength, Innovation & Momentum",
        bodyHtml: "The rising architecture embodies <strong>strength, aspiration, innovation, and forward momentum</strong> — a reflection of our belief that every space should rise with purpose."
      },
      {
        id: "brand-palette-title",
        layout: "image-right",
        type: "palette",
        kicker: "03 / Our Colours",
        title: "The Signature Palette",
        notes: [
          { label: "Green", text: "Prosperity · Trust · Growth · Sustainability" },
          { label: "Gold", text: "Prestige · Success · Excellence · Timeless Value" }
        ],
        tiles: [
          {
            image: "assets/images/brand/brush-green.png",
            width: 195,
            height: 122,
            alt: "Green brushstroke",
            label: "GREEN"
          },
          {
            image: "assets/images/brand/brush-gold.png",
            width: 180,
            height: 122,
            alt: "Gold brushstroke",
            label: "GOLD"
          }
        ]
      },
      {
        id: "brand-spirit-title",
        layout: "image-left",
        type: "spirit",
        kicker: "04 / Our Values",
        title: "The JIM Developer Spirit",
        values: [
          "Bold in Vision.",
          "Precise in Execution.",
          "Timeless in Design.",
          "Unwavering in Excellence."
        ],
        tiles: [
          { image: "assets/images/brand/value-vision.png", width: 91, height: 94, label: "VISION" },
          { image: "assets/images/brand/value-execution.png", width: 92, height: 94, label: "EXECUTION" },
          { image: "assets/images/brand/value-design.png", width: 91, height: 94, label: "DESIGN" },
          { image: "assets/images/brand/value-excellence.png", width: 92, height: 94, label: "EXCELLENCE" }
        ]
      },
      {
        id: "brand-promise-title",
        layout: "image-right",
        type: "promise",
        kicker: "05 / Our Promise",
        title: "Rising with Purpose",
        subtitle: "WE DON'T SIMPLY BUILD BUILDINGS.",
        statements: [
          "We build presence.",
          "We build possibility.",
          "We build legacy."
        ],
        tiles: [
          {
            image: "assets/images/brand/promise-construction.jpg",
            width: 1024,
            height: 1024,
            alt: "Gold construction tower and crane emblem",
            label: "PRECISION CONSTRUCTION"
          },
          {
            image: "assets/images/brand/promise-legacy.jpg",
            width: 1024,
            height: 1024,
            alt: "Gold architectural landmark and foundation emblem",
            label: "ENDURING LEGACY"
          }
        ]
      }
    ],

    signoff: "JIM DEVELOPERS · THE SIGNATURE WING — RISING WITH PURPOSE."
  },

  /* 3. "What We Create" 4-Card Section */
  categoriesSection: {
    eyebrow: "WHAT WE CREATE",
    titleLine1: "Distinctive spaces.",
    titleLine2: "Purposeful living.",
    description: "Explore the different ways we bring thoughtful development to life.",
    items: [
      {
        eyebrow: "JIM DEVELOPERS",
        title: "Hospitality",
        description: "Spaces designed for memorable stays and lasting impressions.",
        image: "assets/images/projects/hospitality.jpg",
        imageAlt: "Hotels & Hospitality",
        url: "pages/hotels.html",
        linkText: "Explore"
      },
      {
        eyebrow: "JIM DEVELOPERS",
        title: "Luxury Villas",
        description: "Considered residences with elevated architectural detail.",
        image: "assets/images/projects/luxury-villas.jpg",
        imageAlt: "Luxury Villas",
        url: "pages/villas.html",
        linkText: "Explore"
      },
      {
        eyebrow: "JIM DEVELOPERS",
        title: "Residential Plots",
        description: "The foundations for tomorrow’s communities.",
        image: "assets/images/projects/residential-plots.jpg",
        imageAlt: "Residential Plots",
        url: "pages/plots.html",
        linkText: "Explore"
      },
      {
        eyebrow: "JIM DEVELOPERS",
        title: "Residential Houses",
        description: "Homes shaped around the way people live.",
        image: "assets/images/projects/residential-houses.jpg",
        imageAlt: "Residential Houses",
        url: "pages/houses.html",
        linkText: "Explore"
      }
    ]
  },

  /* 4. Project Spotlight (Sindu Villas) */
  spotlight: {
    sectionEyebrow: "PROJECT SPOTLIGHT",
    sectionTitle: "A new perspective on living.",
    image: "assets/images/projects/sindu-villas.jpg",
    imageAlt: "Illustrative luxury villa architecture",
    eyebrow: "FEATURED DEVELOPMENT · TIRUPATI",
    title: "Sindu Villas",
    description: "3BHK & 4BHK podium villas thoughtfully planned with elevated living areas, dedicated dining, a pooja room, balconies and more.",
    features: [
      "PODIUM VILLA CONCEPT",
      "EAST & WEST FACING OPTIONS"
    ],
    buttonText: "Discover the Project ↗",
    buttonUrl: "pages/sindu-villas.html"
  },

  /* 5. Our Commitments (Dark Green 6-Tile Grid) */
  commitments: {
    eyebrow: "OUR COMMITMENTS",
    title: "Built around what matters.",
    items: [
      { number: "01", title: "Thoughtful Planning" },
      { number: "02", title: "Quality-Focused Construction" },
      { number: "03", title: "Contemporary Architecture" },
      { number: "04", title: "Customer-Centric Approach" },
      { number: "05", title: "Functional Living Spaces" },
      { number: "06", title: "Long-Term Value" }
    ]
  }
};
