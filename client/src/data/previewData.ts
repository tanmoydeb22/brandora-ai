import type { CampaignContent, CampaignSectionKey } from "@/types";

/**
 * ============================================================================
 * PUBLIC LANDING PAGE SHOWCASE DATA & CAMPAIGN SECTION DEFINITIONS
 * Used for Landing Page visual mockups, Use Cases gallery, and section labels.
 * ============================================================================
 */

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function createStudioSvg(
  bgStart: string,
  bgEnd: string,
  glowColor: string,
  accentStart: string,
  accentEnd: string,
  label: string,
  sublabel: string,
  shape: "dress" | "serum" | "coffee" | "earbuds" | "ceramic" | "candle"
): string {
  const artwork: Record<typeof shape, string> = {
    dress: `
      <!-- Studio pedestal & floor shadow -->
      <ellipse cx="320" cy="286" rx="110" ry="16" fill="#0B0914" opacity="0.55"/>
      <!-- Minimalist boutique hanger -->
      <path d="M320 52 C320 44 328 42 328 49 C328 54 320 56 320 62" fill="none" stroke="#E9E6F1" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M276 82 L320 62 L364 82" fill="none" stroke="#E9E6F1" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Jamdani Midi Dress silhouette -->
      <path d="M292 80 L306 86 Q320 96 334 86 L348 80 L360 118 L345 148 L392 268 C362 280 342 280 320 274 C298 280 278 280 248 268 L295 148 L280 118 Z" fill="url(#accentGrad)"/>
      <!-- Waist cinch & vertical drape folds -->
      <path d="M295 148 Q320 156 345 148" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="2.5"/>
      <path d="M310 154 L292 272 M320 155 L320 274 M330 154 L348 272" stroke="#171329" stroke-opacity="0.2" stroke-width="2"/>
      <!-- Woven Jamdani diamond motifs -->
      <polygon points="320,178 327,187 320,196 313,187" fill="none" stroke="#FFFFFF" stroke-opacity="0.65" stroke-width="1.6"/>
      <polygon points="296,214 302,222 296,230 290,222" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="1.5"/>
      <polygon points="344,214 350,222 344,230 338,222" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="1.5"/>
      <polygon points="320,234 326,242 320,250 314,242" fill="none" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="1.5"/>
      <!-- Subtle hem border -->
      <path d="M254 256 C284 268 356 268 386 256" fill="none" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="5 4"/>`,

    serum: `
      <!-- Stone plinth -->
      <ellipse cx="320" cy="278" rx="95" ry="15" fill="#0B0914" opacity="0.6"/>
      <rect x="255" y="258" width="130" height="20" rx="10" fill="#FFFFFF" opacity="0.08" stroke="#FFFFFF" stroke-opacity="0.14"/>
      <!-- Botanical leaf accent behind bottle -->
      <path d="M362 248 C398 228 416 190 404 156 C378 168 358 202 356 248 Z" fill="#8B5CF6" opacity="0.28"/>
      <path d="M362 248 C382 214 394 186 404 156" stroke="#C4B5FD" stroke-opacity="0.45" stroke-width="1.5" fill="none"/>
      <!-- Frosted glass dropper bottle -->
      <rect x="282" y="138" width="76" height="122" rx="18" fill="url(#accentGrad)" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="1.5"/>
      <!-- Glass vertical highlight -->
      <rect x="292" y="148" width="10" height="100" rx="5" fill="#FFFFFF" opacity="0.22"/>
      <!-- Minimalist bottle label -->
      <rect x="293" y="176" width="54" height="58" rx="6" fill="#FFFFFF" opacity="0.16"/>
      <line x1="304" y1="196" x2="336" y2="196" stroke="#FFFFFF" stroke-opacity="0.75" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="309" y1="208" x2="331" y2="208" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round"/>
      <circle cx="320" cy="221" r="4" fill="#FFFFFF" opacity="0.65"/>
      <!-- Collar & rubber pipette dropper -->
      <rect x="301" y="112" width="38" height="28" rx="6" fill="#F8F7FC" opacity="0.92"/>
      <rect x="309" y="76" width="22" height="38" rx="11" fill="#2A2545" stroke="#FFFFFF" stroke-opacity="0.25"/>
      <!-- Soft serum dew droplets -->
      <circle cx="256" cy="238" r="6" fill="#C4B5FD" opacity="0.45"/>
      <circle cx="242" cy="248" r="3.5" fill="#D946EF" opacity="0.5"/>`,

    coffee: `
      <!-- Surface shadow -->
      <ellipse cx="320" cy="278" rx="118" ry="15" fill="#0B0914" opacity="0.6"/>
      <!-- Stand-up artisan craft coffee pouch -->
      <path d="M266 84 L374 84 L384 264 C384 270 378 274 370 274 L270 274 C262 274 256 270 256 264 Z" fill="url(#accentGrad)" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="1.5"/>
      <!-- Top heat-seal crimp -->
      <line x1="264" y1="102" x2="376" y2="102" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="2"/>
      <!-- Degassing valve -->
      <circle cx="320" cy="120" r="5" fill="#171329" fill-opacity="0.45" stroke="#FFFFFF" stroke-opacity="0.4"/>
      <!-- Center artisan label badge -->
      <rect x="276" y="142" width="88" height="94" rx="10" fill="#171329" fill-opacity="0.42" stroke="#FFFFFF" stroke-opacity="0.2"/>
      <circle cx="320" cy="180" r="22" fill="#FFFFFF" opacity="0.16"/>
      <ellipse cx="320" cy="180" rx="11" ry="15" fill="#FFF8EB" opacity="0.92" transform="rotate(-18 320 180)"/>
      <path d="M316 167 Q322 180 324 193" stroke="#332347" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <line x1="296" y1="214" x2="344" y2="214" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="304" y1="224" x2="336" y2="224" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="1.8" stroke-linecap="round"/>
      <!-- Scattered roasted coffee beans -->
      <ellipse cx="232" cy="264" rx="11" ry="7" fill="#5C3D2E" stroke="#F59E0B" stroke-opacity="0.35" transform="rotate(-24 232 264)"/>
      <ellipse cx="408" cy="260" rx="12" ry="7.5" fill="#5C3D2E" stroke="#F59E0B" stroke-opacity="0.35" transform="rotate(20 408 260)"/>
      <ellipse cx="426" cy="272" rx="9" ry="5.5" fill="#472E22" transform="rotate(-12 426 272)"/>`,

    earbuds: `
      <!-- Subtle acoustic aura rings -->
      <circle cx="320" cy="176" r="112" fill="none" stroke="#635BFF" stroke-opacity="0.18" stroke-width="1.5"/>
      <circle cx="320" cy="176" r="84" fill="none" stroke="#8B5CF6" stroke-opacity="0.24" stroke-width="1.5"/>
      <!-- Surface shadow -->
      <ellipse cx="320" cy="274" rx="96" ry="14" fill="#08070F" opacity="0.65"/>
      <!-- Charging case lid (open) -->
      <path d="M262 146 C262 96 378 96 378 146 Z" fill="#231D3D" stroke="#FFFFFF" stroke-opacity="0.2" stroke-width="1.5"/>
      <!-- Charging case lower body -->
      <rect x="256" y="146" width="128" height="114" rx="36" fill="url(#accentGrad)" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="1.5"/>
      <line x1="258" y1="158" x2="382" y2="158" stroke="#11101C" stroke-opacity="0.35" stroke-width="2.5"/>
      <!-- Status LED -->
      <circle cx="320" cy="196" r="4.5" fill="#16A34A"/>
      <circle cx="320" cy="196" r="9" fill="#16A34A" opacity="0.25"/>
      <!-- Left & Right earbuds peeking from case -->
      <rect x="284" y="114" width="22" height="44" rx="11" fill="#F8F7FC"/>
      <circle cx="295" cy="126" r="9" fill="#FFFFFF" stroke="#635BFF" stroke-opacity="0.25"/>
      <rect x="334" y="114" width="22" height="44" rx="11" fill="#F8F7FC"/>
      <circle cx="345" cy="126" r="9" fill="#FFFFFF" stroke="#635BFF" stroke-opacity="0.25"/>
      <!-- Gloss reflection -->
      <path d="M274 176 Q274 236 300 244" fill="none" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="3" stroke-linecap="round"/>`,

    ceramic: `
      <!-- Linen coaster & shadow -->
      <ellipse cx="316" cy="274" rx="108" ry="15" fill="#0B0914" opacity="0.58"/>
      <ellipse cx="316" cy="264" rx="84" ry="11" fill="#FFFFFF" opacity="0.1"/>
      <!-- Gentle steam wisps -->
      <path d="M296 96 C290 82 302 72 296 58" fill="none" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M320 90 C314 74 326 64 320 48" fill="none" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M344 96 C338 82 350 72 344 58" fill="none" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Handle -->
      <path d="M372 146 C414 146 414 222 366 226" fill="none" stroke="#E9E6F1" stroke-width="13" stroke-linecap="round"/>
      <path d="M372 146 C414 146 414 222 366 226" fill="none" stroke="url(#accentGrad)" stroke-width="9" stroke-linecap="round"/>
      <!-- Ceramic mug body -->
      <path d="M262 122 L374 122 L366 244 C364 260 344 268 318 268 C292 268 272 260 270 244 Z" fill="url(#accentGrad)" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="1.5"/>
      <!-- Glaze rim & organic drip band -->
      <ellipse cx="318" cy="122" rx="56" ry="13" fill="#2A2146" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="1.5"/>
      <path d="M264 144 Q282 158 300 146 Q318 162 338 148 Q356 158 372 144" fill="none" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="3" stroke-linecap="round"/>
      <!-- Artisan speckle dots -->
      <circle cx="294" cy="196" r="2" fill="#FFFFFF" opacity="0.45"/>
      <circle cx="336" cy="212" r="1.8" fill="#FFFFFF" opacity="0.4"/>
      <circle cx="312" cy="232" r="2.2" fill="#FFFFFF" opacity="0.35"/>`,

    candle: `
      <!-- Warm candlelight radial halo -->
      <circle cx="320" cy="108" r="72" fill="#F59E0B" opacity="0.18"/>
      <circle cx="320" cy="108" r="36" fill="#F59E0B" opacity="0.26"/>
      <!-- Surface shadow -->
      <ellipse cx="320" cy="276" rx="104" ry="14" fill="#0B0914" opacity="0.6"/>
      <!-- Flame & wick -->
      <line x1="320" y1="132" x2="320" y2="148" stroke="#E9E6F1" stroke-width="2.5"/>
      <path d="M320 82 C335 104 333 126 320 134 C307 126 305 104 320 82 Z" fill="#F59E0B"/>
      <path d="M320 98 C327 110 326 123 320 128 C314 123 313 110 320 98 Z" fill="#FEF3C7"/>
      <!-- Smoked-violet glass candle vessel -->
      <rect x="266" y="146" width="108" height="124" rx="18" fill="url(#accentGrad)" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="1.5"/>
      <ellipse cx="320" cy="148" rx="52" ry="10" fill="#FFF8EB" opacity="0.22"/>
      <!-- Glass sheen -->
      <rect x="276" y="158" width="10" height="98" rx="5" fill="#FFFFFF" opacity="0.2"/>
      <!-- Editorial candle label -->
      <rect x="284" y="182" width="72" height="60" rx="8" fill="#171329" fill-opacity="0.45" stroke="#FFFFFF" stroke-opacity="0.22"/>
      <line x1="298" y1="204" x2="342" y2="204" stroke="#FFFFFF" stroke-opacity="0.82" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="306" y1="216" x2="334" y2="216" stroke="#F0ABFC" stroke-opacity="0.7" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="320" cy="229" r="3" fill="#F59E0B" opacity="0.85"/>
      <!-- Subtle jasmine petals beside jar -->
      <circle cx="242" cy="260" r="6" fill="#FFFFFF" opacity="0.65"/>
      <circle cx="252" cy="266" r="5" fill="#FFFFFF" opacity="0.5"/>
      <circle cx="394" cy="262" r="5.5" fill="#FFFFFF" opacity="0.6"/>`,
  };

  const safeLabel = escapeXml(label);
  const safeSublabel = escapeXml(sublabel);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bgStart}"/>
        <stop offset="100%" stop-color="${bgEnd}"/>
      </linearGradient>
      <radialGradient id="spotGrad" cx="50%" cy="46%" r="52%">
        <stop offset="0%" stop-color="${glowColor}" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="${bgEnd}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${accentStart}"/>
        <stop offset="100%" stop-color="${accentEnd}"/>
      </linearGradient>
    </defs>
    <rect width="640" height="360" fill="url(#bgGrad)"/>
    <rect width="640" height="360" fill="url(#spotGrad)"/>
    <!-- Subtle architectural grid lines -->
    <path d="M0 300 H640 M0 240 H640" stroke="#FFFFFF" stroke-opacity="0.04" stroke-width="1"/>
    ${artwork[shape]}
    <text x="28" y="324" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="16" font-weight="600" opacity="0.94">${safeLabel}</text>
    <text x="28" y="344" fill="#C4BFE0" font-family="Inter, sans-serif" font-size="12" opacity="0.82">${safeSublabel}</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const PREVIEW_IMAGES = {
  jamdaniDress: createStudioSvg(
    "#171329",
    "#281C4D",
    "#D946EF",
    "#D946EF",
    "#8B5CF6",
    "Dhakai Jamdani Midi Dress",
    "Handloom Pastel Violet Edition",
    "dress"
  ),
  rosehipSerum: createStudioSvg(
    "#11101C",
    "#221A42",
    "#635BFF",
    "#635BFF",
    "#8B5CF6",
    "Botanical Glow Serum",
    "Lightweight Daily Hydration (30ml)",
    "serum"
  ),
  hillCoffee: createStudioSvg(
    "#1B1429",
    "#302145",
    "#F59E0B",
    "#F59E0B",
    "#B45309",
    "Bandarban Arabica Roast",
    "Small-Batch Whole Bean (250g)",
    "coffee"
  ),
  earbuds: createStudioSvg(
    "#11101C",
    "#1B203B",
    "#635BFF",
    "#635BFF",
    "#4F46E5",
    "AuraPods Studio Mini",
    "Compact Everyday Wireless Audio",
    "earbuds"
  ),
  ceramicMug: createStudioSvg(
    "#171329",
    "#2C1E3E",
    "#8B5CF6",
    "#8B5CF6",
    "#635BFF",
    "Artisan Glazed Ceramic Mug",
    "Handcrafted Studio Pottery",
    "ceramic"
  ),
  soyCandle: createStudioSvg(
    "#171329",
    "#27193B",
    "#D946EF",
    "#C026D3",
    "#7C3AED",
    "Jasmine & Sandalwood Candle",
    "Hand-Poured Botanical Soy Wax",
    "candle"
  ),
};

export const ALL_CAMPAIGN_SECTIONS: Array<{
  key: CampaignSectionKey;
  label: string;
  group: "Core" | "Social & Ads" | "Creative & Strategy";
}> = [
  { key: "campaignTitle", label: "Campaign Title", group: "Core" },
  { key: "objective", label: "Campaign Objective", group: "Core" },
  { key: "productSummary", label: "Product Summary", group: "Core" },
  { key: "tagline", label: "Marketing Tagline", group: "Core" },
  { key: "callToAction", label: "Call to Action (CTA)", group: "Core" },
  { key: "headlines", label: "Marketing Headlines", group: "Social & Ads" },
  { key: "hooks", label: "Advertising Hooks", group: "Social & Ads" },
  { key: "facebookAdCopy", label: "Facebook Ad Copy", group: "Social & Ads" },
  { key: "instagramCaption", label: "Instagram Caption", group: "Social & Ads" },
  { key: "shortCaption", label: "Short Promotional Caption", group: "Social & Ads" },
  { key: "productDescription", label: "Product Description", group: "Core" },
  { key: "hashtags", label: "Hashtags", group: "Social & Ads" },
  { key: "creativeBrief", label: "Creative Brief", group: "Creative & Strategy" },
  { key: "visualDirection", label: "Visual Design Direction", group: "Creative & Strategy" },
  { key: "audienceSuggestions", label: "Audience Suggestions", group: "Creative & Strategy" },
  { key: "videoAdScript", label: "Video Ad Script", group: "Creative & Strategy" },
];

export const PREVIEW_CAMPAIGN_CONTENT: CampaignContent = {
  campaignTitle: "Soft Heritage, Effortless Grace — Pastel Jamdani Launch",
  objective: "Sales Conversion",
  productSummary:
    "A modern lavender-violet handloom Jamdani midi dress by Noor & Loom Studio combining artisanal woven motifs with everyday wearable comfort at ৳3,450.",
  headlines: [
    "ঐতিহ্যের ছোঁয়ায় আধুনিক এলিগেন্স — Pastel Jamdani Midi",
    "Effortless Festive Grace, Tailored for All-Day Comfort",
    "Your New Favorite Pastel Handloom Silhouette Is Here",
  ],
  hooks: [
    "Festive outfit খুঁজছেন যা একসাথে আরামদায়ক আর ইউনিক?",
    "Tired of heavy festive dresses you can only wear once? Meet breathable Jamdani.",
    "One pastel handloom dress — styled for brunch, dawat, and golden-hour photos.",
  ],
  facebookAdCopy:
    "ঐতিহ্যবাহী জামদানি বুনন এখন আধুনিক মিডি সিলুয়েটে! ✨\n\nNoor & Loom Studio-র নতুন Pastel Violet Handloom Jamdani Midi Dress তৈরি করা হয়েছে আরামদায়ক কটন-ব্লেন্ড উইভ এবং সফট ইনার লাইনিং দিয়ে — যাতে সারাদিনের উৎসব বা আড্ডায় আপনি থাকেন একেবারে স্বাচ্ছন্দ্যে।\n\n• Price: ৳3,450\n• Sizes: S, M, L, XL\n• Delivery: Inside Dhaka 48 hrs | Nationwide 3–5 days\n\nআপনার সাইজ রিজার্ভ করতে এখনই আমাদের পেজে ইনবক্স করুন অথবা কমেন্টে 'JAMDANI' লিখুন।",
  instagramCaption:
    "Soft pastel tones meet timeless handloom craft. 💜\n\nDesigned for sunlit gatherings and effortless movement, our Pastel Violet Jamdani Midi brings heritage weaving into your everyday wardrobe.\n\nPrice: ৳3,450 | Sizes S–XL\nDM us to reserve your size before this small-batch drop sells out.",
  shortCaption:
    "Timeless Jamdani weave, modern pastel silhouette. 💜 ৳3,450 | Sizes S–XL. Inbox to order now!",
  productDescription:
    "Elevate your festive and semi-formal wardrobe with the Pastel Violet Handloom Jamdani Midi Dress from Noor & Loom Studio. Crafted in a breathable cotton-blend weave with delicate woven floral motifs and a soft inner lining, this dress delivers graceful movement and dependable comfort from morning events to evening gatherings.",
  tagline: "Heritage Woven for Today.",
  callToAction: "Inbox us your size now to reserve yours — fast nationwide delivery!",
  creativeBrief:
    "Position Noor & Loom Studio's Pastel Violet Jamdani Midi as the go-to modern heritage piece for young Bangladeshi women. Contrast airy natural light with delicate close-ups of the woven motif to reinforce craftsmanship without overstated claims.",
  visualDirection:
    "Shoot in warm late-afternoon natural light against a cream stone or minimalist indoor backdrop. Include 1 full-length movement shot, 1 macro shot of the pastel weave, and 1 lifestyle flat-lay paired with pearl studs and neutral sandals.",
  hashtags: [
    "#NoorAndLoom",
    "#JamdaniMidi",
    "#BangladeshiFashion",
    "#HandloomStyle",
    "#DhakaBoutique",
    "#PastelFestiveWear",
    "#ModernHeritage",
  ],
  audienceSuggestions: [
    "Women 20–36 in Dhaka, Chattogram, and Sylhet interested in boutique fashion & handloom wear",
    "Engaged Facebook & Instagram shoppers following local designer studios and festive lookbooks",
    "Custom retargeting audience of page engagers from the last 30 days",
  ],
  videoAdScript:
    "[0–3s | Hook] Close-up slow pan over pastel violet woven Jamdani texture. On-screen text: 'Festive look, zero heaviness.'\n[3–8s | Reveal] Model steps into sunlit courtyard wearing the midi dress, turning gently to show drape and movement.\n[8–12s | Details] Split-screen callouts: Breathable handloom weave • Soft inner lining • Sizes S–XL • ৳3,450.\n[12–15s | CTA] Smile to camera with Noor & Loom Studio logo overlay: 'Inbox us to order today!'",
};

export const LANDING_USE_CASES = [
  {
    title: "Fashion & Boutique Brands",
    category: "Fashion",
    description:
      "Turn new clothing drops into bilingual Facebook ads, lookbook captions, and Reels scripts that preserve your signature aesthetic.",
    image: PREVIEW_IMAGES.jamdaniDress,
    sampleTag: "Bilingual Bangla + English",
  },
  {
    title: "Skincare & Cosmetics",
    category: "Skincare",
    description:
      "Write clean, trustworthy routine guides and product descriptions without making unsupported ingredient or medical claims.",
    image: PREVIEW_IMAGES.rosehipSerum,
    sampleTag: "Fact-Safe Copy",
  },
  {
    title: "Food & Artisanal Roasters",
    category: "Food",
    description:
      "Launch seasonal combos, bakery boxes, and specialty coffee batches with appetizing hooks and clear ordering CTAs.",
    image: PREVIEW_IMAGES.hillCoffee,
    sampleTag: "Seasonal Promos",
  },
  {
    title: "Electronics & Gadgets",
    category: "Electronics",
    description:
      "Translate technical product details into clear buyer benefits, crisp ad headlines, and short-form unboxing scripts.",
    image: PREVIEW_IMAGES.earbuds,
    sampleTag: "Conversion Copy",
  },
  {
    title: "Handmade & Craft Studios",
    category: "Handmade Products",
    description:
      "Tell the story behind handcrafted ceramics, jewelry, and gift boxes with warm editorial copy and cohesive visual briefs.",
    image: PREVIEW_IMAGES.ceramicMug,
    sampleTag: "Brand Storytelling",
  },
  {
    title: "Home & Lifestyle Brands",
    category: "Lifestyle",
    description:
      "Build consistent multi-platform campaigns for candles, decor, and everyday essentials across Instagram, Facebook, and TikTok.",
    image: PREVIEW_IMAGES.soyCandle,
    sampleTag: "Multi-Platform",
  },
];
