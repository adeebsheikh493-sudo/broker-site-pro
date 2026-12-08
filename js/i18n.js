/* i18n.js - every UI string, English + Hindi. Config copy may be "text" or {en, hi}. */
(function (root) {
  'use strict';
  var I18N = {
    en: {
      skip: 'Skip to content', cta_book: 'Book free site visit', cta_book_short: 'Book visit', cta_price: 'Get price list', cta_wa: 'Chat on WhatsApp',
      call: 'Call', call_now: 'Call', homes_from: 'Homes from', from_suf: '', 'in': 'in', rera: 'RERA', rera_reg: 'RERA registered',
      chip_rera: 'RERA registered', chip_visit: 'Free site visit + pickup', chip_verified: 'Every home verified',
      bank_partners: 'Home loan partners', rating_of: '{n} reviews', trust_rating: 'Google rating',
      quiz_kicker: 'Not sure where to start?', quiz_h: 'Find my home in 4 quick taps', quiz_p: 'Tell us what you need. We shortlist matching homes and send them to you on WhatsApp.',
      quiz_start: 'Start the 30-second quiz', quiz_fine: 'Free. No spam. Takes 30 seconds.',
      list_kicker: 'Verified homes', list_h: 'Homes we can show you this week',
      f_all: 'All', f_buy: 'Buy', f_rent: 'Rent', f_bhk_l: 'BHK', f_budget_l: 'Budget', f_loc_l: 'Locality', f_any_bhk: 'Any BHK', f_any_budget: 'Any budget', f_any_loc: 'Any locality',
      f_buy_g: 'Buy', f_rent_g: 'Rent', bhk_n: '{n} BHK', bhk_4: '4+ BHK', studio: 'Studio',
      count_n: '{n} homes found', count_1: '1 home found',
      empty_h: 'No exact match yet', empty_p: 'New homes come in every week, and some are not listed online.', empty_cta: 'Tell us what you need',
      for_sale: 'For sale', for_rent: 'For rent', view_details: 'View details', sqft: 'sq ft', baths_n: '{n} baths',
      video_kicker: 'Video tour', video_h: 'See how we show a home', video_play: 'Play video tour',
      loc_kicker: 'Location', loc_h: 'Everything is close', loc_p: 'Minutes, not kilometres. Typical drive time from our featured localities.', loc_fine: 'Approximate times, can vary with traffic.', min: 'min',
      emi_kicker: 'EMI calculator', emi_h: 'What will I pay every month?', emi_amt: 'Loan amount (₹)', emi_rate: 'Interest rate (% per year)', emi_yrs: 'Tenure (years)',
      emi_monthly: 'Your monthly EMI', emi_principal: 'Loan amount', emi_int: 'Total interest', emi_total: 'Total payable', emi_cta: 'Check loan eligibility', emi_fine: 'Indicative only. Final rate and amount depend on the bank.', per_month: '/month',
      visit_kicker: 'Free site visit', visit_h: 'We pick you up. You just look.', visit_t1: 'Free pickup and drop from your home', visit_t2: 'See up to 3 homes in one trip', visit_t3: 'No cost, no pressure to buy',
      rev_kicker: 'Happy families', rev_h: 'People like you, in Jodhpur', rev_fine: 'Demo reviews. Replace with real ones before going live.',
      faq_kicker: 'Questions', faq_h: 'Quick answers',
      final_h: 'Ready to see your next home?', final_p: 'Pick a day. We do the rest.',
      f_name: 'Your name', f_phone: 'Mobile number', err_name: 'Please enter your name.', err_phone: 'Enter a valid 10-digit mobile number.', sending: 'Sending...',
      ok_title: 'Thank you, {name}!', ok_text: 'We will call you shortly. You can also message us now.', ok_wa: 'Continue on WhatsApp', ok_again: 'Send another request', close: 'Close',
      book_h: 'Book your free site visit', book_for: 'Visit for: {p}', book_day: 'Pick a day', book_time: 'Pick a time', book_pickup: 'Pick me up and drop me back (free)', book_btn: 'Confirm my visit',
      book_ok_title: 'Visit booked!', book_ok_text: 'We have noted {d} at {s}. We will confirm on call.',
      d_book_prop: 'Book visit for this property', d_wa: 'Ask on WhatsApp', d_specs: 'Details', d_amen: 'Amenities', d_plan: 'Floor plan', d_gallery: 'Photo gallery', d_prev: 'Previous photo', d_next: 'Next photo',
      s_type: 'Type', s_area: 'Area', s_baths: 'Bathrooms', s_facing: 'Facing', s_status: 'Status', s_loc: 'Locality', s_bhk: 'Bedrooms',
      unlock_btn_open: 'Unlock floor plan & price sheet', unlock_hint: 'Free. Just your name and number.',
      unlock_h: 'Unlock the floor plan and price sheet', unlock_p: 'Enter your name and number. We unlock it right away.', unlock_btn: 'Unlock now', unlock_ok: 'Unlocked!', unlock_ok_text: 'The floor plan is now clear. Our team will also share the price sheet.',
      price_h: 'Get the price list', price_p: 'All homes, sizes and prices in one PDF. Sent on WhatsApp too.', price_btn: 'Send me the price list',
      loan_h: 'Check loan eligibility', loan_p: 'Our loan desk will call you with bank offers from SBI, HDFC, ICICI, Axis and LIC HFL.', loan_btn: 'Check my eligibility',
      exit_h: 'Wait! Get today\'s price list on WhatsApp', exit_p: 'Prices, sizes and available homes. Free, no spam.', exit_btn: 'Send me the price list', exit_wa: 'Please send me today\'s price list.', dl_pdf: 'Download price list (PDF)',
      q_step: 'Question {n} of 4', q_last: 'Last step', q_back: 'Back',
      q1: 'Do you want to buy or rent?', q2: 'How many bedrooms?', q3: 'What is your budget?', q4: 'Which area do you prefer?', q5: 'Where should we send your matches?',
      q_buy: 'Buy', q_rent: 'Rent', q_any: 'Anywhere in the city', q_send: 'Show my matches', q_done_n: 'We found {n} matching homes', q_done_1: 'We found 1 matching home', q_done_0: 'We will search beyond this list for you', q_see: 'See matching homes',
      faq_open: 'Open', aria_close: 'Close', demo_badge: 'demo', copyright: '© {y} {b}. All rights reserved.', office: 'Our office', sticky_label: 'Quick actions',
      rating_stars: '{r} out of 5', hero_in: 'in', demo: 'Demo website. All names, prices and numbers are fictional.', rera_no: 'RERA Reg. No.: {n}', years: 'yrs'
    },
    hi: {
      skip: 'सीधे सामग्री पर जाएँ', cta_book: 'फ्री साइट विज़िट बुक करें', cta_book_short: 'विज़िट बुक करें', cta_price: 'प्राइस लिस्ट पाएँ', cta_wa: 'WhatsApp पर चैट करें',
      call: 'कॉल', call_now: 'कॉल', homes_from: 'घर', from_suf: 'से शुरू', 'in': 'में', rera: 'RERA', rera_reg: 'RERA रजिस्टर्ड',
      chip_rera: 'RERA रजिस्टर्ड', chip_visit: 'फ्री साइट विज़िट + पिकअप', chip_verified: 'हर घर सत्यापित',
      bank_partners: 'होम लोन पार्टनर', rating_of: '{n} रिव्यू', trust_rating: 'Google रेटिंग',
      quiz_kicker: 'समझ नहीं आ रहा कहाँ से शुरू करें?', quiz_h: '4 आसान टैप में अपना घर खोजें', quiz_p: 'बस बताइए आपको क्या चाहिए। हम मैचिंग घर चुनकर आपको WhatsApp पर भेज देंगे।',
      quiz_start: '30 सेकंड का क्विज़ शुरू करें', quiz_fine: 'मुफ़्त। कोई स्पैम नहीं। सिर्फ़ 30 सेकंड।',
      list_kicker: 'सत्यापित घर', list_h: 'इस हफ़्ते दिखाने लायक घर',
      f_all: 'सभी', f_buy: 'खरीदें', f_rent: 'किराया', f_bhk_l: 'BHK', f_budget_l: 'बजट', f_loc_l: 'इलाका', f_any_bhk: 'कोई भी BHK', f_any_budget: 'कोई भी बजट', f_any_loc: 'कोई भी इलाका',
      f_buy_g: 'खरीदने के लिए', f_rent_g: 'किराए के लिए', bhk_n: '{n} BHK', bhk_4: '4+ BHK', studio: 'स्टूडियो',
      count_n: '{n} घर मिले', count_1: '1 घर मिला',
      empty_h: 'अभी सटीक मैच नहीं मिला', empty_p: 'हर हफ़्ते नए घर आते हैं, और कुछ ऑनलाइन लिस्ट नहीं होते।', empty_cta: 'हमें बताइए आपको क्या चाहिए',
      for_sale: 'बिक्री के लिए', for_rent: 'किराए के लिए', view_details: 'डिटेल देखें', sqft: 'वर्ग फ़ीट', baths_n: '{n} बाथरूम',
      video_kicker: 'वीडियो टूर', video_h: 'देखिए हम घर कैसे दिखाते हैं', video_play: 'वीडियो टूर चलाएँ',
      loc_kicker: 'लोकेशन', loc_h: 'सब कुछ पास में', loc_p: 'किलोमीटर नहीं, मिनट में सोचिए। हमारे इलाकों से औसत ड्राइव समय।', loc_fine: 'अनुमानित समय, ट्रैफ़िक के अनुसार बदल सकता है।', min: 'मिनट',
      emi_kicker: 'EMI कैलकुलेटर', emi_h: 'हर महीने कितना देना होगा?', emi_amt: 'लोन राशि (₹)', emi_rate: 'ब्याज दर (% सालाना)', emi_yrs: 'अवधि (साल)',
      emi_monthly: 'आपकी मासिक EMI', emi_principal: 'लोन राशि', emi_int: 'कुल ब्याज', emi_total: 'कुल भुगतान', emi_cta: 'लोन पात्रता जाँचें', emi_fine: 'सिर्फ़ अनुमान। अंतिम दर और राशि बैंक तय करता है।', per_month: '/माह',
      visit_kicker: 'फ्री साइट विज़िट', visit_h: 'हम लेने आएँगे। आप बस देखिए।', visit_t1: 'घर से फ्री पिकअप और ड्रॉप', visit_t2: 'एक ही चक्कर में 3 घर तक देखें', visit_t3: 'कोई खर्च नहीं, खरीदने का दबाव नहीं',
      rev_kicker: 'खुश परिवार', rev_h: 'जोधपुर में आप जैसे लोग', rev_fine: 'डेमो रिव्यू। लाइव करने से पहले असली रिव्यू लगाएँ।',
      faq_kicker: 'सवाल', faq_h: 'झटपट जवाब',
      final_h: 'अपना अगला घर देखने को तैयार?', final_p: 'बस एक दिन चुनिए। बाकी हम संभालेंगे।',
      f_name: 'आपका नाम', f_phone: 'मोबाइल नंबर', err_name: 'कृपया अपना नाम लिखें।', err_phone: 'सही 10 अंकों का मोबाइल नंबर डालें।', sending: 'भेज रहे हैं...',
      ok_title: 'धन्यवाद, {name}!', ok_text: 'हम जल्द ही आपको कॉल करेंगे। चाहें तो अभी मैसेज भी कर सकते हैं।', ok_wa: 'WhatsApp पर जारी रखें', ok_again: 'एक और रिक्वेस्ट भेजें', close: 'बंद करें',
      book_h: 'अपनी फ्री साइट विज़िट बुक करें', book_for: 'विज़िट: {p}', book_day: 'दिन चुनें', book_time: 'समय चुनें', book_pickup: 'मुझे घर से लें और वापस छोड़ें (फ्री)', book_btn: 'मेरी विज़िट पक्की करें',
      book_ok_title: 'विज़िट बुक हो गई!', book_ok_text: '{d} को {s} नोट कर लिया है। हम कॉल करके पक्का करेंगे।',
      d_book_prop: 'इस प्रॉपर्टी के लिए विज़िट बुक करें', d_wa: 'WhatsApp पर पूछें', d_specs: 'विवरण', d_amen: 'सुविधाएँ', d_plan: 'फ्लोर प्लान', d_gallery: 'फ़ोटो गैलरी', d_prev: 'पिछली फ़ोटो', d_next: 'अगली फ़ोटो',
      s_type: 'प्रकार', s_area: 'क्षेत्रफल', s_baths: 'बाथरूम', s_facing: 'दिशा', s_status: 'स्थिति', s_loc: 'इलाका', s_bhk: 'बेडरूम',
      unlock_btn_open: 'फ्लोर प्लान और प्राइस शीट अनलॉक करें', unlock_hint: 'मुफ़्त। बस नाम और नंबर।',
      unlock_h: 'फ्लोर प्लान और प्राइस शीट अनलॉक करें', unlock_p: 'अपना नाम और नंबर डालें। हम तुरंत अनलॉक कर देंगे।', unlock_btn: 'अभी अनलॉक करें', unlock_ok: 'अनलॉक हो गया!', unlock_ok_text: 'फ्लोर प्लान अब साफ़ दिखेगा। हमारी टीम प्राइस शीट भी भेजेगी।',
      price_h: 'प्राइस लिस्ट पाएँ', price_p: 'सभी घर, साइज़ और कीमत एक PDF में। WhatsApp पर भी भेजेंगे।', price_btn: 'मुझे प्राइस लिस्ट भेजें',
      loan_h: 'लोन पात्रता जाँचें', loan_p: 'हमारी लोन डेस्क SBI, HDFC, ICICI, Axis और LIC HFL के ऑफ़र के साथ आपको कॉल करेगी।', loan_btn: 'मेरी पात्रता जाँचें',
      exit_h: 'रुकिए! आज की प्राइस लिस्ट WhatsApp पर पाएँ', exit_p: 'कीमत, साइज़ और उपलब्ध घर। मुफ़्त, कोई स्पैम नहीं।', exit_btn: 'मुझे प्राइस लिस्ट भेजें', exit_wa: 'Please send me today\'s price list.', dl_pdf: 'प्राइस लिस्ट डाउनलोड करें (PDF)',
      q_step: 'सवाल {n} / 4', q_last: 'आख़िरी स्टेप', q_back: 'वापस',
      q1: 'खरीदना है या किराए पर लेना है?', q2: 'कितने बेडरूम चाहिए?', q3: 'आपका बजट क्या है?', q4: 'कौन-सा इलाका पसंद है?', q5: 'मैचिंग घर कहाँ भेजें?',
      q_buy: 'खरीदें', q_rent: 'किराए पर', q_any: 'शहर में कहीं भी', q_send: 'मेरे मैच दिखाएँ', q_done_n: 'हमें {n} मैचिंग घर मिले', q_done_1: 'हमें 1 मैचिंग घर मिला', q_done_0: 'हम इस लिस्ट के बाहर भी आपके लिए खोजेंगे', q_see: 'मैचिंग घर देखें',
      faq_open: 'खोलें', aria_close: 'बंद करें', demo_badge: 'डेमो', copyright: '© {y} {b}. सर्वाधिकार सुरक्षित।', office: 'हमारा ऑफ़िस', sticky_label: 'त्वरित क्रियाएँ',
      rating_stars: '5 में से {r}', hero_in: 'में', demo: 'डेमो वेबसाइट। सभी नाम, कीमतें और नंबर काल्पनिक हैं।', rera_no: 'RERA पंजीकरण संख्या: {n}', years: 'वर्ष'
    },
    amen: { hi: {
      'Private pool': 'निजी पूल', 'Garden': 'गार्डन', 'Modular kitchen': 'मॉड्यूलर किचन', 'Covered parking': 'कवर्ड पार्किंग', '24x7 security': '24x7 सिक्योरिटी', 'Power backup': 'पावर बैकअप',
      'Lift': 'लिफ़्ट', 'Gym': 'जिम', 'CCTV': 'CCTV', 'Kids play area': 'बच्चों का प्ले एरिया', 'Terrace': 'टैरेस', 'Solar water heater': 'सोलर वॉटर हीटर', 'Fully furnished': 'पूरी तरह फर्निश्ड',
      'AC in bedrooms': 'बेडरूम में AC', 'Open kitchen': 'ओपन किचन', 'Wooden flooring': 'वुडन फ़्लोरिंग', 'Balcony': 'बालकनी', 'Semi-furnished': 'सेमी-फर्निश्ड', 'Water supply': 'पानी की सप्लाई',
      'Bike parking': 'बाइक पार्किंग', 'Parking': 'पार्किंग', 'Loan available': 'लोन उपलब्ध', 'Lawn': 'लॉन', 'Porch': 'पोर्च', 'Servant room': 'सर्वेंट रूम'
    } },
    facing: { hi: { East: 'पूर्व', West: 'पश्चिम', North: 'उत्तर', South: 'दक्षिण' } }
  };

  var lang = 'en';
  try { lang = localStorage.getItem('lang') === 'hi' ? 'hi' : 'en'; } catch (e) {}

  var I = root.I18n = {
    data: I18N,
    lang: function () { return lang; },
    set: function (l) {
      lang = l === 'hi' ? 'hi' : 'en';
      try { localStorage.setItem('lang', lang); } catch (e) {}
      document.documentElement.lang = lang;
    },
    // Translate a UI key with {var} placeholders. 3rd arg forces a language.
    t: function (key, vars, l) {
      var s = (I18N[l || lang] || {})[key];
      if (s == null) s = I18N.en[key];
      if (s == null) return key;
      return vars ? s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; }) : s;
    },
    // Config copy: plain string or {en, hi}
    tr: function (v, l) {
      if (v && typeof v === 'object') return v[l || lang] || v.en || '';
      return v == null ? '' : String(v);
    },
    amen: function (a) { return (lang === 'hi' && I18N.amen.hi[a]) || a; },
    facing: function (f) { return (lang === 'hi' && I18N.facing.hi[f]) || f; },
    // Fill every [data-i18n], [data-i18n-ph], [data-i18n-aria] inside root
    apply: function (rootEl) {
      var r = rootEl || document;
      Array.prototype.forEach.call(r.querySelectorAll('[data-i18n]'), function (el) { el.textContent = I.t(el.getAttribute('data-i18n')); });
      Array.prototype.forEach.call(r.querySelectorAll('[data-i18n-aria]'), function (el) { el.setAttribute('aria-label', I.t(el.getAttribute('data-i18n-aria'))); });
    }
  };
  document.documentElement.lang = lang;
})(window);
