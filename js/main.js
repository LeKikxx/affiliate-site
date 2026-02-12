// 🎯 AFFILIATE SITE - JAVASCRIPT

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      nav.classList.toggle('active');
    });
  }
});

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Email Capture Form
const emailForm = document.querySelector('.email-capture form');
if (emailForm) {
  emailForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    
    if (email && isValidEmail(email)) {
      // Show success
      showNotification('Merci ! Check ton email pour le guide gratuit 🎁');
      this.reset();
    } else {
      showNotification('Merci d\'entrer un email valide', 'error');
    }
  });
}

// Email validation
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Notification System
function showNotification(message, type = 'success') {
  // Remove existing notification
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();
  
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <span>${message}</span>
    <button onclick="this.parentElement.remove()">×</button>
  `;
  
  // Add styles dynamically
  notification.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 15px 25px;
    background: ${type === 'success' ? '#10b981' : '#ef4444'};
    color: white;
    border-radius: 10px;
    display: flex;
    align-items: center;
    gap: 15px;
    z-index: 10000;
    animation: slideIn 0.3s ease;
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  `;
  
  document.body.appendChild(notification);
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      notification.style.animation = 'slideOut 0.3s ease forwards';
      setTimeout(() => notification.remove(), 300);
    }
  }, 5000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(style);

// Lazy Load Images
const lazyImages = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
      imageObserver.unobserve(img);
    }
  });
});

lazyImages.forEach(img => imageObserver.observe(img));

// Comparison Table Sort
const tableHeaders = document.querySelectorAll('.comparison-table th[data-sort]');
tableHeaders.forEach(header => {
  header.addEventListener('click', function() {
    const table = this.closest('table');
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    const index = Array.from(this.parentNode.children).indexOf(this);
    const ascending = !this.classList.contains('asc');
    
    // Reset other headers
    tableHeaders.forEach(h => {
      if (h !== this) {
        h.classList.remove('asc', 'desc');
      }
    });
    
    // Sort
    rows.sort((a, b) => {
      const aVal = a.children[index].textContent.trim();
      const bVal = b.children[index].textContent.trim();
      
      // Try numeric comparison
      const aNum = parseFloat(aVal.replace(/[^0-9.-]/g, ''));
      const bNum = parseFloat(bVal.replace(/[^0-9.-]/g, ''));
      
      if (!isNaN(aNum) && !isNaN(bNum)) {
        return ascending ? aNum - bNum : bNum - aNum;
      }
      
      return ascending ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    });
    
    // Toggle class
    this.classList.remove('asc', 'desc');
    this.classList.add(ascending ? 'asc' : 'desc');
    
    // Reorder
    tbody.append(...rows);
  });
});

// Search Functionality
const searchInput = document.querySelector('.search-input');
if (searchInput) {
  searchInput.addEventListener('input', function() {
    const query = this.value.toLowerCase();
    const cards = document.querySelectorAll('.card, .review-card');
    
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? 'block' : 'none';
    });
  });
}

// Affiliate Link Tracking (for demo)
const affiliateLinks = document.querySelectorAll('a[href*="affiliate"]');
affiliateLinks.forEach(link => {
  link.addEventListener('click', function() {
    // Track click (would send to analytics)
    console.log('Affiliate link clicked:', this.href);
  });
});

// Counter Animation
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.dataset.count);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            counter.textContent = target + (counter.dataset.suffix || '');
            clearInterval(timer);
          } else {
            counter.textContent = Math.floor(current) + (counter.dataset.suffix || '');
          }
        }, 16);
        
        observer.unobserve(counter);
      }
    });
  });
  
  counters.forEach(counter => observer.observe(counter));
}

// Initialize
document.addEventListener('DOMContentLoaded', animateCounters);

// Cookie Consent Banner
const cookieConsent = document.querySelector('.cookie-consent');
if (cookieConsent) {
  const acceptBtn = cookieConsent.querySelector('.accept-cookies');
  acceptBtn.addEventListener('click', function() {
    localStorage.setItem('cookiesAccepted', 'true');
    cookieConsent.style.display = 'none';
  });
  
  if (localStorage.getItem('cookiesAccepted')) {
    cookieConsent.style.display = 'none';
  }
}

// Back to Top Button
const backToTop = document.querySelector('.back-to-top');
if (backToTop) {
  window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
      backToTop.style.opacity = '1';
      backToTop.style.pointerEvents = 'auto';
    } else {
      backToTop.style.opacity = '0';
      backToTop.style.pointerEvents = 'none';
    }
  });
  
  backToTop.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

console.log('🎯 Affiliate Site JS Loaded');
