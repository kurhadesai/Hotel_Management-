// Each config entry fully describes one manageable content type:
// - resource: key into services/resourceService.js `resources`
// - fields: form/table field definitions
// - imageFields: which fields are file uploads
// Adding a new manageable entity only requires adding an entry here.

export const crudConfigs = {
  sliders: {
    title: "Home Slider",
    resource: "sliders",
    itemLabel: (item) => item.heading,
    fields: [
      { name: "heading", label: "Heading", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "image", label: "Slider Image", type: "image" },
    ],
  },
  "home-about": {
    title: "Home – About Section",
    resource: "homeAbout",
    itemLabel: (item) => item.heading,
    fields: [
      { name: "heading", label: "Heading", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "image1", label: "Image 1", type: "image" },
      { name: "image2", label: "Image 2", type: "image" },
    ],
  },
  services: {
    title: "Home Services",
    resource: "services",
    itemLabel: (item) => item.heading,
    fields: [
      { name: "heading", label: "Heading", type: "text", required: true },
      { name: "details", label: "Details", type: "textarea" },
      { name: "image", label: "Icon / Image", type: "image" },
    ],
  },
  rooms: {
    title: "Rooms",
    resource: "rooms",
    itemLabel: (item) => item.heading,
    fields: [
      { name: "heading", label: "Room Name", type: "text", required: true },
      { name: "price", label: "Price (per night)", type: "text", required: true },
      { name: "size", label: "Size", type: "text" },
      { name: "capacity", label: "Capacity", type: "text" },
      { name: "bed", label: "Bed Type", type: "text" },
      { name: "services", label: "Included Services", type: "textarea" },
      { name: "image", label: "Room Image", type: "image" },
    ],
  },
  testimonials: {
    title: "Testimonials",
    resource: "testimonials",
    itemLabel: (item) => item.heading,
    fields: [
      { name: "heading", label: "Guest Name / Heading", type: "text", required: true },
      { name: "details", label: "Testimonial", type: "textarea" },
    ],
  },
  "blog-events": {
    title: "Blog & Events",
    resource: "blogEvents",
    itemLabel: (item) => item.title,
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "heading", label: "Heading / Subtitle", type: "text" },
      { name: "date", label: "Date", type: "date" },
      { name: "image", label: "Cover Image", type: "image" },
    ],
  },
  "about-us": {
    title: "About Page – Intro",
    resource: "aboutUs",
    itemLabel: (item) => item.heading,
    fields: [
      { name: "heading", label: "Heading", type: "text", required: true },
      { name: "details", label: "Details", type: "textarea" },
    ],
  },
  "about-services": {
    title: "About Page – Services List",
    resource: "aboutServices",
    itemLabel: (item) => item.heading,
    fields: [{ name: "heading", label: "Service Name", type: "text", required: true }],
  },
  restaurants: {
    title: "Restaurant & Dining",
    resource: "restaurants",
    itemLabel: (item) => item.heading,
    fields: [
      { name: "heading", label: "Heading", type: "text", required: true },
      { name: "image", label: "Image", type: "image" },
    ],
  },
  videos: {
    title: "Promo Videos",
    resource: "videos",
    itemLabel: (item) => item.title,
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "details", label: "Details", type: "textarea" },
      { name: "link", label: "Video Link (YouTube URL)", type: "text" },
      { name: "image", label: "Thumbnail", type: "image" },
    ],
  },
  gallery: {
    title: "Gallery",
    resource: "gallery",
    itemLabel: (item) => item.heading,
    fields: [
      { name: "heading", label: "Heading", type: "text", required: true },
      { name: "image", label: "Image", type: "image" },
    ],
  },
  "contact-info": {
    title: "Hotel Contact Info",
    resource: "info",
    itemLabel: (item) => item.email,
    singleton: true,
    fields: [
      { name: "details", label: "About / Details", type: "textarea" },
      { name: "address", label: "Address", type: "textarea", required: true },
      { name: "mobile", label: "Mobile", type: "text", required: true },
      { name: "email", label: "Email", type: "text", required: true },
    ],
  },
  map: {
    title: "Map Embed",
    resource: "map",
    itemLabel: () => "Google Maps Embed",
    singleton: true,
    fields: [{ name: "link", label: "Google Maps Embed URL", type: "textarea", required: true }],
  },
};

// Sidebar grouping for the admin layout
export const adminNavGroups = [
  {
    title: "Home Page",
    items: [
      { slug: "sliders", title: "Slider" },
      { slug: "home-about", title: "About Section" },
      { slug: "services", title: "Services" },
      { slug: "testimonials", title: "Testimonials" },
    ],
  },
  {
    title: "Rooms & Dining",
    items: [
      { slug: "rooms", title: "Rooms" },
      { slug: "restaurants", title: "Restaurant" },
    ],
  },
  {
    title: "About Page",
    items: [
      { slug: "about-us", title: "Intro" },
      { slug: "about-services", title: "Services List" },
      { slug: "videos", title: "Videos" },
      { slug: "gallery", title: "Gallery" },
    ],
  },
  {
    title: "Blog",
    items: [{ slug: "blog-events", title: "Blog & Events" }],
  },
  {
    title: "Site Settings",
    items: [
      { slug: "contact-info", title: "Contact Info" },
      { slug: "map", title: "Map" },
    ],
  },
];
