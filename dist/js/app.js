// Application Logic for KR PATHAVAN TRADING COMPANY

const PRODUCTS = [
  {
    id: 'cashew-w240-1kg',
    name: 'Sailor’s W-240 Premium Cashew Nuts 1 kg',
    category: 'cashew-nuts',
    categoryLabel: 'Cashew Nuts',
    price: 999,
    originalPrice: 1200,
    rating: 4.9,
    reviews: 142,
    image: 'images/cashew-w240.png',
    badge: 'Best Seller',
    description: 'Jumbo King W-240 cashews handpicked for unmatched size, crunchiness and rich buttery sweetness. High in plant protein, magnesium and healthy fats.',
    specs: ['Grade: W-240 Jumbo', 'Origin: Ariyalur & Western Ghats', 'Packaging: Vacuum Sealed Air-tight Pack', 'Shelf Life: 9 Months']
  },
  {
    id: 'cashew-w240-500g',
    name: 'Sailor’s W-240 Premium Cashew Nuts 500 g',
    category: 'cashew-nuts',
    categoryLabel: 'Cashew Nuts',
    price: 499,
    originalPrice: 600,
    rating: 4.8,
    reviews: 89,
    image: 'images/cashew-w240-500.png',
    badge: 'Popular',
    description: 'Crisp whole W-240 cashew kernels in a 500g sealed pack. Ideal for direct snacking, festive gifting, and traditional South Indian sweets.',
    specs: ['Grade: W-240', 'Net Weight: 500 Grams', 'Quality: 100% Whole Kernels', 'Rich in Healthy Fats']
  },
  {
    id: 'cashew-w320-1kg',
    name: 'Sailor’s W-320 Premium Cashew Nuts 1 kg',
    category: 'cashew-nuts',
    categoryLabel: 'Cashew Nuts',
    price: 399,
    originalPrice: 500,
    rating: 4.7,
    reviews: 210,
    image: 'images/cashew-w320.png',
    badge: 'Hot Deal',
    description: 'The standard premium whole cashew nut worldwide (W-320). Perfect balance of size, count, natural sweetness, and irresistible crunch.',
    specs: ['Grade: W-320 Whole', 'Net Weight: 1 kg', 'Cleaned & Sorted', 'Wholesale Bulk Pack Available']
  },
  {
    id: 'cashew-w320-500g',
    name: 'Sailor’s W-320 Premium Cashew Nuts 500 g',
    category: 'cashew-nuts',
    categoryLabel: 'Cashew Nuts',
    price: 799,
    originalPrice: 1000,
    rating: 4.7,
    reviews: 64,
    image: 'images/cashew-w320.png',
    badge: 'Saver Pack',
    description: 'Selected whole W-320 kernels packed under strict hygienic conditions. Excellent for curries, sweets, payasam, and daily nutrition.',
    specs: ['Grade: W-320', 'Net Weight: 500 g', 'Zero Preservatives', '100% Natural Produce']
  },
  {
    id: 'dryfruits-mix-250g',
    name: 'KR Pathavan’s Mixed Dry Fruits & Nuts Box 250 g',
    category: 'cashew-nuts',
    categoryLabel: 'Healthy Snacks',
    price: 399,
    originalPrice: 499,
    rating: 4.9,
    reviews: 95,
    image: 'images/dryfruits-mix.png',
    badge: 'Healthy Choice',
    description: 'A nutrient-dense gourmet blend of jumbo cashews, California almonds, Afghani raisins, Iranian pistachios, and crispy walnut halves.',
    specs: ['Contents: Cashew, Almond, Walnut, Pista, Raisins', 'Weight: 250 Grams', 'Zero Added Salt / Sugar', 'Energy Booster']
  },
  {
    id: 'dryfruits-mix-500g',
    name: 'KR Pathavan’s Mixed Dry Fruits & Nuts Box 500 g',
    category: 'cashew-nuts',
    categoryLabel: 'Healthy Snacks',
    price: 800,
    originalPrice: 999,
    rating: 5.0,
    reviews: 118,
    image: 'images/dryfruits-mix.png',
    badge: 'Premium Gift',
    description: 'Luxury 500g assortment box of prime handpicked dry fruits and nuts. High in vitamins, omega-3, antioxidants, and pure natural flavor.',
    specs: ['Weight: 500 Grams Gift Pack', 'Assortment: 5 Royal Nuts & Dry Fruits', 'Premium Food Grade Box', 'Ideal for Festive & Corporate Gifting']
  },
  {
    id: 'venmalar-tea-250g',
    name: 'Venmalar Premium Tea 250 G',
    category: 'tea',
    categoryLabel: 'Nilgiris Tea',
    price: 110,
    originalPrice: 150,
    rating: 4.9,
    reviews: 340,
    image: 'images/venmalar-tea.png',
    badge: 'Top Pick',
    description: 'Directly sourced from the misty high-altitude plantations of the Nilgiris & Western Ghats. Delivers a vibrant amber color, deep aroma, and authentic South Indian tea taste.',
    specs: ['Source: Nilgiris & Western Ghats', 'Form: CTC Black Tea Powder', 'Net Weight: 250 Grams', 'Freshness Sealed Aroma Pack']
  },
  {
    id: 'venmalar-tea-blend',
    name: 'Venmalar Strong Heritage Masala Tea Blend 500 G',
    category: 'tea',
    categoryLabel: 'Nilgiris Tea',
    price: 220,
    originalPrice: 280,
    rating: 4.8,
    reviews: 175,
    image: 'images/banner-tea.png',
    badge: 'Authentic Flavor',
    description: 'Blended with natural cardamom, dry ginger, cloves, and premium high-grown tea leaves for an energizing morning cup that elevates your senses.',
    specs: ['Flavors: Cardamom & Spices Infused', 'Weight: 500 g Family Pack', '100% Pure Assam & Nilgiri Dust', 'Strong Kadak Brew']
  },
  {
    id: 'olympic-medal-2in',
    name: '2 Inch Olympic Designed Medal (Gold, Silver, Bronze) With Ribbon',
    category: 'medals',
    categoryLabel: 'Sports Medals',
    price: 12,
    originalPrice: 18,
    rating: 4.8,
    reviews: 520,
    image: 'images/olympic-medals.jpg',
    badge: 'Wholesale Favorite',
    description: 'Solid die-cast medal with embossed Olympic wreath pattern. Includes tricolor or custom-striped neck ribbon. Ideal for school sports days and inter-school tourneys.',
    specs: ['Diameter: 2.0 Inches (50mm)', 'Finish: Gold, Silver, Bronze', 'Includes: Soft Neck Ribbon', 'Bulk Discounts on 100+ pcs']
  },
  {
    id: 'olympic-medal-25in',
    name: '2.5 Inch Olympic Designed Medal (Gold, Silver, Bronze) With Ribbon',
    category: 'medals',
    categoryLabel: 'Sports Medals',
    price: 25,
    originalPrice: 36,
    rating: 4.9,
    reviews: 310,
    image: 'images/olympic-medals.jpg',
    badge: 'Championship Grade',
    description: 'Substantial 2.5-inch medal featuring intricate 3D detailing, polished rim, and heavy weight in the hand. Custom logo sticker or laser engraving available.',
    specs: ['Diameter: 2.5 Inches (65mm)', 'Weight: Heavy Solid Metal', 'Customization: Back/Front Logo Space', 'Ribbon: Premium Woven Satin']
  },
  {
    id: 'olympic-medal-3in',
    name: '3 Inch Olympic Designed Medal (Gold, Silver, Bronze) With Ribbon',
    category: 'medals',
    categoryLabel: 'Sports Medals',
    price: 30,
    originalPrice: 40,
    rating: 5.0,
    reviews: 440,
    image: 'images/banner-medals.png',
    badge: 'Trophy Grade',
    description: 'Prestigious 3-inch tournament medal crafted for state-level championships, athletic meets, and marathon winners. Striking metallic luster.',
    specs: ['Diameter: 3.0 Inches (75mm)', 'Premium Heavy Die-Cast Zinc Alloy', 'Extra-Wide Neck Lanyard', 'Protective Anti-Tarnish Coating']
  },
  {
    id: 'school-uniforms-bundle',
    name: 'School Uniforms & House T-Shirts (Custom Made)',
    category: 'institutional',
    categoryLabel: 'Institutional Supply',
    price: 280,
    originalPrice: 350,
    rating: 4.9,
    reviews: 86,
    image: 'images/promo-banner.png',
    badge: 'Bulk Order',
    description: 'High durability school uniforms, house division color T-shirts, track pants, and sports jerseys tailored with school crest embroidery and student names.',
    specs: ['Fabric: Bio-Washed Combed Cotton / Matty', 'Sizes: All Age Groups (Pre-KG to Higher Secondary)', 'Color Fastness: 100% Guaranteed', 'Custom Name & School Crest Print']
  },
  {
    id: 'custom-trophies-shields',
    name: 'Custom Trophies, Wooden Shields & Award Shawls',
    category: 'institutional',
    categoryLabel: 'Institutional Supply',
    price: 450,
    originalPrice: 650,
    rating: 4.9,
    reviews: 130,
    image: 'images/banner-medals.png',
    badge: 'Institutional',
    description: 'Customized wooden plaques, crystal and metallic trophies, velvet ceremonial shawls, and mementos for school annual days and sports meets.',
    specs: ['Material: Polished Sheesham Wood / Brass / Acrylic', 'Engraving: Metal Plate Laser Engraved', 'Free School Name Layout', 'Immediate Dispatch']
  },
  {
    id: 'caps-badges-flags',
    name: 'Custom School Caps, Badges & House Flags Set',
    category: 'institutional',
    categoryLabel: 'Institutional Supply',
    price: 65,
    originalPrice: 95,
    rating: 4.8,
    reviews: 94,
    image: 'images/hero-banner.png',
    badge: 'Custom Supply',
    description: 'Custom sports day house flags, student leader badges, blazer ties, and sun-protective printed sports caps with institutional branding.',
    specs: ['Flags: Satin / Polyester 3x2 ft & 4x6 ft', 'Badges: Pin-back & Magnetic Badges', 'Caps: Embroidered Cotton Caps', 'Fast Bulk Turnaround']
  }
];

// State Management
let cart = JSON.parse(localStorage.getItem('kr_cart') || '[]');
let currentCategory = 'all';
let searchQuery = '';
let activeDiscount = null;

// Company Configuration
const COMPANY_CONFIG = {
  name: 'KR PATHAVAN TRADING COMPANY',
  phone1: '+919994276190',
  phone1_display: '+91 9994276190',
  phone2: '+919360428764',
  phone2_display: '+91 9360428764',
  email1: 'krpathavantradingcompany7@gmail.com',
  email2: 'skkarthick1997@gmail.com',
  address: '43-A, Ulkottai Road, Pappankulam, Jayankondam, Udayarpalayam (Tk), Ariyalur (Dt), Tamil Nadu – 621802, India',
  gst: '33JDRPK3484F1Z4',
  ie_code: 'JDPRK3484F',
  fssai: '22433401000281',
  website: 'https://krpathavantc.com'
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
  setupEventListeners();
});

// Setup Events
function setupEventListeners() {
  // Mobile Nav Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Cart Drawer Toggles
  const cartBtn = document.getElementById('cartBtn');
  const cartBtnMobile = document.getElementById('cartBtnMobile');
  const cartDrawer = document.getElementById('cartDrawer');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartOverlay = document.getElementById('cartOverlay');

  const openCart = () => {
    cartDrawer.classList.remove('translate-x-full');
    cartOverlay.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  };

  const closeCart = () => {
    cartDrawer.classList.add('translate-x-full');
    cartOverlay.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  };

  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (cartBtnMobile) cartBtnMobile.addEventListener('click', openCart);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

  // Search input
  const searchInput = document.getElementById('productSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderProducts();
    });
  }

  // Category filter tabs
  const filterButtons = document.querySelectorAll('.category-filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => {
        b.classList.remove('bg-teal-700', 'text-white', 'shadow-md');
        b.classList.add('bg-white', 'text-slate-700', 'hover:bg-teal-50');
      });
      btn.classList.add('bg-teal-700', 'text-white', 'shadow-md');
      btn.classList.remove('bg-white', 'text-slate-700', 'hover:bg-teal-50');
      currentCategory = btn.getAttribute('data-category');
      renderProducts();
    });
  });

  // Apply Coupon Code
  const applyCouponBtn = document.getElementById('applyCouponBtn');
  const couponInput = document.getElementById('couponInput');
  if (applyCouponBtn && couponInput) {
    applyCouponBtn.addEventListener('click', () => {
      const code = couponInput.value.trim().toUpperCase();
      if (code === 'WELCOME5' || code === 'KR5') {
        activeDiscount = 0.05;
        showToast('5% Welcome Discount Applied Successfully! 🎉');
        updateCartUI();
      } else {
        showToast('Invalid Coupon Code. Try WELCOME5', 'error');
      }
    });
  }

  // Bulk Inquiry Form Submit
  const bulkForm = document.getElementById('bulkInquiryForm');
  if (bulkForm) {
    bulkForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleBulkInquiry(bulkForm);
    });
  }

  // Contact Form Submit
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleContactSubmit(contactForm);
    });
  }
}

// Render Products
function renderProducts() {
  const container = document.getElementById('productsGrid');
  if (!container) return;

  const filtered = PRODUCTS.filter(prod => {
    const matchesCategory = currentCategory === 'all' || prod.category === currentCategory;
    const matchesSearch = !searchQuery || 
      prod.name.toLowerCase().includes(searchQuery) ||
      prod.description.toLowerCase().includes(searchQuery) ||
      prod.categoryLabel.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center">
        <div class="inline-flex p-4 rounded-full bg-slate-100 text-slate-400 mb-3">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
        <h3 class="text-lg font-semibold text-slate-800">No products found</h3>
        <p class="text-sm text-slate-500 mt-1">Try adjusting your search query or switching categories.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(prod => {
    const discountPercent = Math.round(((prod.originalPrice - prod.price) / prod.originalPrice) * 100);
    return `
      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover-lift flex flex-col overflow-hidden group">
        <div class="relative bg-slate-50 aspect-square overflow-hidden flex items-center justify-center p-6 cursor-pointer" onclick="openProductModal('${prod.id}')">
          ${prod.badge ? `<span class="absolute top-3 left-3 bg-amber-500 text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm z-10">${prod.badge}</span>` : ''}
          <span class="absolute top-3 right-3 bg-red-100 text-red-700 text-[11px] font-bold px-2 py-0.5 rounded-full z-10">-${discountPercent}% OFF</span>
          <img src="${prod.image}" alt="${prod.name}" class="object-contain w-full h-full max-h-56 group-hover:scale-105 transition-transform duration-300">
        </div>
        
        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between text-xs text-slate-500 mb-1.5">
              <span class="font-medium text-teal-700 bg-teal-50 px-2 py-0.5 rounded">${prod.categoryLabel}</span>
              <span class="flex items-center text-amber-500 font-semibold">
                ★ ${prod.rating} <span class="text-slate-400 font-normal ml-1">(${prod.reviews})</span>
              </span>
            </div>
            
            <h3 class="font-bold text-slate-900 text-base leading-snug group-hover:text-teal-700 transition-colors line-clamp-2 cursor-pointer" onclick="openProductModal('${prod.id}')">
              ${prod.name}
            </h3>
            
            <p class="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
              ${prod.description}
            </p>
          </div>
          
          <div class="mt-4 pt-3 border-t border-slate-100">
            <div class="flex items-baseline gap-2 mb-3">
              <span class="text-xl font-extrabold text-slate-900">₹${prod.price.toLocaleString('en-IN')}</span>
              <span class="text-sm text-slate-400 line-through">₹${prod.originalPrice.toLocaleString('en-IN')}</span>
              <span class="text-[11px] font-semibold text-emerald-600 ml-auto">In Stock</span>
            </div>
            
            <div class="grid grid-cols-2 gap-2">
              <button onclick="addToCart('${prod.id}', 1)" class="w-full bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold py-2.5 px-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5 active:scale-95">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                </svg>
                Add to Cart
              </button>
              
              <button onclick="buyOnWhatsApp('${prod.id}')" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2.5 px-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5 active:scale-95">
                <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Cart Functions
function addToCart(productId, quantity = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity
    });
  }

  saveCart();
  updateCartUI();
  showToast(`Added "${product.name}" to your cart! 🛍️`);
}

function updateQuantity(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }

  saveCart();
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  updateCartUI();
  showToast('Item removed from cart');
}

function saveCart() {
  localStorage.setItem('kr_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = activeDiscount ? Math.round(subtotal * activeDiscount) : 0;
  const grandTotal = subtotal - discountAmount;

  // Header Counters
  const countEls = document.querySelectorAll('.cart-count-badge');
  countEls.forEach(el => {
    el.textContent = totalCount;
    el.classList.toggle('hidden', totalCount === 0);
  });

  const priceEls = document.querySelectorAll('.cart-header-price');
  priceEls.forEach(el => {
    el.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  });

  // Drawer list
  const cartItemsContainer = document.getElementById('cartDrawerItems');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const cartDiscountEl = document.getElementById('cartDiscount');
  const cartTotalEl = document.getElementById('cartTotal');
  const emptyCartState = document.getElementById('emptyCartState');
  const cartFooter = document.getElementById('cartFooter');

  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '';
    if (emptyCartState) emptyCartState.classList.remove('hidden');
    if (cartFooter) cartFooter.classList.add('hidden');
    return;
  }

  if (emptyCartState) emptyCartState.classList.add('hidden');
  if (cartFooter) cartFooter.classList.remove('hidden');

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="flex items-center gap-3.5 py-3.5 border-b border-slate-100">
      <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-contain bg-slate-50 p-1.5 rounded-xl border border-slate-200">
      <div class="flex-1 min-w-0">
        <h4 class="text-xs font-semibold text-slate-800 line-clamp-1">${item.name}</h4>
        <p class="text-xs text-teal-700 font-bold mt-0.5">₹${item.price.toLocaleString('en-IN')}</p>
        
        <div class="flex items-center gap-2 mt-2">
          <div class="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-white">
            <button onclick="updateQuantity('${item.id}', -1)" class="px-2 py-0.5 text-xs text-slate-600 hover:bg-slate-100 font-bold">-</button>
            <span class="px-2.5 py-0.5 text-xs font-medium text-slate-800">${item.quantity}</span>
            <button onclick="updateQuantity('${item.id}', 1)" class="px-2 py-0.5 text-xs text-slate-600 hover:bg-slate-100 font-bold">+</button>
          </div>
          <button onclick="removeFromCart('${item.id}')" class="text-slate-400 hover:text-red-500 text-xs ml-auto">
            Remove
          </button>
        </div>
      </div>
      <div class="text-right">
        <span class="text-xs font-bold text-slate-900">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
      </div>
    </div>
  `).join('');

  if (cartSubtotalEl) cartSubtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  if (cartDiscountEl) cartDiscountEl.textContent = `-₹${discountAmount.toLocaleString('en-IN')}`;
  if (cartTotalEl) cartTotalEl.textContent = `₹${grandTotal.toLocaleString('en-IN')}`;
}

// WhatsApp Checkout
function checkoutWhatsApp() {
  if (cart.length === 0) {
    showToast('Your cart is empty!', 'error');
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = activeDiscount ? Math.round(subtotal * activeDiscount) : 0;
  const grandTotal = subtotal - discountAmount;

  let message = `*NEW ORDER - KR PATHAVAN TRADING COMPANY*\n\n`;
  message += `*Items Ordered:*\n`;
  cart.forEach((item, index) => {
    message += `${index + 1}. ${item.name} x ${item.quantity} = ₹${(item.price * item.quantity).toLocaleString('en-IN')}\n`;
  });

  message += `\n*Subtotal:* ₹${subtotal.toLocaleString('en-IN')}`;
  if (discountAmount > 0) {
    message += `\n*Discount (5%):* -₹${discountAmount.toLocaleString('en-IN')}`;
  }
  message += `\n*Grand Total:* ₹${grandTotal.toLocaleString('en-IN')}\n\n`;
  message += `Please confirm my order and share bank transfer/UPI details for payment and delivery in India.\n`;
  message += `My Delivery Details:\nName: \nPhone: \nFull Address with Pincode: `;

  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${COMPANY_CONFIG.phone1}?text=${encoded}`, '_blank');
}

function buyOnWhatsApp(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  const message = `Hello *KR Pathavan Trading Company*,\nI am interested in ordering:\n\n*Product:* ${prod.name}\n*Price:* ₹${prod.price.toLocaleString('en-IN')} (Offer Price)\n*Reference:* https://krpathavantc.com\n\nPlease let me know availability, bulk pricing, and delivery timeline to my address.`;
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${COMPANY_CONFIG.phone1}?text=${encoded}`, '_blank');
}

// Product Quick View Modal
function openProductModal(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  const modal = document.getElementById('productDetailModal');
  const modalContent = document.getElementById('productDetailContent');
  if (!modal || !modalContent) return;

  const discountPercent = Math.round(((prod.originalPrice - prod.price) / prod.originalPrice) * 100);

  modalContent.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div class="bg-slate-50 p-6 rounded-2xl flex items-center justify-center border border-slate-200">
        <img src="${prod.image}" alt="${prod.name}" class="max-h-80 object-contain">
      </div>
      <div class="flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-2 mb-2">
            <span class="bg-teal-50 text-teal-800 text-xs font-semibold px-2.5 py-1 rounded">${prod.categoryLabel}</span>
            <span class="bg-red-50 text-red-600 text-xs font-bold px-2 py-0.5 rounded">-${discountPercent}% OFF</span>
            <span class="text-amber-500 text-xs font-bold">★ ${prod.rating} (${prod.reviews} reviews)</span>
          </div>
          
          <h2 class="text-2xl font-bold text-slate-900">${prod.name}</h2>
          
          <div class="flex items-baseline gap-3 my-4">
            <span class="text-3xl font-extrabold text-teal-700">₹${prod.price.toLocaleString('en-IN')}</span>
            <span class="text-lg text-slate-400 line-through">₹${prod.originalPrice.toLocaleString('en-IN')}</span>
            <span class="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Tax Included • Wholesale Price</span>
          </div>
          
          <p class="text-slate-600 text-sm leading-relaxed mb-4">${prod.description}</p>
          
          <div class="space-y-1.5 mb-6 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs text-slate-700">
            <div class="font-bold text-slate-900 mb-1">Key Specifications:</div>
            ${prod.specs.map(s => `<div class="flex items-center gap-2">
              <span class="text-teal-600">✓</span> <span>${s}</span>
            </div>`).join('')}
          </div>
        </div>
        
        <div class="space-y-3 pt-4 border-t border-slate-100">
          <div class="flex gap-3">
            <button onclick="addToCart('${prod.id}', 1); closeProductModal();" class="flex-1 bg-teal-700 hover:bg-teal-800 text-white font-semibold py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2">
              Add to Shopping Cart
            </button>
            <button onclick="buyOnWhatsApp('${prod.id}')" class="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2">
              WhatsApp Order
            </button>
          </div>
          <div class="text-[11px] text-center text-slate-500">
            GST Registered: 33JDRPK3484F1Z4 • All India Delivery • Safe Payments
          </div>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
}

function closeProductModal() {
  const modal = document.getElementById('productDetailModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }
}

// Bulk Inquiry Handler
function handleBulkInquiry(form) {
  const name = form.querySelector('[name="name"]').value.trim();
  const phone = form.querySelector('[name="phone"]').value.trim();
  const organization = form.querySelector('[name="organization"]').value.trim();
  const category = form.querySelector('[name="category"]').value;
  const quantity = form.querySelector('[name="quantity"]').value.trim();
  const notes = form.querySelector('[name="notes"]').value.trim();

  let message = `*BULK QUOTATION INQUIRY - KR PATHAVAN TRADING COMPANY*\n\n`;
  message += `*Contact Name:* ${name}\n`;
  message += `*Phone / WhatsApp:* ${phone}\n`;
  message += `*School / College / Organization:* ${organization || 'N/A'}\n`;
  message += `*Category Needed:* ${category}\n`;
  message += `*Estimated Quantity:* ${quantity || 'Flexible'}\n`;
  message += `*Custom Requirements:* ${notes || 'Looking for best wholesale prices & sample delivery'}\n\n`;
  message += `Please provide your formal quotation and product catalog.`;

  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${COMPANY_CONFIG.phone1}?text=${encoded}`, '_blank');

  showToast('Inquiry drafted! Redirecting to WhatsApp to send instantly... 🚀');
  form.reset();
}

// Contact Form Handler
function handleContactSubmit(form) {
  const name = form.querySelector('[name="cname"]').value.trim();
  const email = form.querySelector('[name="cemail"]').value.trim();
  const phone = form.querySelector('[name="cphone"]').value.trim();
  const messageText = form.querySelector('[name="cmessage"]').value.trim();

  let message = `*WEBSITE CONTACT MESSAGE - KR PATHAVAN TRADING COMPANY*\n\n`;
  message += `*From:* ${name}\n`;
  message += `*Phone:* ${phone}\n`;
  message += `*Email:* ${email}\n`;
  message += `*Message:*\n${messageText}\n`;

  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${COMPANY_CONFIG.phone1}?text=${encoded}`, '_blank');

  showToast('Thank you! Opening WhatsApp to connect with Mr. Karthickrajan...');
  form.reset();
}

// Policy Modal Toggles
function openPolicyModal(title, content) {
  const modal = document.getElementById('policyModal');
  const modalTitle = document.getElementById('policyModalTitle');
  const modalBody = document.getElementById('policyModalBody');

  if (modal && modalTitle && modalBody) {
    modalTitle.textContent = title;
    modalBody.innerHTML = content;
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  }
}

function closePolicyModal() {
  const modal = document.getElementById('policyModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }
}

// Show Toast
function showToast(message, type = 'success') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl shadow-xl text-sm font-semibold flex items-center gap-2 transform transition-all duration-300 pointer-events-none opacity-0 translate-y-4';
    document.body.appendChild(toast);
  }

  toast.className = `fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl shadow-xl text-sm font-semibold flex items-center gap-2 transform transition-all duration-300 pointer-events-none opacity-100 translate-y-0 ${
    type === 'error' ? 'bg-red-600 text-white' : 'bg-slate-900 text-white'
  }`;
  toast.innerHTML = `<span>${type === 'error' ? '⚠️' : '✓'}</span><span>${message}</span>`;

  setTimeout(() => {
    toast.classList.remove('opacity-100', 'translate-y-0');
    toast.classList.add('opacity-0', 'translate-y-4');
  }, 3500);
}
