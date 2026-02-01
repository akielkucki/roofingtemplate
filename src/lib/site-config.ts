// Site Configuration - Edit these values to customize the entire website
// All variables defined here are used across every component

export const siteConfig = {
  // Company Information
  company: {
    name: "Summit",
    tagline: "Roofing",
    fullName: "Summit Roofing",
    description:
      "Professional roofing specialists protecting homes and businesses with premium materials and expert craftsmanship.",
    foundedYear: 1999,
    yearsExperience: 25,
    projectsCompleted: 2500,
    fiveStarReviews: 500,
    warrantyYears: 10,
  },

  // Contact Information
  contact: {
    phone: "(555) 123-4567",
    email: "info@summitroofing.com",
    address: {
      street: "1234 Rooftop Drive, Suite 100",
      city: "Denver",
      state: "CO",
      zip: "80202",
      full: "1234 Rooftop Drive, Suite 100, Denver, CO 80202",
    },
    hours: "Mon\u2013Fri: 7AM\u20136PM | Sat: 8AM\u20132PM",
    license: "CO-ROO-2024-12345",
  },

  // Social Media Links
  social: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
    twitter: "#",
  },

  // Navigation Links
  navigation: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],

  // Hero Section
  hero: {
    badge: "#1 Rated Roofing Team",
    headline: "Roofing Excellence, Built to Last",
    description:
      "We provide industry-leading roofing solutions for homeowners who demand excellence. Licensed, insured, and dedicated to perfection.",
    primaryButton: { text: "Get Free Estimate", href: "#contact" },
    secondaryButton: { text: "Call", href: "tel" },
    highlights: ["Fully Insured", "25+ Years Experience", "0% Financing"],
    image: "/roofing-hero.jpg",
  },

  // Services Offered
  services: [
    {
      title: "Residential Roofing",
      description:
        "Complete roof installation and replacement for homes of all sizes. Premium materials, expert craftsmanship.",
      icon: "home",
    },
    {
      title: "Commercial Roofing",
      description:
        "Flat roofs, metal roofing, and TPO systems for commercial properties. Built for durability and performance.",
      icon: "commercial",
    },
    {
      title: "Roof Repair",
      description:
        "Fast, reliable repairs for leaks, storm damage, and wear. We fix it right the first time.",
      icon: "repair",
    },
    {
      title: "Roof Inspection",
      description:
        "Comprehensive inspections with detailed reports. Know your roof's condition before problems arise.",
      icon: "inspection",
    },
    {
      title: "Emergency Services",
      description:
        "24/7 emergency response for storm damage, leaks, and urgent repairs. We're here when you need us.",
      icon: "emergency",
    },
    {
      title: "Gutters & Drainage",
      description:
        "Seamless gutter installation, repair, and maintenance to protect your property from water damage.",
      icon: "gutters",
    },
  ],

  // About / Why Choose Us
  about: {
    title: "Why Choose Summit Roofing",
    subtitle:
      "With over 25 years in the industry, we deliver unmatched quality, reliability, and value on every project.",
    paragraphs: [
      "At Summit Roofing, we believe every property deserves a roof built to last. Our team combines decades of hands-on experience with the latest techniques and premium materials to deliver results that exceed expectations.",
      "From the first inspection to the final cleanup, we handle every detail with care. Our commitment to transparency, fair pricing, and outstanding craftsmanship has earned us the trust of thousands of homeowners and businesses across Denver.",
    ],
    features: [
      {
        title: "Licensed & Insured",
        description:
          "Fully licensed, bonded, and insured for your complete protection.",
        icon: "shield",
      },
      {
        title: "Certified Professionals",
        description:
          "GAF Master Elite and CertainTeed SELECT certified contractors.",
        icon: "award",
      },
      {
        title: "Timely Completion",
        description:
          "We respect your schedule with on-time project delivery, every time.",
        icon: "clock",
      },
      {
        title: "Dedicated Team",
        description:
          "Experienced crew of 50+ roofing professionals ready to serve you.",
        icon: "users",
      },
    ],
  },

  // Portfolio Projects
  portfolio: [
    {
      title: "Modern Colonial Reroof",
      category: "Residential",
      image: "/portfolio/residential-1.jpg",
      description:
        "Complete tear-off and installation of architectural shingles.",
    },
    {
      title: "Downtown Office Complex",
      category: "Commercial",
      image: "/portfolio/commercial-1.jpg",
      description: "10,000 sq ft TPO membrane installation.",
    },
    {
      title: "Historic Home Restoration",
      category: "Residential",
      image: "/portfolio/residential-2.jpg",
      description: "Slate roof restoration preserving original character.",
    },
    {
      title: "Industrial Warehouse",
      category: "Commercial",
      image: "/portfolio/commercial-2.jpg",
      description: "Metal roof replacement with insulation upgrade.",
    },
    {
      title: "Luxury Estate",
      category: "Residential",
      image: "/portfolio/residential-3.jpg",
      description: "Custom copper accent roofing with premium materials.",
    },
    {
      title: "Retail Strip Mall",
      category: "Commercial",
      image: "/portfolio/commercial-3.jpg",
      description: "Multi-unit flat roof repair and waterproofing.",
    },
  ],

  // Testimonials
  testimonials: [
    {
      name: "John Anderson",
      role: "Homeowner",
      quote:
        "Summit Roofing replaced our entire roof in just two days. The quality of work was outstanding, and the crew was professional from start to finish.",
      rating: 5,
    },
    {
      name: "Sarah Mitchell",
      role: "Property Manager",
      quote:
        "We've used Summit for all our commercial properties. Their attention to detail and reliability is unmatched in the industry.",
      rating: 5,
    },
    {
      name: "Robert Chen",
      role: "Homeowner",
      quote:
        "After storm damage, Summit was here within hours. They handled the insurance claim and had our roof repaired in no time. Highly recommend.",
      rating: 5,
    },
    {
      name: "Maria Gonzalez",
      role: "Business Owner",
      quote:
        "The flat roof on our warehouse had been leaking for months. Summit diagnosed the issue and fixed it permanently. No more leaks.",
      rating: 5,
    },
    {
      name: "David Park",
      role: "Homeowner",
      quote:
        "Fair pricing, excellent communication, and a roof that looks amazing. Summit exceeded our expectations on every level.",
      rating: 5,
    },
    {
      name: "Lisa Thompson",
      role: "Real Estate Agent",
      quote:
        "I recommend Summit to all my clients. Their inspection reports are thorough, and their work consistently adds value to properties.",
      rating: 5,
    },
  ],

  // CTA Section
  cta: {
    headline: "Ready to Get Started?",
    subheadline:
      "Contact us today for a free, no-obligation estimate. Let us show you why thousands trust Summit Roofing with their roofing needs.",
    buttonText: "Schedule Estimate",
    buttonLink: "#contact",
  },

  // Footer
  footer: {
    tagline:
      "Professional roofing services you can trust. Protecting homes and businesses with quality craftsmanship for over 25 years.",
    copyright: `\u00a9 ${new Date().getFullYear()} Summit Roofing. All rights reserved.`,
    certifications: ["Licensed & Insured", "GAF Master Elite", "EPA Lead-Safe"],
  },
} as const;

// Type exports for components that need them
export type SiteConfig = typeof siteConfig;
export type ServiceItem = SiteConfig["services"][number];
export type PortfolioItem = SiteConfig["portfolio"][number];
export type TestimonialItem = SiteConfig["testimonials"][number];
export type FeatureItem = SiteConfig["about"]["features"][number];
export type NavItem = SiteConfig["navigation"][number];
