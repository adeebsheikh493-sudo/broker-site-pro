/* ==========================================================
   config.js  -  THE ONLY FILE YOU EDIT FOR A NEW CLIENT
   Change the values on the right of each colon. Keep quotes/commas.
   Text fields that show on the page can be written two ways:
     "Plain text"                    -> used for English and Hindi
     { en: "English", hi: "हिन्दी" }  -> one text per language
   Everything below is FICTIONAL demo content (Marwar Estates, Jodhpur).
   Also edit <title> and the meta tags at the top of index.html.
   ========================================================== */
window.SITE = {

  /* ---------- Brand ---------- */
  brandName: "Marwar Estates",
  logoInitials: "ME",                    // 1-3 letters inside the round logo
  tagline: { en: "Trusted property advisors in Jodhpur", hi: "जोधपुर के भरोसेमंद प्रॉपर्टी सलाहकार" },
  city: "Jodhpur",
  state: "Rajasthan",

  /* ---------- Contact ---------- */
  phone: "919999999999",                 // country code + number, digits only
  whatsapp: "919999999999",
  email: "hello@marwarestates.example",
  address: "Shop 12, Ratanada Main Road, Jodhpur, Rajasthan 342001",
  mapsQuery: "Ratanada, Jodhpur, Rajasthan",
  reraNumber: "RJ/RERA/DEMO/0000",       // "" hides RERA everywhere

  /* ---------- Colours ---------- */
  colors: { primary: "#0f3d3e", accent: "#c8963e" },

  /* ---------- Hero ---------- */
  hero: {
    image: "assets/img/hero-villa-exterior.jpg",
    imageAlt: "Modern villa with a swimming pool and sunny sky",
    eyebrow: { en: "Buy · Rent · Jodhpur", hi: "खरीदें · किराए पर · जोधपुर" },
    headline: { en: "Find a home you will love in Jodhpur", hi: "जोधपुर में पाएँ अपने सपनों का घर" },
    // The "Homes from ₹ X*" price is calculated from the cheapest buy listing automatically.
    note: { en: "*Starting price of the cheapest verified listing. Prices change; ask us for today's rate.", hi: "*सबसे कम कीमत वाली सत्यापित प्रॉपर्टी की शुरुआती कीमत। कीमत बदल सकती है, आज का रेट हमसे पूछें।" }
  },

  /* ---------- Urgency line (leave "" unless it is TRUE) ----------
     Example: { en: "Only 4 units left at this price", hi: "इस कीमत पर सिर्फ 4 यूनिट बाकी" }
     Fake urgency can get a broker into trouble. Empty = hidden.                         */
  urgency: "",

  /* ---------- Trust bar ---------- */
  stats: [
    { value: 12,  suffix: "+", label: { en: "Years in Jodhpur", hi: "जोधपुर में वर्ष" } },
    { value: 800, suffix: "+", label: { en: "Families settled", hi: "परिवार बसाए" } },
    { value: 150, suffix: "+", label: { en: "Verified listings", hi: "सत्यापित प्रॉपर्टी" } }
  ],
  rating: { value: 4.8, count: 230, source: "Google" },      // demo numbers
  banks: ["SBI", "HDFC", "ICICI", "Axis", "LIC HFL"],         // text badges only, no logos

  /* ---------- Budget bands (used by the quiz and the filters) ----------
     min/max in rupees. Buy bands drive the lead score: min >= 7500000 = Hot.   */
  buyBudgets: [
    { min: 0,        max: 2500000,  label: { en: "Under ₹ 25 Lakh", hi: "₹ 25 लाख से कम" } },
    { min: 2500000,  max: 5000000,  label: { en: "₹ 25 - 50 Lakh",  hi: "₹ 25 - 50 लाख" } },
    { min: 5000000,  max: 7500000,  label: { en: "₹ 50 - 75 Lakh",  hi: "₹ 50 - 75 लाख" } },
    { min: 7500000,  max: 10000000, label: { en: "₹ 75 Lakh - 1 Cr", hi: "₹ 75 लाख - 1 करोड़" } },
    { min: 10000000, max: 20000000, label: { en: "₹ 1 - 2 Cr",      hi: "₹ 1 - 2 करोड़" } },
    { min: 20000000, max: 1e12,     label: { en: "Above ₹ 2 Cr",    hi: "₹ 2 करोड़ से ऊपर" } }
  ],
  rentBudgets: [
    { min: 0,     max: 15000, label: { en: "Under ₹ 15,000/month", hi: "₹ 15,000/माह से कम" } },
    { min: 15000, max: 30000, label: { en: "₹ 15,000 - 30,000/month", hi: "₹ 15,000 - 30,000/माह" } },
    { min: 30000, max: 1e12,  label: { en: "Above ₹ 30,000/month", hi: "₹ 30,000/माह से ऊपर" } }
  ],

  /* ---------- Localities ---------- */
  localities: ["Ratanada", "Pal Road", "Shastri Nagar", "Sardarpura", "Chopasni Housing Board", "Basni", "Paota", "Air Force Area"],

  /* ---------- Listings ----------
     Used when listingsCsvUrl is "" or fails to load. See README "Listings from a Sheet".
     type: "buy" | "rent".  price: rupees (rent = per month).  bhk: 1-4 (0 = studio).
     gallery: first image is the card photo.  plan: floor-plan image.                     */
  listingsCsvUrl: "",
  properties: [
    { id: "p1", title: { en: "4 BHK Villa with Pool", hi: "पूल वाला 4 BHK विला" }, type: "buy", price: 25000000, bhk: 4, area: 3600, baths: 4, facing: "East", status: { en: "Ready to move", hi: "तुरंत कब्ज़ा" }, locality: "Ratanada",
      gallery: ["assets/img/house-with-pool.jpg", "assets/img/villa-pool-palms.jpg", "assets/img/living-wood-wall.jpg", "assets/img/bedroom-orange.jpg"],
      amenities: ["Private pool", "Garden", "Modular kitchen", "Covered parking", "24x7 security", "Power backup"], plan: "assets/plans/plan-2.svg",
      desc: { en: "Corner villa on a wide road, five minutes from Ratanada market.", hi: "चौड़ी सड़क पर कॉर्नर विला, रातानाडा बाज़ार से पाँच मिनट।" } },
    { id: "p2", title: { en: "2 BHK High-Rise Apartment", hi: "2 BHK हाई-राइज़ अपार्टमेंट" }, type: "buy", price: 4500000, bhk: 2, area: 1050, baths: 2, facing: "North", status: { en: "Ready to move", hi: "तुरंत कब्ज़ा" }, locality: "Pal Road",
      gallery: ["assets/img/apartment-tower.jpg", "assets/img/apartment-dining.jpg", "assets/img/bedroom-grey.jpg", "assets/img/tower-glass.jpg"],
      amenities: ["Lift", "Gym", "Covered parking", "CCTV", "Power backup", "Kids play area"], plan: "assets/plans/plan-3.svg",
      desc: { en: "Bank-approved flat on the 7th floor with an open view.", hi: "7वीं मंज़िल पर खुले व्यू वाला बैंक-अप्रूव्ड फ्लैट।" } },
    { id: "p3", title: { en: "3 BHK Modern Villa", hi: "3 BHK मॉडर्न विला" }, type: "buy", price: 12000000, bhk: 3, area: 2400, baths: 3, facing: "West", status: { en: "Ready to move", hi: "तुरंत कब्ज़ा" }, locality: "Shastri Nagar",
      gallery: ["assets/img/villa-modern-dusk.jpg", "assets/img/house-timber.jpg", "assets/img/living-plants.jpg", "assets/img/kitchen-island.jpg"],
      amenities: ["Terrace", "Modular kitchen", "Garden", "Covered parking", "Solar water heater"], plan: "assets/plans/plan-1.svg",
      desc: { en: "Two-storey villa in a quiet gated lane near the Shastri Nagar park.", hi: "शास्त्री नगर पार्क के पास शांत गेटेड गली में दो मंज़िला विला।" } },
    { id: "p4", title: { en: "3 BHK Furnished Apartment", hi: "3 BHK फर्निश्ड अपार्टमेंट" }, type: "rent", price: 18000, bhk: 3, area: 1450, baths: 3, facing: "East", status: { en: "Furnished", hi: "फर्निश्ड" }, locality: "Sardarpura",
      gallery: ["assets/img/apartment-living-room.jpg", "assets/img/living-plants.jpg", "assets/img/bedroom-orange.jpg"],
      amenities: ["Fully furnished", "AC in bedrooms", "Lift", "Covered parking", "Power backup"], plan: "assets/plans/plan-4.svg",
      desc: { en: "Ready furnished flat, walk to Sardarpura market. Family or working couple.", hi: "सरदारपुरा बाज़ार के पास तैयार फर्निश्ड फ्लैट। परिवार या वर्किंग कपल के लिए।" } },
    { id: "p5", title: { en: "3 BHK Open-Plan Designer Home", hi: "3 BHK ओपन-प्लान डिज़ाइनर घर" }, type: "buy", price: 8500000, bhk: 3, area: 1900, baths: 3, facing: "North", status: { en: "Ready to move", hi: "तुरंत कब्ज़ा" }, locality: "Chopasni Housing Board",
      gallery: ["assets/img/modern-interior-open-plan.jpg", "assets/img/kitchen-island.jpg", "assets/img/loft-living.jpg", "assets/img/bedroom-grey.jpg"],
      amenities: ["Open kitchen", "Wooden flooring", "Balcony", "Lift", "CCTV", "Covered parking"], plan: "assets/plans/plan-5.svg",
      desc: { en: "Bright open-plan home with a designer kitchen, close to schools.", hi: "डिज़ाइनर किचन वाला खुला-हवादार घर, स्कूलों के पास।" } },
    { id: "p6", title: { en: "1 BHK Flat for Rent", hi: "किराए पर 1 BHK फ्लैट" }, type: "rent", price: 9000, bhk: 1, area: 620, baths: 1, facing: "South", status: { en: "Semi-furnished", hi: "सेमी-फर्निश्ड" }, locality: "Basni",
      gallery: ["assets/img/studio-flat-rent.jpg", "assets/img/apartment-dining.jpg", "assets/img/bedroom-orange.jpg"],
      amenities: ["Semi-furnished", "Balcony", "Water supply", "Bike parking"], plan: "assets/plans/plan-6.svg",
      desc: { en: "Sunny flat for a small family or bachelors, near the industrial area.", hi: "छोटे परिवार या बैचलर्स के लिए धूप वाला फ्लैट, इंडस्ट्रियल एरिया के पास।" } },
    { id: "p7", title: { en: "1 BHK Compact Flat", hi: "1 BHK कॉम्पैक्ट फ्लैट" }, type: "buy", price: 2800000, bhk: 1, area: 540, baths: 1, facing: "East", status: { en: "Ready to move", hi: "तुरंत कब्ज़ा" }, locality: "Paota",
      gallery: ["assets/img/dining-bay.jpg", "assets/img/loft-living.jpg", "assets/img/bedroom-grey.jpg"],
      amenities: ["Lift", "Parking", "CCTV", "Loan available"], plan: "assets/plans/plan-7.svg",
      desc: { en: "First-home budget flat with bank loan support.", hi: "पहले घर के बजट में फ्लैट, बैंक लोन की सुविधा।" } },
    { id: "p8", title: { en: "3 BHK Independent House", hi: "3 BHK इंडिपेंडेंट हाउस" }, type: "rent", price: 45000, bhk: 3, area: 2800, baths: 3, facing: "North", status: { en: "Unfurnished", hi: "अनफर्निश्ड" }, locality: "Air Force Area",
      gallery: ["assets/img/house-lawn.jpg", "assets/img/house-timber.jpg", "assets/img/living-wood-wall.jpg", "assets/img/kitchen-island.jpg"],
      amenities: ["Lawn", "Porch", "Covered parking", "Servant room", "Power backup"], plan: "assets/plans/plan-8.svg",
      desc: { en: "Spacious house with a lawn in a quiet, green part of Air Force Area.", hi: "एयर फ़ोर्स एरिया के शांत हरे इलाके में लॉन वाला बड़ा घर।" } }
  ],

  /* ---------- Location advantages (DEMO distances: replace with real drive times from your project) ---------- */
  location: {
    image: "assets/img/city-aerial.jpg",
    imageAlt: "Aerial view of a dense city skyline by the water",
    points: [
      { icon: "hospital", name: { en: "AIIMS Jodhpur", hi: "एम्स जोधपुर" }, mins: 15 },
      { icon: "plane",    name: { en: "Jodhpur Airport", hi: "जोधपुर एयरपोर्ट" }, mins: 12 },
      { icon: "train",    name: { en: "Railway Station", hi: "रेलवे स्टेशन" }, mins: 8 },
      { icon: "fort",     name: { en: "Mehrangarh Fort", hi: "मेहरानगढ़ किला" }, mins: 15 },
      { icon: "palace",   name: { en: "Umaid Bhawan", hi: "उम्मेद भवन" }, mins: 10 },
      { icon: "school",   name: { en: "Top schools", hi: "अच्छे स्कूल" }, mins: 5 },
      { icon: "bag",      name: { en: "Shopping malls", hi: "शॉपिंग मॉल" }, mins: 10 }
    ]
  },

  /* ---------- Downloads & video ---------- */
  brochureUrl: "assets/brochure-demo.pdf",   // shown after the visitor leaves a number
  videoId: "5LRYgh2-lCI",                    // YouTube video id for the tour. "" hides the section (demo video)

  /* ---------- FAQ (6 works well) ---------- */
  faqs: [
    { q: { en: "Can I get a home loan?", hi: "क्या मुझे होम लोन मिल सकता है?" },
      a: { en: "Yes. We work with SBI, HDFC, ICICI, Axis and LIC HFL. Use the EMI calculator, then we help with the file.", hi: "हाँ। हम SBI, HDFC, ICICI, Axis और LIC HFL के साथ काम करते हैं। EMI कैलकुलेटर देखें, फाइल में हम मदद करेंगे।" } },
    { q: { en: "Are your projects RERA registered?", hi: "क्या आपके प्रोजेक्ट RERA रजिस्टर्ड हैं?" },
      a: { en: "We only list RERA-registered projects and clear-title resale homes. Ask for the number before you pay anything.", hi: "हम केवल RERA रजिस्टर्ड प्रोजेक्ट और क्लियर-टाइटल पुराने घर दिखाते हैं। कुछ भी देने से पहले नंबर माँगें।" } },
    { q: { en: "How much is your brokerage?", hi: "आपकी ब्रोकरेज कितनी है?" },
      a: { en: "It is told upfront, in writing. Visits and advice are free. No hidden charges.", hi: "यह पहले ही लिखित में बताई जाती है। विज़िट और सलाह मुफ़्त हैं। कोई छुपा खर्च नहीं।" } },
    { q: { en: "Which documents do I need?", hi: "कौन-से दस्तावेज़ चाहिए?" },
      a: { en: "ID proof, address proof, PAN and income proof for a loan. We give you a checklist.", hi: "ID प्रूफ, पता प्रूफ, PAN और लोन के लिए आय प्रमाण। हम चेकलिस्ट दे देते हैं।" } },
    { q: { en: "Is the site visit really free?", hi: "क्या साइट विज़िट सच में मुफ़्त है?" },
      a: { en: "Yes. We can even pick you up from home and drop you back. No obligation to buy.", hi: "हाँ। हम आपको घर से ले जाकर वापस छोड़ भी सकते हैं। खरीदना ज़रूरी नहीं।" } },
    { q: { en: "Can you help me rent or sell?", hi: "क्या आप किराए या बिक्री में मदद करते हैं?" },
      a: { en: "Yes. We list your home, bring verified tenants or buyers and handle the agreement.", hi: "हाँ। हम आपका घर लिस्ट करते हैं, वेरिफाइड किराएदार या खरीदार लाते हैं और एग्रीमेंट संभालते हैं।" } }
  ],

  /* ---------- Testimonials (DEMO: replace with real ones before going live) ---------- */
  testimonials: [
    { name: "Rohit Purohit", locality: "Shastri Nagar", rating: 5, text: { en: "Only homes in our budget, and the paperwork took two weeks.", hi: "सिर्फ़ हमारे बजट के घर दिखाए, और कागज़ी काम दो हफ़्ते में हो गया।" } },
    { name: "Neha Bhandari", locality: "Sardarpura", rating: 5, text: { en: "Found a furnished flat in three days. Agreement handled smoothly.", hi: "तीन दिन में फर्निश्ड फ्लैट मिल गया। एग्रीमेंट आराम से हो गया।" } },
    { name: "Imran Khan", locality: "Basni", rating: 5, text: { en: "Better price than I expected and a genuine buyer.", hi: "उम्मीद से बेहतर कीमत मिली और असली खरीदार भी।" } },
    { name: "Kavita Rathore", locality: "Pal Road", rating: 4, text: { en: "The free pickup made the visit easy. Helped with the SBI loan too.", hi: "फ्री पिकअप से विज़िट आसान रही। SBI लोन में भी मदद की।" } },
    { name: "Suresh Mehta", locality: "Ratanada", rating: 5, text: { en: "Honest advice. They told me what NOT to buy.", hi: "ईमानदार सलाह। उन्होंने बताया कि क्या नहीं खरीदना चाहिए।" } }
  ],

  /* ---------- Lead capture ----------
     Paste your Google Apps Script web-app URL (see README). "" = nothing saved, WhatsApp still works. */
  leadEndpoint: "",

  /* demo: true shows a "Demo website" badge in the footer. Set false for a real client. */
  demo: true
};
