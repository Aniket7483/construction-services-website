// Saraf Constrotech - Main JS
// Hamburger menu toggle
window.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.navbar ul');
  if (hamburger && navMenu) {
    // Accessibility improvements
    hamburger.setAttribute('aria-controls', 'navbar-menu');
    hamburger.setAttribute('aria-expanded', 'false');
    navMenu.setAttribute('id', 'navbar-menu');
    hamburger.addEventListener('click', function() {
      const expanded = hamburger.getAttribute('aria-expanded') === 'true';
      navMenu.classList.toggle('open');
      hamburger.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', String(!expanded));
    });
    // Allow keyboard access
    hamburger.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        hamburger.click();
      }
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Animated counters
  const counters = document.querySelectorAll('.counter-num');
  let countersAnimated = false;
  function animateCounters() {
    if (countersAnimated) return;
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      let count = 0;
      const increment = Math.ceil(target / 60);
      function update() {
        count += increment;
        if (count >= target) {
          counter.textContent = target + '+';
        } else {
          counter.textContent = count;
          requestAnimationFrame(update);
        }
      }
      update();
    });
    countersAnimated = true;
  }
  function isCountersVisible() {
    const section = document.querySelector('.counters-section');
    if (!section) return false;
    const rect = section.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
  }
  window.addEventListener('scroll', function() {
    if (isCountersVisible()) animateCounters();
  });
  if (isCountersVisible()) animateCounters();

  // Lightbox for portfolio
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const lightboxClose = lightbox.querySelector('.lightbox-close');
    document.querySelectorAll('.portfolio-item').forEach(item => {
      item.addEventListener('click', function() {
        lightbox.style.display = 'flex';
        lightboxImg.src = item.querySelector('img').src;
        lightboxCaption.textContent = item.querySelector('.portfolio-caption').textContent;
      });
    });
    lightboxClose.addEventListener('click', function() {
      lightbox.style.display = 'none';
      lightboxImg.src = '';
      lightboxCaption.textContent = '';
    });
    lightbox.addEventListener('click', function(e) {
      if (e.target === lightbox) {
        lightbox.style.display = 'none';
        lightboxImg.src = '';
        lightboxCaption.textContent = '';
      }
    });
  }

  // Testimonials slider (if present)
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.testimonial-btn.prev');
  const nextBtn = document.querySelector('.testimonial-btn.next');
  let current = 0;
  if (slides.length && prevBtn && nextBtn) {
    function showSlide(idx) {
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === idx);
      });
      current = idx;
    }
    function nextSlide() {
      showSlide((current + 1) % slides.length);
    }
    function prevSlide() {
      showSlide((current - 1 + slides.length) % slides.length);
    }
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    showSlide(0);
  }
});


  const filterButtons = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      const filterValue = button.getAttribute("data-filter");

      portfolioItems.forEach(item => {
        if (filterValue === "all" || item.classList.contains(filterValue)) {
          item.style.display = "block";
          item.style.opacity = "0";
          setTimeout(() => {
            item.style.opacity = "1";
          }, 50);
        } else {
          item.style.display = "none";
        }
      });
    });
  });