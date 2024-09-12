const OTT_PLANS = [
  {
    id: "netflix-4k",
    name: "Netflix Ultra HD (4K)",
    category: "video",
    popular: true,
    prices: { monthly: 149, quarterly: 399, yearly: 1399 },
    features: ["1 Private PIN-Locked Profile", "4K UHD + HDR", "Works on TV, Laptop & Phone"]
  },
  {
    id: "prime-video",
    name: "Amazon Prime Video",
    category: "video",
    popular: false,
    prices: { monthly: 79, quarterly: 199, yearly: 649 },
    features: ["Full HD Streaming", "2 Devices Supported", "Instant Activation"]
  },
  {
    id: "hotstar-super",
    name: "Disney+ Hotstar Super",
    category: "video",
    popular: false,
    prices: { monthly: 99, quarterly: 249, yearly: 799 },
    features: ["Live Sports & Movies", "2 Screens", "Ad-Free Originals"]
  },
  {
    id: "sonyliv",
    name: "SonyLIV Premium",
    category: "video",
    popular: false,
    prices: { monthly: 89, quarterly: 229, yearly: 699 },
    features: ["Live Cricket & UCL", "Full HD 1080p", "2 Devices"]
  },
  {
    id: "spotify-ind",
    name: "Spotify Premium",
    category: "music",
    popular: true,
    prices: { monthly: 59, quarterly: 159, yearly: 499 },
    features: ["Ad-Free Music", "Offline Downloads", "On Your Own Account"]
  },
  {
    id: "yt-premium",
    name: "YouTube Premium + Music",
    category: "music",
    popular: false,
    prices: { monthly: 69, quarterly: 179, yearly: 549 },
    features: ["Ad-Free YouTube", "Background Play", "YouTube Music Included"]
  },
  {
    id: "binge-combo",
    name: "Binge Combo (Netflix + Prime)",
    category: "bundle",
    popular: true,
    prices: { monthly: 199, quarterly: 549, yearly: 1899 },
    features: ["Netflix 4K + Prime Video", "Private Profiles", "Priority Replacement Support"]
  },
  {
    id: "student-mega",
    name: "Student All-in-One Pack",
    category: "bundle",
    popular: false,
    prices: { monthly: 249, quarterly: 699, yearly: 2399 },
    features: ["Netflix + Prime + Spotify", "3 Months Warranty", "24/7 WhatsApp Help"]
  }
];

const OTT_FAQS = [
  {
    q: "How fast is activation after payment?",
    a: "Most orders are activated within 5 to 15 minutes via WhatsApp."
  },
  {
    q: "Do I get a warranty for the full plan duration?",
    a: "Yes, every plan includes full-term replacement support if any login issue occurs."
  },
  {
    q: "Can I use Spotify or YouTube Premium on my own email?",
    a: "Yes, music plans are activated via invite on your personal account."
  }
];
