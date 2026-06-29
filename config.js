const CONFIG = {
  businessName: "Basundhara Haveli",
  tagline: "Specialty Coffee & Heritage Organic Dining",
  phone: "+91 85111 26129",
  phoneRaw: "+918511126129",
  whatsapp: "918511126129",
  email: "basundharahaveli@gmail.com",
  address: "Opposite Tractor India Ltd, Kharagpur Bypass, NH16, Changual, Kharagpur, Paschim Medinipur, West Bengal - 721301",
  googleMapsLink: "https://www.google.com/maps/place/Basundhara+Haveli/@22.3137964,87.3971482,17z",
  googleReviewLink: "https://search.google.com/local/writereview?placeid=ChIJy5vJ_1bW4DgRk3GZ7b8N4_s",
  rating: "4.0",
  totalReviews: "1,500+",
  theme: {
    primaryColor: "#2F4335",
    secondaryColor: "#DFD5C6",
    accentColor: "#5A3E2B",
    backgroundDark: "#1C1C1C",
    backgroundLight: "#FAF8F5",
    surfaceLight: "#F5EFE6"
  },
  // Decoupled reusable review config
  REVIEW_CONFIG: {
    businessName: "Basundhara Haveli",
    googleReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJy5vJ_1bW4DgRk3GZ7b8N4_s",
    ownerWhatsapp: "918511126129",
    ownerEmail: "basundharahaveli@gmail.com",
    brandColor: "#2F4335",
    logo: "", // Text or URL
    backupApiUrl: "" // Optional CRM webhook endpoint
  }
};

// Export for browser use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
} else {
  window.CONFIG = CONFIG;
}
