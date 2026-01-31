/**
 * Sombhabona NGO Website - Bilingual Support
 * English and Bengali (বাংলা) Language Switcher
 */

// Translations object
const translations = {
  en: {
    // Navigation
    nav_home: 'Home',
    nav_programs: 'Programs',
    nav_get_involved: 'Get Involved',
    nav_about: 'About Us',
    nav_contact: 'Contact Us',
    nav_donate: 'Donate Now',
    
    // Hero Section
    hero_badge: 'Registered NGO Since 2016',
    hero_title: 'Empowering Children, Building Futures',
    hero_subtitle: 'সম্ভাবনা - Creating Possibilities',
    hero_description: 'Join us in creating possibilities for deprived children through education, healthcare, and skill development.',
    hero_btn_donate: 'Donate Now',
    hero_btn_volunteer: 'Become a Volunteer',
    hero_stat_children: 'Children Helped',
    hero_stat_volunteers: 'Volunteers',
    hero_stat_programs: 'Programs',
    hero_stat_years: 'Years Active',
    
    // Impact Section
    impact_title: 'Our Impact',
    impact_subtitle: 'Making a difference in the lives of underprivileged children since 2016',
    impact_children: 'Children Helped',
    impact_volunteers: 'Volunteers',
    impact_programs: 'Programs',
    impact_years: 'Years of Service',
    
    // Programs Section
    programs_title: 'Our Programs',
    programs_subtitle: 'Transforming lives through comprehensive support and care',
    program_education_title: 'Education Support',
    program_education_desc: 'Providing quality education, school supplies, and tutoring to help children build a better future.',
    program_healthcare_title: 'Healthcare Access',
    program_healthcare_desc: 'Medical camps, health checkups, and awareness programs ensuring healthy childhood development.',
    program_skills_title: 'Skill Development',
    program_skills_desc: 'Vocational training and life skills workshops empowering youth for independent futures.',
    program_btn_learn: 'Learn More',
    programs_btn_all: 'View All Programs',
    
    // Stories Section
    stories_title: 'Success Stories',
    stories_subtitle: 'Real stories of transformation and hope',
    story_quote: '"Education changed my life. I want to become a doctor and help children like me."',
    story_author: 'Fatima, 15 years old',
    story_role: 'Student, Grade 10',
    stories_btn_all: 'View All Stories',
    
    // Events Section
    events_title: 'Upcoming Events',
    events_subtitle: 'Join us at our upcoming events and make a difference',
    events_btn_all: 'View Full Calendar',
    
    // CTA Section
    cta_title: 'Make a Difference Today',
    cta_description: 'Your contribution can change a child\'s life forever. Join our mission to create a brighter future.',
    cta_btn_donate: 'Donate Now',
    cta_btn_volunteer: 'Become a Volunteer',
    
    // Newsletter
    newsletter_title: 'Stay Updated',
    newsletter_subtitle: 'Subscribe to our newsletter for the latest news and impact stories',
    newsletter_placeholder: 'Enter your email address',
    newsletter_btn: 'Subscribe',
    
    // Footer
    footer_description: 'Creating possibilities for deprived children through education, healthcare, and skill development.',
    footer_links_title: 'Quick Links',
    footer_contact_title: 'Contact Us',
    footer_address: 'Mirpur, Dhaka, Bangladesh',
    footer_copyright: '© 2024 Sombhabona. All rights reserved.',
    
    // About Page
    about_title: 'About Us',
    about_subtitle: 'Creating possibilities for every child since 2016',
    about_mission_title: 'Our Mission',
    about_mission_text: 'To empower deprived children through education, healthcare, and skill development to build a better future for all.',
    about_vision_title: 'Our Vision',
    about_vision_text: 'A world where every child has access to quality education and opportunities regardless of their background.',
    about_journey_title: 'Our Journey',
    about_team_title: 'Our Team',
    
    // Programs Page
    programs_page_title: 'Our Programs',
    programs_page_subtitle: 'Comprehensive support for holistic child development',
    program_filter_all: 'All',
    program_filter_education: 'Education',
    program_filter_healthcare: 'Healthcare',
    program_filter_skills: 'Skills',
    program_filter_emergency: 'Emergency',
    program_btn_support: 'Support This Program',
    
    // Donate Page
    donate_title: 'Donate Now',
    donate_subtitle: 'Your generosity creates lasting change in children\'s lives',
    donate_select_amount: 'Select Amount',
    donate_custom_amount: 'Or enter custom amount:',
    donate_one_time: 'One-time',
    donate_monthly: 'Monthly',
    donate_payment_method: 'Payment Method',
    donate_impact_title: 'Your Impact',
    donate_impact_500: '৳500 = School supplies for 1 child for a month',
    donate_impact_1000: '৳1000 = Medical checkup + medicine',
    donate_impact_2000: '৳2000 = Monthly education support',
    donate_impact_5000: '৳5000 = Complete support package',
    donate_btn_proceed: 'Proceed to Pay',
    
    // Volunteer Page
    volunteer_title: 'Become a Volunteer',
    volunteer_subtitle: 'Join our community of change-makers',
    volunteer_why_title: 'Why Volunteer?',
    volunteer_why_1: 'Make a real difference in children\'s lives',
    volunteer_why_2: 'Gain valuable experience',
    volunteer_why_3: 'Meet like-minded people',
    volunteer_why_4: 'Build your network',
    volunteer_form_title: 'Registration Form',
    volunteer_form_name: 'Full Name *',
    volunteer_form_email: 'Email *',
    volunteer_form_phone: 'Phone *',
    volunteer_form_address: 'Address',
    volunteer_form_skills: 'Skills/Interests',
    volunteer_form_teaching: 'Teaching',
    volunteer_form_medical: 'Medical',
    volunteer_form_events: 'Event Management',
    volunteer_form_photo: 'Photography',
    volunteer_form_other: 'Other',
    volunteer_form_availability: 'Availability',
    volunteer_form_weekdays: 'Weekdays',
    volunteer_form_weekends: 'Weekends',
    volunteer_form_flexible: 'Flexible',
    volunteer_form_message: 'Message',
    volunteer_form_agree: 'I agree to background check',
    volunteer_form_submit: 'Submit Application',
    
    // Gallery Page
    gallery_title: 'Photo Gallery',
    gallery_subtitle: 'Capturing moments of hope and transformation',
    gallery_filter_all: 'All',
    gallery_filter_programs: 'Programs',
    gallery_filter_events: 'Events',
    gallery_filter_volunteers: 'Volunteers',
    gallery_filter_stories: 'Success Stories',
    
    // Contact Page
    contact_title: 'Contact Us',
    contact_subtitle: 'Get in touch with us for any inquiries or support',
    contact_form_name: 'Your Name *',
    contact_form_email: 'Your Email *',
    contact_form_subject: 'Subject *',
    contact_form_message: 'Your Message *',
    contact_form_submit: 'Send Message',
    contact_info_title: 'Contact Information',
    contact_office_hours: 'Office Hours',
    contact_office_time: 'Sunday - Thursday: 9:00 AM - 6:00 PM',
    
    // Form Messages
    form_success: 'Thank you! Your submission has been received.',
    form_error: 'Oops! Something went wrong. Please try again.',
    form_required: 'This field is required',
    form_invalid_email: 'Please enter a valid email address'
  },
  
  bn: {
    // Navigation
    nav_home: 'হোম',
    nav_programs: 'কর্মসূচি',
    nav_get_involved: 'যোগদান করুন',
    nav_about: 'আমাদের সম্পর্কে',
    nav_contact: 'যোগাযোগ',
    nav_donate: 'দান করুন',
    
    // Hero Section
    hero_badge: '২০১৬ সাল থেকে নিবন্ধিত এনজিও',
    hero_title: 'শিশুদের ক্ষমতায়ন, ভবিষ্যত গড়ে তোলা',
    hero_subtitle: 'সম্ভাবনা - Possibilities',
    hero_description: 'শিক্ষা, স্বাস্থ্যসেবা এবং দক্ষতা উন্নয়নের মাধ্যমে বঞ্চিত শিশুদের জন্য সম্ভাবনা তৈরিতে আমাদের সাথে যোগ দিন।',
    hero_btn_donate: 'দান করুন',
    hero_btn_volunteer: 'স্বেচ্ছাসেবক হন',
    hero_stat_children: 'সহায়তাপ্রাপ্ত শিশু',
    hero_stat_volunteers: 'স্বেচ্ছাসেবক',
    hero_stat_programs: 'কর্মসূচি',
    hero_stat_years: 'বছরের অভিজ্ঞতা',
    
    // Impact Section
    impact_title: 'আমাদের প্রভাব',
    impact_subtitle: '২০১৬ সাল থেকে সুবিধাবঞ্চিত শিশুদের জীবনে পরিবর্তন আনছি',
    impact_children: 'সহায়তাপ্রাপ্ত শিশু',
    impact_volunteers: 'স্বেচ্ছাসেবক',
    impact_programs: 'কর্মসূচি',
    impact_years: 'বছরের সেবা',
    
    // Programs Section
    programs_title: 'আমাদের কর্মসূচি',
    programs_subtitle: 'ব্যাপক সহায়তা ও যত্নের মাধ্যমে জীবন পরিবর্তন',
    program_education_title: 'শিক্ষা সহায়তা',
    program_education_desc: 'শিশুদের উজ্জ্বল ভবিষ্যৎ গড়তে মানসম্মত শিক্ষা, স্কুল সামগ্রী এবং টিউটরিং প্রদান।',
    program_healthcare_title: 'স্বাস্থ্যসেবা প্রবেশাধিকার',
    program_healthcare_desc: 'স্বাস্থ্যকর শৈশব উন্নয়ন নিশ্চিত করতে মেডিকেল ক্যাম্প, স্বাস্থ্য পরীক্ষা এবং সচেতনতা কর্মসূচি।',
    program_skills_title: 'দক্ষতা উন্নয়ন',
    program_skills_desc: 'স্বাধীন ভবিষ্যৎ গড়তে বৃত্তিমূলক প্রশিক্ষণ এবং জীবন দক্ষতা কর্মশালা।',
    program_btn_learn: 'আরও জানুন',
    programs_btn_all: 'সব কর্মসূচি দেখুন',
    
    // Stories Section
    stories_title: 'সফলতার গল্প',
    stories_subtitle: 'পরিবর্তন ও আশার সত্যিকারের গল্প',
    story_quote: '"শিক্ষা আমার জীবন বদলে দিয়েছে। আমি ডাক্তার হয়ে আমার মতো শিশুদের সাহায্য করতে চাই।"',
    story_author: 'ফাতিমা, ১৫ বছর বয়সী',
    story_role: 'ছাত্রী, দশম শ্রেণি',
    stories_btn_all: 'সব গল্প দেখুন',
    
    // Events Section
    events_title: 'আসন্ন অনুষ্ঠান',
    events_subtitle: 'আমাদের আসন্ন অনুষ্ঠানগুলোতে যোগ দিন এবং পরিবর্তন আনুন',
    events_btn_all: 'পূর্ণ ক্যালেন্ডার দেখুন',
    
    // CTA Section
    cta_title: 'আজই পার্থক্য গড়ুন',
    cta_description: 'আপনার অবদান একটি শিশুর জীবন চিরদিনের জন্য বদলে দিতে পারে। উজ্জ্বল ভবিষ্যৎ গড়তে আমাদের মিশনে যোগ দিন।',
    cta_btn_donate: 'দান করুন',
    cta_btn_volunteer: 'স্বেচ্ছাসেবক হন',
    
    // Newsletter
    newsletter_title: 'আপডেট থাকুন',
    newsletter_subtitle: 'সর্বশেষ খবর ও প্রভাবের গল্পের জন্য আমাদের নিউজলেটার সাবস্ক্রাইব করুন',
    newsletter_placeholder: 'আপনার ইমেইল ঠিকানা লিখুন',
    newsletter_btn: 'সাবস্ক্রাইব',
    
    // Footer
    footer_description: 'শিক্ষা, স্বাস্থ্যসেবা এবং দক্ষতা উন্নয়নের মাধ্যমে বঞ্চিত শিশুদের জন্য সম্ভাবনা তৈরি।',
    footer_links_title: 'দ্রুত লিংক',
    footer_contact_title: 'যোগাযোগ',
    footer_address: 'মিরপুর, ঢাকা, বাংলাদেশ',
    footer_copyright: '© ২০২৪ সম্ভাবনা। সর্বস্বত্ব সংরক্ষিত।',
    
    // About Page
    about_title: 'আমাদের সম্পর্কে',
    about_subtitle: '২০১৬ সাল থেকে প্রতিটি শিশুর জন্য সম্ভাবনা তৈরি',
    about_mission_title: 'আমাদের লক্ষ্য',
    about_mission_text: 'সবার জন্য একটি উজ্জ্বল ভবিষ্যৎ গড়তে শিক্ষা, স্বাস্থ্যসেবা এবং দক্ষতা উন্নয়নের মাধ্যমে বঞ্চিত শিশুদের ক্ষমতায়ন।',
    about_vision_title: 'আমাদের ভিশন',
    about_vision_text: 'একটি বিশ্ব যেখানে প্রতিটি শিশু তাদের পটভূমি নির্বিশেষে মানসম্মত শিক্ষা ও সুযোগের অ্যাক্সেস পাবে।',
    about_journey_title: 'আমাদের যাত্রা',
    about_team_title: 'আমাদের টিম',
    
    // Programs Page
    programs_page_title: 'আমাদের কর্মসূচি',
    programs_page_subtitle: 'সমগ্রিক শিশু উন্নয়নের জন্য ব্যাপক সহায়তা',
    program_filter_all: 'সব',
    program_filter_education: 'শিক্ষা',
    program_filter_healthcare: 'স্বাস্থ্য',
    program_filter_skills: 'দক্ষতা',
    program_filter_emergency: 'জরুরি',
    program_btn_support: 'এই কর্মসূচি সমর্থন করুন',
    
    // Donate Page
    donate_title: 'দান করুন',
    donate_subtitle: 'আপনার উদারতা শিশুদের জীবনে স্থায়ী পরিবর্তন আনে',
    donate_select_amount: 'পরিমাণ নির্বাচন করুন',
    donate_custom_amount: 'অথবা কাস্টম পরিমাণ লিখুন:',
    donate_one_time: 'এককালীন',
    donate_monthly: 'মাসিক',
    donate_payment_method: 'পেমেন্ট পদ্ধতি',
    donate_impact_title: 'আপনার প্রভাব',
    donate_impact_500: '৳৫০০ = ১ শিশুর এক মাসের স্কুল সামগ্রী',
    donate_impact_1000: '৳১০০০ = মেডিকেল চেকআপ + ঔষধ',
    donate_impact_2000: '৳২০০০ = মাসিক শিক্ষা সহায়তা',
    donate_impact_5000: '৳৫০০০ = সম্পূর্ণ সহায়তা প্যাকেজ',
    donate_btn_proceed: 'পেমেন্ট করুন',
    
    // Volunteer Page
    volunteer_title: 'স্বেচ্ছাসেবক হন',
    volunteer_subtitle: 'পরিবর্তনকারীদের আমাদের কমিউনিটিতে যোগ দিন',
    volunteer_why_title: 'কেন স্বেচ্ছাসেবক হবেন?',
    volunteer_why_1: 'শিশুদের জীবনে সত্যিকারের পরিবর্তন আনুন',
    volunteer_why_2: 'মূল্যবান অভিজ্ঞতা অর্জন করুন',
    volunteer_why_3: 'মনোমিল থাকা মানুষের সাথে পরিচিত হন',
    volunteer_why_4: 'আপনার নেটওয়ার্ক তৈরি করুন',
    volunteer_form_title: 'নিবন্ধন ফর্ম',
    volunteer_form_name: 'পূর্ণ নাম *',
    volunteer_form_email: 'ইমেইল *',
    volunteer_form_phone: 'ফোন *',
    volunteer_form_address: 'ঠিকানা',
    volunteer_form_skills: 'দক্ষতা/আগ্রহ',
    volunteer_form_teaching: 'শিক্ষাদান',
    volunteer_form_medical: 'মেডিকেল',
    volunteer_form_events: 'ইভেন্ট ম্যানেজমেন্ট',
    volunteer_form_photo: 'ফটোগ্রাফি',
    volunteer_form_other: 'অন্যান্য',
    volunteer_form_availability: 'উপলব্ধতা',
    volunteer_form_weekdays: 'সপ্তাহের দিন',
    volunteer_form_weekends: 'সপ্তাহান্তে',
    volunteer_form_flexible: 'যেকোনো সময়',
    volunteer_form_message: 'বার্তা',
    volunteer_form_agree: 'আমি ব্যাকগ্রাউন্ড চেক করতে সম্মত',
    volunteer_form_submit: 'আবেদন জমা দিন',
    
    // Gallery Page
    gallery_title: 'ফটো গ্যালারি',
    gallery_subtitle: 'আশা ও পরিবর্তনের মুহূর্তগুলো ধরে রাখা',
    gallery_filter_all: 'সব',
    gallery_filter_programs: 'কর্মসূচি',
    gallery_filter_events: 'অনুষ্ঠান',
    gallery_filter_volunteers: 'স্বেচ্ছাসেবক',
    gallery_filter_stories: 'সফলতার গল্প',
    
    // Contact Page
    contact_title: 'যোগাযোগ করুন',
    contact_subtitle: 'যেকোনো প্রশ্ন বা সহায়তার জন্য আমাদের সাথে যোগাযোগ করুন',
    contact_form_name: 'আপনার নাম *',
    contact_form_email: 'আপনার ইমেইল *',
    contact_form_subject: 'বিষয় *',
    contact_form_message: 'আপনার বার্তা *',
    contact_form_submit: 'বার্তা পাঠান',
    contact_info_title: 'যোগাযোগের তথ্য',
    contact_office_hours: 'অফিস সময়',
    contact_office_time: 'রবি - বৃহস্পতি: সকাল ৯টা - বিকাল ৬টা',
    
    // Form Messages
    form_success: 'ধন্যবাদ! আপনার জমাটি গ্রহণ করা হয়েছে।',
    form_error: 'ওহো! কিছু ভুল হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
    form_required: 'এই ঘরটি পূরণ করা আবশ্যক',
    form_invalid_email: 'অনুগ্রহ করে একটি বৈধ ইমেইল ঠিকানা লিখুন'
  }
};

// Current language
let currentLang = localStorage.getItem('sombhabona-lang') || 'en';

/**
 * Initialize language switcher
 */
function initLanguage() {
  updatePageLanguage();
  
  // Language toggle buttons
  const langToggles = document.querySelectorAll('.language-toggle');
  langToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'bn' : 'en';
      localStorage.setItem('sombhabona-lang', currentLang);
      updatePageLanguage();
      updateToggleText();
    });
  });
  
  updateToggleText();
}

/**
 * Update all translatable elements on the page
 */
function updatePageLanguage() {
  const elements = document.querySelectorAll('[data-i18n]');
  
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[currentLang] && translations[currentLang][key]) {
      // Check if element has input/textarea
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        if (el.getAttribute('placeholder')) {
          el.setAttribute('placeholder', translations[currentLang][key]);
        } else {
          el.value = translations[currentLang][key];
        }
      } else {
        el.textContent = translations[currentLang][key];
      }
    }
  });
  
  // Update HTML lang attribute
  document.documentElement.lang = currentLang === 'bn' ? 'bn' : 'en';
  
  // Update page title if translation exists
  const pageTitle = document.querySelector('title[data-i18n]');
  if (pageTitle) {
    const key = pageTitle.getAttribute('data-i18n');
    if (translations[currentLang][key]) {
      document.title = translations[currentLang][key];
    }
  }
  
  // Trigger custom event for other scripts
  document.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: currentLang } }));
}

/**
 * Update toggle button text
 */
function updateToggleText() {
  const langToggles = document.querySelectorAll('.language-toggle');
  langToggles.forEach(toggle => {
    const textSpan = toggle.querySelector('.lang-text');
    if (textSpan) {
      textSpan.textContent = currentLang === 'en' ? 'বাংলা' : 'English';
    }
    toggle.setAttribute('title', currentLang === 'en' ? 'Switch to Bengali' : 'Switch to English');
  });
}

/**
 * Get translation for a key
 */
function t(key) {
  return translations[currentLang]?.[key] || translations['en']?.[key] || key;
}

/**
 * Set language programmatically
 */
function setLanguage(lang) {
  if (translations[lang]) {
    currentLang = lang;
    localStorage.setItem('sombhabona-lang', lang);
    updatePageLanguage();
    updateToggleText();
  }
}

/**
 * Get current language
 */
function getCurrentLanguage() {
  return currentLang;
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', initLanguage);

// Export functions
window.Language = {
  t,
  setLanguage,
  getCurrentLanguage,
  translations
};
