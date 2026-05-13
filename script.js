/* ============================================
   SCRIPT.JS — Arōma Café
   All JavaScript in one file, organized by section

   TABLE OF CONTENTS:
   1. Navbar — scroll effect + mobile menu
   2. Menu Data — all 16 items
   3. Menu Render — builds cards from data
   4. Menu Filter — tab buttons
   5. Animations — scroll fade-in
   6. Contact Form — sends to backend
============================================ */


/* ============================================
   1. NAVBAR
============================================ */

// Add 'scrolled' class to navbar when user scrolls down 50px
// This triggers the frosted glass background effect in CSS
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Toggle mobile menu open/close
// Called by onclick="toggleMenu()" in the hamburger div
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('open');
}

// Close mobile menu when any nav link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});


/* ============================================
   2. MENU DATA
   Each item has: name, desc, price, category,
   badge (optional), img (url), tag
============================================ */

const menuItems = [
  {
    name: 'Signature Espresso',
    desc: 'Double shot of our house blend with notes of dark chocolate and citrus.',
    price: '₹180',
    category: 'coffee',
    badge: 'Bestseller',
    img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&q=90&fit=crop',
    tag: 'Hot'
  },
  {
    name: 'Cardamom Latte',
    desc: 'Creamy latte infused with fresh green cardamom — our signature creation.',
    price: '₹220',
    category: 'coffee',
    badge: '',
    img: 'https://images.unsplash.com/photo-1592663527359-cf6642f54cff?w=500&q=90&fit=crop',
    tag: 'Hot'
  },
  {
    name: 'Cold Brew',
    desc: '18-hour cold brewed concentrate served over ice. Smooth and bold.',
    price: '₹250',
    category: 'cold',
    badge: 'Fan Fav',
    img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=90&fit=crop',
    tag: 'Cold'
  },
  {
    name: 'Avocado Toast',
    desc: 'Smashed avo on sourdough, chilli flakes, lemon zest & microgreens.',
    price: '₹320',
    category: 'food',
    badge: '',
    img: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=500&q=90&fit=crop',
    tag: 'Veg'
  },
  {
    name: 'Banana Bread',
    desc: 'Homemade, moist banana bread with walnut crumble. Baked fresh daily.',
    price: '₹180',
    category: 'food',
    badge: 'Chef Pick',
    img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500&q=90&fit=crop',
    tag: 'Veg'
  },
  {
    name: 'Mango Cold Foam',
    desc: 'Chilled espresso topped with house-made Alphonso mango cold foam.',
    price: '₹280',
    category: 'cold',
    badge: 'Seasonal',
    img: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=500&q=90&fit=crop',
    tag: 'Cold'
  },
  {
    name: 'Flat White',
    desc: 'Velvety micro-foam milk poured over a ristretto shot. Pure simplicity.',
    price: '₹200',
    category: 'coffee',
    badge: '',
    img: 'https://images.unsplash.com/photo-1534040385115-33dcb3acba5b?w=500&q=90&fit=crop',
    tag: 'Hot'
  },
  {
    name: 'Loaded Sandwich',
    desc: 'Grilled paneer, roasted peppers, pesto mayo on artisan sourdough.',
    price: '₹280',
    category: 'food',
    badge: '',
    img: 'https://images.unsplash.com/photo-1567234669003-dce7a7a88821?w=500&q=90&fit=crop',
    tag: 'Veg'
  },
  {
    name: 'Cappuccino',
    desc: 'Classic Italian-style cappuccino with thick velvety foam and rich espresso.',
    price: '₹190',
    category: 'coffee',
    badge: '',
    img: 'https://images.unsplash.com/photo-1517959105821-eaf2591984ca?w=500&q=90&fit=crop',
    tag: 'Hot'
  },
  {
    name: 'Matcha Latte',
    desc: 'Japanese ceremonial grade matcha whisked with steamed oat milk.',
    price: '₹260',
    category: 'coffee',
    badge: 'New',
    img: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=500&q=90&fit=crop',
    tag: 'Hot'
  },
  {
    name: 'Watermelon Cooler',
    desc: 'Fresh watermelon juice blended with mint, lime & a hint of sea salt.',
    price: '₹220',
    category: 'cold',
    badge: '',
    img: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=500&q=90&fit=crop',
    tag: 'Cold'
  },
  {
    name: 'Iced Mocha',
    desc: 'Espresso, dark chocolate sauce & cold milk shaken over ice. Indulgent.',
    price: '₹270',
    category: 'cold',
    badge: '',
    img: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=500&q=90&fit=crop',
    tag: 'Cold'
  },
  {
    name: 'Eggs Benedict',
    desc: 'Poached eggs on toasted English muffin with house hollandaise sauce.',
    price: '₹380',
    category: 'food',
    badge: 'Weekend Special',
    img: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500&q=90&fit=crop',
    tag: 'Egg'
  },
  {
    name: 'Açaí Bowl',
    desc: 'Blended açaí topped with granola, fresh berries, banana & honey drizzle.',
    price: '₹350',
    category: 'food',
    badge: 'Healthy',
    img: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=500&q=90&fit=crop',
    tag: 'Veg'
  },
  {
    name: 'Croissant',
    desc: 'Flaky, golden, butter-layered croissant baked fresh every morning at 7 AM.',
    price: '₹160',
    category: 'food',
    badge: '',
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=90&fit=crop',
    tag: 'Veg'
  },
  {
    name: 'Affogato',
    desc: 'Two scoops of vanilla gelato drowned in a hot double espresso shot.',
    price: '₹230',
    category: 'coffee',
    badge: 'Must Try',
    img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&q=90&fit=crop',
    tag: 'Cold'
  }
];


/* ============================================
   3. MENU RENDER
   Builds HTML cards from the menuItems array
   and injects them into #menuGrid
============================================ */

function renderMenu(filter) {
  const grid = document.getElementById('menuGrid');

  // Filter items: if 'all' show everything, otherwise match category
  const items = filter === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === filter);

  // Build one HTML string for all cards using .map() + template literals
  grid.innerHTML = items.map(item => `
    <div class="menu-card">
      <div class="menu-card-img">
        <img
          src="${item.img}"
          alt="${item.name}"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=80&fit=crop'"
        />
        ${item.badge ? `<span class="menu-badge">${item.badge}</span>` : ''}
      </div>
      <div class="menu-card-body">
        <div class="menu-card-name">${item.name}</div>
        <div class="menu-card-desc">${item.desc}</div>
        <div class="menu-card-footer">
          <span class="menu-price">${item.price}</span>
          <span class="menu-tag">${item.tag}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// Run on page load — show all items by default
renderMenu('all');


/* ============================================
   4. MENU FILTER
   Called by onclick on each tab button
============================================ */

function filterMenu(category, clickedBtn) {
  // Remove 'active' from all tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  // Add 'active' to the button that was clicked
  clickedBtn.classList.add('active');

  // Re-render menu with new category filter
  renderMenu(category);
}


/* ============================================
   5. SCROLL ANIMATIONS
   Uses IntersectionObserver to watch .fade-in
   elements and adds .visible when they enter
   the viewport — triggering the CSS transition
============================================ */

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.12  // trigger when 12% of element is visible
});

// Watch all elements with the fade-in class
document.querySelectorAll('.fade-in').forEach(el => {
  observer.observe(el);
});


/* ============================================
   6. CONTACT FORM
   Collects form data and sends it to the
   backend API at POST /api/contact
============================================ */

const contactForm = document.getElementById('contactForm');
const formStatus  = document.getElementById('formStatus');

contactForm.addEventListener('submit', async (e) => {
  // Stop page from reloading on form submit
  e.preventDefault();

  // Collect values from all form fields
  const formData = {
    name:    document.getElementById('name').value,
    phone:   document.getElementById('phone').value,
    email:   document.getElementById('email').value,
    enquiry: document.getElementById('enquiry').value,
    message: document.getElementById('message').value
  };

  // Change button text while submitting
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  try {
    // Send data to backend (Node.js server)
    const response = await fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    const result = await response.json();

    if (response.ok) {
      // Show success message
      formStatus.textContent = '✅ Message sent! We will get back to you within 24 hours.';
      formStatus.className = 'form-status success';
      contactForm.reset();
    } else {
      throw new Error(result.message || 'Something went wrong');
    }

  } catch (error) {
    // Show error message
    formStatus.textContent = '❌ Could not send message. Please call us or WhatsApp instead.';
    formStatus.className = 'form-status error';
  }

  // Reset button
  submitBtn.textContent = 'Send Message';
  submitBtn.disabled = false;
});