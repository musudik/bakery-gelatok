/**
 * GELATOK EISCAFE - Main JavaScript
 * Handles slideshow, language toggle, menu, gallery, and animations
 */

// ========================================
// TRANSLATIONS
// ========================================
const translations = {
  de: {
    // Navigation
    'nav.home': 'Startseite',
    'nav.flavors': 'Eissorten',
    'nav.menu': 'Eisbecher',
    'nav.gallery': 'Galerie',
    'nav.contact': 'Kontakt',
    
    // Hero
    'hero.tagline': 'Willkommen bei GELATOK',
    'hero.title': 'Handgemachtes Glück in jeder Kugel',
    'hero.subtitle': 'Entdecken Sie unsere cremigen Gelato-Kreationen, frischen Fruchtsorbets und erfrischenden Smoothies im Herzen von München-Blumenau.',
    'hero.cta': 'Unsere Eissorten entdecken',
    
    // About
    'about.title': 'Willkommen in unserem Eiscafé',
    'about.text1': 'Im Herzen von Blumenau erwartet Sie GELATOK EISCAFE – Ihr Ort für handgemachtes italienisches Gelato, erfrischende Fruchtsorbets und hausgemachte Smoothies.',
    'about.text2': 'Mit Leidenschaft und den besten Zutaten kreieren wir täglich frische Eiskreationen, die Groß und Klein begeistern. Genießen Sie die warme Atmosphäre auf unserer sonnigen Terrasse in der Terofalstraße.',
    'about.feature1': 'Frische Zutaten',
    'about.feature2': 'Mit Liebe gemacht',
    'about.feature3': 'Vegane Optionen',
    
    // Menu
    'menu.title': 'Unsere Eissorten',
    'menu.subtitle': 'Cremiges Gelato & erfrischende Sorbets',
    'menu.normal': 'Normal',
    'menu.large': 'Groß',
    'menu.gelato': 'Gelato Klassiker',
    'menu.vanilla': 'Vanille',
    'menu.vanilla_desc': 'Cremiges Bourbon-Vanille',
    'menu.chocolate': 'Schokolade',
    'menu.chocolate_desc': 'Belgische Edelschokolade',
    'menu.strawberry': 'Erdbeere',
    'menu.strawberry_desc': 'Frische Sommererdbeeren',
    'menu.pistachio': 'Pistazie',
    'menu.pistachio_desc': 'Sizilianische Pistazien',
    'menu.hazelnut': 'Haselnuss',
    'menu.hazelnut_desc': 'Piemontesische Haselnüsse',
    'menu.stracciatella': 'Stracciatella',
    'menu.stracciatella_desc': 'Vanille mit Schokoladensplittern',
    'menu.yogurt': 'Joghurt',
    'menu.yogurt_desc': 'Cremig-frisches Joghurteis',
    'menu.sorbets': 'Sorbets & Vegan',
    'menu.mango': 'Mango Sorbet',
    'menu.mango_desc': 'Tropische Alphonso-Mango',
    'menu.lemon': 'Zitronen Sorbet',
    'menu.lemon_desc': 'Erfrischende Amalfi-Zitronen',
    'menu.raspberry': 'Himbeer Sorbet',
    'menu.raspberry_desc': 'Intensive Waldhimbeeren',
    'menu.passion': 'Passionsfrucht',
    'menu.passion_desc': 'Exotisch-säuerlich',
    'menu.coconut': 'Kokos',
    'menu.coconut_desc': 'Cremige Kokosmilch',
    'menu.seasonal': 'Saisonsorte',
    'menu.seasonal_desc': 'Fragen Sie nach unserer aktuellen Kreation!',
    
    // Sundaes
    'sundae.title': 'Eisbecher & Getränke',
    'sundae.subtitle': 'Signature Kreationen & erfrischende Drinks',
    'sundae.sundaes': 'Eisbecher Spezialitäten',
    'sundae.spaghetti': 'Spaghetti Eis',
    'sundae.spaghetti_desc': 'Der deutsche Klassiker',
    'sundae.banana': 'Bananensplit',
    'sundae.banana_desc': 'Mit frischen Bananen & Sahne',
    'sundae.fruit': 'Früchtebecher',
    'sundae.fruit_desc': 'Saisonale Früchte & Sorbet',
    'sundae.amarena': 'Amarena Becher',
    'sundae.amarena_desc': 'Vanille mit Amarena-Kirschen',
    'sundae.drinks': 'Säfte & Smoothies',
    'sundae.orange': 'Frisch gepresster Orangensaft',
    'sundae.orange_desc': '100% frische Orangen',
    'sundae.berry': 'Mixed Berry Smoothie',
    'sundae.berry_desc': 'Erdbeere, Himbeere, Blaubeere',
    'sundae.protein': 'Protein Smoothie',
    'sundae.protein_desc': 'Banane, Erdnuss, Hafer',
    'sundae.mango_lassi': 'Mango Lassi',
    'sundae.mango_lassi_desc': 'Cremig-exotisch',
    
    // Gallery
    'gallery.title': 'Galerie',
    'gallery.subtitle': 'Einblicke in unser Eiscafé',
    'gallery.item1': 'Unsere Eistheke',
    'gallery.item1_desc': 'Täglich frische Kreationen',
    'gallery.item2': 'Cremiges Gelato',
    'gallery.item2_desc': 'Handgemacht mit Liebe',
    'gallery.item3': 'Perfekte Kugeln',
    'gallery.item3_desc': 'In knusprigen Waffeln',
    'gallery.item4': 'Eisbecher',
    'gallery.item4_desc': 'Kunstvoll angerichtet',
    'gallery.item5': 'Frische Früchte',
    'gallery.item5_desc': 'Für unsere Sorbets',
    'gallery.item6': 'Gemütliche Atmosphäre',
    'gallery.item6_desc': 'Im Herzen von Blumenau',
    
    // Reviews
    'reviews.title': 'Was unsere Gäste sagen',
    'reviews.review1': '"Das beste Eis in Blumenau! Die Pistazie schmeckt wie in Italien. Die Terrasse ist perfekt für sonnige Nachmittage."',
    'reviews.review2': '"Endlich ein Eiscafé mit veganen Optionen! Die Mango-Sorbet ist unglaublich. Sehr freundliches Personal."',
    'reviews.review3': '"Die Smoothies sind super frisch! Wir kommen jeden Samstag mit den Kindern. Angenehme Atmosphäre."',
    'reviews.review4': '"Das Spaghetti-Eis ist der Hammer! Genauso wie früher. Faire Preise und schneller Service."',
    
    // Footer
    'footer.tagline': 'Ihr Eiscafé im Herzen von Blumenau. Handgemachtes Gelato, frische Säfte und herzliche Gastfreundschaft seit 2020.',
    'footer.quick_links': 'Schnellzugriff',
    'footer.hours': 'Öffnungszeiten',
    'footer.weekdays': 'Mo - So: 09:00 - 21:00',
    'footer.holidays': 'Feiertage: 10:00 - 20:00',
    'footer.contact': 'Kontakt',
    'footer.directions': 'Route planen',
    'footer.rights': 'Alle Rechte vorbehalten.',
    'footer.impressum': 'Impressum',
    'footer.privacy': 'Datenschutz',
    
    // WhatsApp
    'whatsapp.tooltip': 'Eis vorbestellen',
    
    // Cookie
    'cookie.text': 'Wir verwenden Cookies, um Ihnen das beste Erlebnis auf unserer Website zu bieten.',
    'cookie.more': 'Mehr erfahren',
    'cookie.accept': 'Akzeptieren',
    'cookie.decline': 'Ablehnen'
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.flavors': 'Ice Cream Flavors',
    'nav.menu': 'Sundae Menu',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.tagline': 'Welcome to GELATOK',
    'hero.title': 'Handcrafted Happiness in Every Scoop',
    'hero.subtitle': 'Discover our creamy gelato creations, fresh fruit sorbets, and refreshing smoothies in the heart of Munich-Blumenau.',
    'hero.cta': 'Discover Our Flavors',
    
    // About
    'about.title': 'Welcome to Our Ice Cream Café',
    'about.text1': 'In the heart of Blumenau, GELATOK EISCAFE awaits you – your destination for handmade Italian gelato, refreshing fruit sorbets, and homemade smoothies.',
    'about.text2': 'With passion and the finest ingredients, we create fresh ice cream creations daily that delight young and old. Enjoy the warm atmosphere on our sunny terrace on Terofalstraße.',
    'about.feature1': 'Fresh Ingredients',
    'about.feature2': 'Made with Love',
    'about.feature3': 'Vegan Options',
    
    // Menu
    'menu.title': 'Our Flavors',
    'menu.subtitle': 'Creamy Gelato & Refreshing Sorbets',
    'menu.normal': 'Regular',
    'menu.large': 'Large',
    'menu.gelato': 'Classic Gelato',
    'menu.vanilla': 'Vanilla',
    'menu.vanilla_desc': 'Creamy Bourbon vanilla',
    'menu.chocolate': 'Chocolate',
    'menu.chocolate_desc': 'Belgian premium chocolate',
    'menu.strawberry': 'Strawberry',
    'menu.strawberry_desc': 'Fresh summer strawberries',
    'menu.pistachio': 'Pistachio',
    'menu.pistachio_desc': 'Sicilian pistachios',
    'menu.hazelnut': 'Hazelnut',
    'menu.hazelnut_desc': 'Piedmont hazelnuts',
    'menu.stracciatella': 'Stracciatella',
    'menu.stracciatella_desc': 'Vanilla with chocolate chips',
    'menu.yogurt': 'Yogurt',
    'menu.yogurt_desc': 'Creamy fresh yogurt ice cream',
    'menu.sorbets': 'Sorbets & Vegan',
    'menu.mango': 'Mango Sorbet',
    'menu.mango_desc': 'Tropical Alphonso mango',
    'menu.lemon': 'Lemon Sorbet',
    'menu.lemon_desc': 'Refreshing Amalfi lemons',
    'menu.raspberry': 'Raspberry Sorbet',
    'menu.raspberry_desc': 'Intense wild raspberries',
    'menu.passion': 'Passion Fruit',
    'menu.passion_desc': 'Exotic and tangy',
    'menu.coconut': 'Coconut',
    'menu.coconut_desc': 'Creamy coconut milk',
    'menu.seasonal': 'Seasonal Flavor',
    'menu.seasonal_desc': 'Ask about our current creation!',
    
    // Sundaes
    'sundae.title': 'Sundaes & Beverages',
    'sundae.subtitle': 'Signature Creations & Refreshing Drinks',
    'sundae.sundaes': 'Sundae Specialties',
    'sundae.spaghetti': 'Spaghetti Ice Cream',
    'sundae.spaghetti_desc': 'The German classic',
    'sundae.banana': 'Banana Split',
    'sundae.banana_desc': 'With fresh bananas & cream',
    'sundae.fruit': 'Fruit Cup',
    'sundae.fruit_desc': 'Seasonal fruits & sorbet',
    'sundae.amarena': 'Amarena Cup',
    'sundae.amarena_desc': 'Vanilla with Amarena cherries',
    'sundae.drinks': 'Juices & Smoothies',
    'sundae.orange': 'Freshly Squeezed Orange Juice',
    'sundae.orange_desc': '100% fresh oranges',
    'sundae.berry': 'Mixed Berry Smoothie',
    'sundae.berry_desc': 'Strawberry, raspberry, blueberry',
    'sundae.protein': 'Protein Smoothie',
    'sundae.protein_desc': 'Banana, peanut, oats',
    'sundae.mango_lassi': 'Mango Lassi',
    'sundae.mango_lassi_desc': 'Creamy and exotic',
    
    // Gallery
    'gallery.title': 'Gallery',
    'gallery.subtitle': 'Glimpses of Our Ice Cream Café',
    'gallery.item1': 'Our Display Case',
    'gallery.item1_desc': 'Fresh creations daily',
    'gallery.item2': 'Creamy Gelato',
    'gallery.item2_desc': 'Handmade with love',
    'gallery.item3': 'Perfect Scoops',
    'gallery.item3_desc': 'In crispy waffle cones',
    'gallery.item4': 'Sundaes',
    'gallery.item4_desc': 'Artfully presented',
    'gallery.item5': 'Fresh Fruits',
    'gallery.item5_desc': 'For our sorbets',
    'gallery.item6': 'Cozy Atmosphere',
    'gallery.item6_desc': 'In the heart of Blumenau',
    
    // Reviews
    'reviews.title': 'What Our Guests Say',
    'reviews.review1': '"The best ice cream in Blumenau! The pistachio tastes just like in Italy. The terrace is perfect for sunny afternoons."',
    'reviews.review2': '"Finally an ice cream café with vegan options! The mango sorbet is incredible. Very friendly staff."',
    'reviews.review3': '"The smoothies are super fresh! We come every Saturday with the kids. Pleasant atmosphere."',
    'reviews.review4': '"The spaghetti ice cream is amazing! Just like the old days. Fair prices and fast service."',
    
    // Footer
    'footer.tagline': 'Your ice cream café in the heart of Blumenau. Handmade gelato, fresh juices, and warm hospitality since 2020.',
    'footer.quick_links': 'Quick Links',
    'footer.hours': 'Opening Hours',
    'footer.weekdays': 'Mon - Sun: 9:00 AM - 9:00 PM',
    'footer.holidays': 'Holidays: 10:00 AM - 8:00 PM',
    'footer.contact': 'Contact',
    'footer.directions': 'Get Directions',
    'footer.rights': 'All rights reserved.',
    'footer.impressum': 'Legal Notice',
    'footer.privacy': 'Privacy Policy',
    
    // WhatsApp
    'whatsapp.tooltip': 'Pre-order Ice Cream',
    
    // Cookie
    'cookie.text': 'We use cookies to provide you with the best experience on our website.',
    'cookie.more': 'Learn more',
    'cookie.accept': 'Accept',
    'cookie.decline': 'Decline'
  }
};

// ========================================
// DOM ELEMENTS
// ========================================
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const langButtons = document.querySelectorAll('.lang-toggle button');
const heroSlideshow = document.getElementById('heroSlideshow');
const heroSlides = document.querySelectorAll('.hero-slide');
const sizeButtons = document.querySelectorAll('.size-btn');
const menuPrices = document.querySelectorAll('.menu-item-price[data-price-normal]');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const cookieConsent = document.getElementById('cookieConsent');
const cookieAccept = document.getElementById('cookieAccept');
const cookieDecline = document.getElementById('cookieDecline');

// ========================================
// STATE
// ========================================
let currentLang = localStorage.getItem('gelatok-lang') || 'de';
let currentSlide = 0;
let currentSize = 'normal';
let currentGalleryIndex = 0;
const galleryImages = [];

// Collect gallery images
galleryItems.forEach((item, index) => {
  const img = item.querySelector('img');
  if (img) {
    galleryImages.push(img.src);
  }
});

// ========================================
// INITIALIZATION
// ========================================
document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initSlideshow();
  initScrollEffects();
  initCookieConsent();
  initMenuItems();
});

// ========================================
// LANGUAGE TOGGLE
// ========================================
function initLanguage() {
  setLanguage(currentLang);
  
  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      setLanguage(lang);
    });
  });
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('gelatok-lang', lang);
  document.documentElement.lang = lang;
  
  // Update button states
  langButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  
  // Update all translatable elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
}

// ========================================
// MOBILE MENU
// ========================================
menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// ========================================
// NAVBAR SCROLL EFFECT
// ========================================
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ========================================
// HERO SLIDESHOW
// ========================================
function initSlideshow() {
  if (heroSlides.length <= 1) return;
  
  setInterval(() => {
    heroSlides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % heroSlides.length;
    heroSlides[currentSlide].classList.add('active');
  }, 5000);
}

// ========================================
// SIZE TOGGLE (Normal/Large)
// ========================================
sizeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    sizeButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentSize = btn.dataset.size;
    updatePrices();
  });
});

function updatePrices() {
  menuPrices.forEach(price => {
    const normalPrice = price.dataset.priceNormal;
    const grossPrice = price.dataset.priceGross;
    price.textContent = `€${currentSize === 'normal' ? normalPrice : grossPrice}`;
  });
}

// ========================================
// GALLERY LIGHTBOX
// ========================================
galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    currentGalleryIndex = index;
    openLightbox();
  });
});

function openLightbox() {
  lightboxImage.src = galleryImages[currentGalleryIndex];
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

lightboxPrev.addEventListener('click', (e) => {
  e.stopPropagation();
  currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
  lightboxImage.src = galleryImages[currentGalleryIndex];
});

lightboxNext.addEventListener('click', (e) => {
  e.stopPropagation();
  currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
  lightboxImage.src = galleryImages[currentGalleryIndex];
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lightboxPrev.click();
  if (e.key === 'ArrowRight') lightboxNext.click();
});

// ========================================
// SCROLL ANIMATIONS
// ========================================
function initScrollEffects() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe fade-in elements
  document.querySelectorAll('.fade-in-up').forEach(el => {
    observer.observe(el);
  });
}

// ========================================
// MENU ITEMS ANIMATION
// ========================================
function initMenuItems() {
  const menuItems = document.querySelectorAll('.menu-item');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  menuItems.forEach(item => {
    observer.observe(item);
  });
}

// ========================================
// COOKIE CONSENT
// ========================================
function initCookieConsent() {
  const consent = localStorage.getItem('gelatok-cookie-consent');
  
  if (!consent) {
    setTimeout(() => {
      cookieConsent.classList.add('active');
    }, 2000);
  }
}

cookieAccept.addEventListener('click', () => {
  localStorage.setItem('gelatok-cookie-consent', 'accepted');
  cookieConsent.classList.remove('active');
});

cookieDecline.addEventListener('click', () => {
  localStorage.setItem('gelatok-cookie-consent', 'declined');
  cookieConsent.classList.remove('active');
});

// ========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const navHeight = navbar.offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ========================================
// ACTIVE NAV LINK ON SCROLL
// ========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});
