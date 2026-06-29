// config.js and reviews.js loaded globally in index.html

// ----------------------------------------------------
// 1. DATA: DIGITAL MENU
// ----------------------------------------------------
const MENU_DATA = [
  // Specialty Coffee
  { id: 1, name: "Indian Estate Pour-Over", category: "coffee", price: 149, isVeg: true, description: "Single-origin Arabica extracted slow with Western Ghats beans. Tasting notes: Dark chocolate, citrus." },
  { id: 2, name: "Iced Lavender Latte", category: "coffee", price: 179, isVeg: true, description: "Double shot espresso, cold whole milk, natural organic lavender syrup, served over ice." },
  { id: 3, name: "Signature Cold Brew", category: "coffee", price: 169, isVeg: true, description: "Steeped cold for 18 hours. Smooth, bold, and served with a splash of sweet organic cream." },
  { id: 4, name: "Traditional Espresso", category: "coffee", price: 99, isVeg: true, description: "Full-bodied double shot extracted under precise pressure with a thick, golden crema." },
  
  // Teas & Drinks
  { id: 5, name: "Kulhad Cardamom Tea", category: "tea", price: 49, isVeg: true, description: "Premium Assam tea brewed with freshly crushed cardamom pods and organic milk in unglazed clay cups." },
  { id: 6, name: "Organic Mango Lassi", category: "tea", price: 119, isVeg: true, description: "Thick, churned yogurt mixed with organic Alphonso mango pulp and saffron strands." },
  { id: 7, name: "Masala Lime Soda", category: "tea", price: 79, isVeg: true, description: "Fizzy club soda, freshly squeezed lime, pink salt, and a proprietary cumin spice mix." },
  
  // Artisanal Pizza
  { id: 8, name: "Balsamic Burrata Pizza", category: "pizza", price: 349, isVeg: true, description: "Sourdough crust, san marzano tomatoes, fresh burrata, garden basil, aged balsamic glaze." },
  { id: 9, name: "Tandoori Chicken Pizza", category: "pizza", price: 399, isVeg: false, description: "Hand-stretched sourdough topped with spiced tandoori chicken chunks, red onions, and mint yogurt drizzle." },
  { id: 10, name: "Charred Paneer Tikka Pizza", category: "pizza", price: 369, isVeg: true, description: "Wood-fired crust with marinara, clay-oven charred paneer tikka cubes, bell peppers, and fresh cilantro." },

  // Starters & Tandoor
  { id: 11, name: "Gourmet Malai Paneer Tikka", category: "starters", price: 249, isVeg: true, description: "Fresh cottage cheese marinated in cardamom cream, yogurt, and hand-ground spices, clay-oven grilled." },
  { id: 12, name: "Doi Kabab (4pc)", category: "starters", price: 239, isVeg: true, description: "Velvety hung yogurt patties mixed with green chilies and coriander, crispy fried." },
  { id: 13, name: "Basundhara Chicken Tikka", category: "starters", price: 279, isVeg: false, description: "Juicy chicken thighs marinated in red Kashmiri chili paste and yogurt, roasted to perfection in our clay tandoor." },
  { id: 14, name: "Crispy Chicken Pakora", category: "starters", price: 199, isVeg: false, description: "Golden-fried chicken strips marinated in ginger, garlic, and home spices, served with fresh mint chutney." },

  // Main Courses
  { id: 15, name: "Basundhara Special Biryani", category: "main", price: 179, isVeg: false, description: "Aromatic basmati rice cooked in layers with juicy chicken, soft potato, boiled egg, and secret spices in clay handi." },
  { id: 16, name: "Mutton Handi Biryani", category: "main", price: 249, isVeg: false, description: "Slow-cooked fragrant rice with tender chunks of local goat meat, saffron, and fresh mint leaves." },
  { id: 17, name: "Creamy Chicken Varta", category: "main", price: 259, isVeg: false, description: "Shredded clay-oven chicken slow-simmered in a rich cashew gravy infused with soft eggs." },
  { id: 18, name: "Slow Cooked Dal Makhani", category: "main", price: 189, isVeg: true, description: "Black lentils simmered overnight with butter and fresh cream, seasoned with subtle spices." },

  // Organic Desserts
  { id: 19, name: "Baked Saffron Mihidana Tart", category: "desserts", price: 149, isVeg: true, description: "Modern pastry tart stuffed with sweet Bengali mihidana and topped with saffron pistachio cream." },
  { id: 20, name: "Pistachio Cream Cheesecake", category: "desserts", price: 189, isVeg: true, description: "Cream cheese cold-set with crushed organic pistachios and a hint of green cardamom on a biscuit crust." }
];

// ----------------------------------------------------
// 2. STATE MANAGEMENT
// ----------------------------------------------------
let activeCategory = 'all';
let searchQuery = '';

// ----------------------------------------------------
// 3. INITIALIZATION & LAYOUT BUILDERS
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  applyConfigDesignTokens();
  setupNavigationDrawer();
  renderDigitalMenuGrid();
  setupMenuControls();
  setupFAQAccordion();
  setupReservationForm();
  setupScrollAnimations();

  // Instantiate Reusable & Configurable Google Reputation System
  new ReviewReputationSystem('review-system-mount', CONFIG.REVIEW_CONFIG);
  
  // Header scroll transition handler
  window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
});

// Configure client dynamic parameters
function applyConfigDesignTokens() {
  if (CONFIG.theme) {
    const r = document.documentElement;
    if (CONFIG.theme.primaryColor) r.style.setProperty('--primary', CONFIG.theme.primaryColor);
    if (CONFIG.theme.secondaryColor) r.style.setProperty('--secondary', CONFIG.theme.secondaryColor);
    if (CONFIG.theme.accentColor) r.style.setProperty('--accent', CONFIG.theme.accentColor);
    if (CONFIG.theme.backgroundDark) r.style.setProperty('--bg-dark', CONFIG.theme.backgroundDark);
    if (CONFIG.theme.backgroundLight) r.style.setProperty('--bg-cream', CONFIG.theme.backgroundLight);
    if (CONFIG.theme.surfaceLight) r.style.setProperty('--bg-ivory', CONFIG.theme.surfaceLight);
  }

  // Update navbar wordmarks
  const splitName = CONFIG.businessName.split(' ');
  document.querySelectorAll('.logo-main').forEach(el => el.textContent = splitName[0].toUpperCase());
  document.querySelectorAll('.logo-sub').forEach(el => {
    if (splitName.length > 1) {
      el.textContent = splitName.slice(1).join(' ').toUpperCase();
    } else {
      el.textContent = 'HAVELI';
    }
  });
}

// ----------------------------------------------------
// 4. NAVIGATION DRAWER & NAVIGATION ACTIVE LINKS
// ----------------------------------------------------
function setupNavigationDrawer() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  const links = document.querySelectorAll('.nav-link');

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    toggle.classList.toggle('open');
    nav.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !toggle.contains(e.target) && nav.classList.contains('open')) {
      toggle.classList.remove('open');
      nav.classList.remove('open');
    }
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      nav.classList.remove('open');
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Track scroll position to update active navbar links
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    let activeId = 'hero';
    const scrollPos = window.scrollY + 120; // offset

    sections.forEach(sec => {
      if (sec.offsetTop <= scrollPos && (sec.offsetTop + sec.offsetHeight) > scrollPos) {
        activeId = sec.getAttribute('id');
      }
    });

    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${activeId}`) {
        link.classList.add('active');
      }
    });
  });
}

// ----------------------------------------------------
// 5. TOAST NOTIFICATIONS (FOR OTHER CORE MODULES)
// ----------------------------------------------------
function showNotification(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span>${type === 'success' ? '✓' : 'ℹ'}</span>
    <div style="font-weight: 500;">${message}</div>
  `;

  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 50);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

// ----------------------------------------------------
// 6. COMPLETE DIGITAL MENU ACTIONS
// ----------------------------------------------------
function renderDigitalMenuGrid() {
  const grid = document.getElementById('menu-grid');
  const empty = document.getElementById('menu-no-results');
  if (!grid) return;

  // Filter items matching state
  const items = MENU_DATA.filter(item => {
    const matchesCategory = (activeCategory === 'all' || item.category === activeCategory);
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = '';

  if (items.length === 0) {
    empty.style.display = 'block';
    grid.style.display = 'none';
  } else {
    empty.style.display = 'none';
    grid.style.display = 'grid';

    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'menu-item-card';
      const orderMessage = encodeURIComponent(`Hello Basundhara Haveli, I would like to order "${item.name}" (Price: ₹${item.price}) for pickup/dining.`);
      
      card.innerHTML = `
        <div class="menu-item-details">
          <div class="menu-item-header">
            <span class="diet-indicator ${item.isVeg ? 'veg' : 'non-veg'}"></span>
            <h4 class="menu-item-name">${item.name}</h4>
          </div>
          <p class="menu-item-description">${item.description}</p>
          <div class="menu-item-footer">
            <span class="menu-item-price">₹${item.price}</span>
            <a href="https://wa.me/${CONFIG.whatsapp}?text=${orderMessage}" target="_blank" class="menu-whatsapp-btn" title="Order on WhatsApp">
              💬
            </a>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  }
}

function setupMenuControls() {
  const search = document.getElementById('menu-search');
  const clearBtn = document.getElementById('menu-clear-search');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const resetBtn = document.getElementById('btn-reset-menu');

  if (search) {
    search.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      clearBtn.style.display = searchQuery.length > 0 ? 'block' : 'none';
      renderDigitalMenuGrid();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      search.value = '';
      searchQuery = '';
      clearBtn.style.display = 'none';
      renderDigitalMenuGrid();
      search.focus();
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-category');
      renderDigitalMenuGrid();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      search.value = '';
      searchQuery = '';
      clearBtn.style.display = 'none';
      filterBtns.forEach(b => b.classList.remove('active'));
      document.querySelector('[data-category="all"]').classList.add('active');
      activeCategory = 'all';
      renderDigitalMenuGrid();
    });
  }
}

// ----------------------------------------------------
// 7. FAQ ACCORDION SYSTEM
// ----------------------------------------------------
function setupFAQAccordion() {
  const triggers = document.querySelectorAll('.faq-trigger');
  
  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const parent = trigger.parentElement;
      const isActive = parent.classList.contains('active');
      
      // Close all other accordion items
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });

      if (!isActive) {
        parent.classList.add('active');
      }
    });
  });
}

// ----------------------------------------------------
// 8. TABLE RESERVATIONS
// ----------------------------------------------------
function setupReservationForm() {
  const form = document.getElementById('table-booking-form');
  if (!form) return;

  // Restrict calendar picker date to today and future
  const dateInput = document.getElementById('book-date');
  if (dateInput) {
    const todayStr = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', todayStr);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('book-name').value;
    const phone = document.getElementById('book-phone').value;
    const guests = document.getElementById('book-guests').value;
    const date = document.getElementById('book-date').value;
    const time = document.getElementById('book-time').value;
    const seating = document.getElementById('book-seating').value;
    const notes = document.getElementById('book-notes').value || "None";

    const seatingLabels = {
      'no-preference': "First Available / No Preference",
      'garden': "Lush Garden Lawn (Open-Air)",
      'rooftop': "Sunset Rooftop Deck (Sky Dining)",
      'hall': "Indoor AC Family Lounge"
    };

    const reservationMsg = `📅 Basundhara Haveli Table Reservation Request\n\n` +
                           `👤 Guest Name: ${name}\n` +
                           `📞 Contact Phone: ${phone}\n` +
                           `👥 Party Size: ${guests} Person(s)\n` +
                           `📅 Date: ${date}\n` +
                           `🕒 Time: ${time}\n` +
                           `🛋️ Seating Preference: ${seatingLabels[seating]}\n` +
                           `📝 Special Requests/Notes:\n"${notes}"\n\n` +
                           `Please confirm availability. Thank you!`;

    const whatsappURL = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(reservationMsg)}`;
    
    showNotification("Redirecting you to WhatsApp to send reservation request...", "success");

    setTimeout(() => {
      window.open(whatsappURL, '_blank');
      form.reset();
    }, 1200);
  });
}

// ----------------------------------------------------
// 9. SCROLL ANIMATION (INTERSECTION OBSERVER)
// ----------------------------------------------------
function setupScrollAnimations() {
  const elements = document.querySelectorAll('.fade-up');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target); // trigger only once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  elements.forEach(el => observer.observe(el));
}
