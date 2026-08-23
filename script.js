/**
 * GONOSHASTHAYA PHA - VANILLA JAVASCRIPT CONTROLLER
 * Fully responsive, accessible frontend interactions.
 */

document.addEventListener('DOMContentLoaded', () => {

  // 1. SCROLL PROGRESS INDICATOR
  const scrollProgress = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalHeight) * 100;
    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }
  });

  // 2. MOBILE NAVIGATION DRAWER
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      hamburger.classList.toggle('open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('open');
      });
    });
  }

  // 3. ACTIVE NAVIGATION HIGHLIGHTING ON SCROLL
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');
      const navTarget = document.querySelector(`.nav-list a[href*=${sectionId}]`);

      if (navTarget) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navTarget.classList.add('active');
        } else {
          navTarget.classList.remove('active');
        }
      }
    });
  });

  // 4. ANIMATED STATISTICS COUNTERS
  const counters = document.querySelectorAll('.counter');
  let animated = false;

  const runCounters = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const speed = 200;
      const updateCount = () => {
        const count = +counter.innerText;
        const inc = target / speed;
        if (count < target) {
          counter.innerText = Math.ceil(count + inc);
          setTimeout(updateCount, 15);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  };

  window.addEventListener('scroll', () => {
    const confSection = document.getElementById('conference');
    if (confSection && !animated) {
      const pos = confSection.getBoundingClientRect();
      if (pos.top < window.innerHeight && pos.bottom >= 0) {
        runCounters();
        animated = true;
      }
    }
  });

  // 5. ACCOMMODATION ROOM FILTERING
  const filterBtns = document.querySelectorAll('.filter-btn');
  const roomCards = document.querySelectorAll('.room-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      roomCards.forEach(card => {
        if (filter === 'all') {
          card.classList.remove('hide');
        } else {
          const categories = card.getAttribute('data-category').split(' ');
          if (categories.includes(filter)) {
            card.classList.remove('hide');
          } else {
            card.classList.add('hide');
          }
        }
      });
    });
  });

  // 6. FOOD PACKAGE & RATE TABS SYSTEM
  const setupTabs = (tabContainerSelector) => {
    const containers = document.querySelectorAll(tabContainerSelector);
    containers.forEach(container => {
      const tabBtns = container.querySelectorAll('.tab-btn');
      const tabContents = container.querySelectorAll('.tab-content');

      tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          tabBtns.forEach(b => b.classList.remove('active'));
          tabContents.forEach(c => c.classList.remove('active'));

          btn.classList.add('active');
          const targetId = `tab-${btn.getAttribute('data-tab')}`;
          const targetContent = container.querySelector(`#${targetId}`);
          if (targetContent) targetContent.classList.add('active');
        });
      });
    });
  };
  setupTabs('.tabs-container');

  // 7. SEARCHABLE FACILITIES FILTER
  const facilitySearch = document.getElementById('facility-search');
  const facilityPills = document.querySelectorAll('.facility-pill');

  if (facilitySearch) {
    facilitySearch.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      facilityPills.forEach(pill => {
        const name = pill.getAttribute('data-name').toLowerCase();
        if (name.includes(query)) {
          pill.classList.remove('hide');
        } else {
          pill.classList.add('hide');
        }
      });
    });
  }

  // 8. COPY TO CLIPBOARD FUNCTIONALITY
  const copyAccBtn = document.getElementById('btn-copy-acc');
  const accNumElem = document.getElementById('acc-num');

  if (copyAccBtn && accNumElem) {
    copyAccBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(accNumElem.innerText.trim()).then(() => {
        const origText = copyAccBtn.innerText;
        copyAccBtn.innerText = 'Copied!';
        setTimeout(() => copyAccBtn.innerText = origText, 2000);
      });
    });
  }

  window.copyText = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      alert(`Copied: ${text}`);
    });
  };

  // 9. GALLERY FILTERING & LIGHTBOX
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxPh = document.getElementById('lightbox-ph');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentGalleryIndex = 0;
  let visibleGalleryItems = [...galleryItems];

  galleryFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      galleryFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-gfilter');
      visibleGalleryItems = [];

      galleryItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-gcategory') === filter) {
          item.classList.remove('hide');
          visibleGalleryItems.push(item);
        } else {
          item.classList.add('hide');
        }
      });
    });
  });

  const openLightbox = (index) => {
    currentGalleryIndex = index;
    const item = visibleGalleryItems[currentGalleryIndex];
    const caption = item.getAttribute('data-caption');
    const phContent = item.querySelector('.gallery-placeholder').innerHTML;

    lightboxPh.innerHTML = phContent;
    lightboxCaption.innerText = caption;
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
  };

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const idx = visibleGalleryItems.indexOf(item);
      if (idx !== -1) openLightbox(idx);
    });
  });

  const closeLightboxFunc = () => {
    if (lightbox) {
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  };

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightboxFunc);

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
      currentGalleryIndex = (currentGalleryIndex - 1 + visibleGalleryItems.length) % visibleGalleryItems.length;
      openLightbox(currentGalleryIndex);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
      currentGalleryIndex = (currentGalleryIndex + 1) % visibleGalleryItems.length;
      openLightbox(currentGalleryIndex);
    });
  }

  // Keyboard accessibility for lightbox/modal
  document.addEventListener('keydown', (e) => {
    if (lightbox && lightbox.classList.contains('active')) {
      if (e.key === 'Escape') closeLightboxFunc();
      if (e.key === 'ArrowLeft') lightboxPrev.click();
      if (e.key === 'ArrowRight') lightboxNext.click();
    }
  });

  // 10. FRONTEND BOOKING FORM VALIDATION & MODAL
  const bookingForm = document.getElementById('booking-form');
  const successModal = document.getElementById('success-modal');
  const modalClose = document.getElementById('modal-close');
  const modalOkBtn = document.getElementById('modal-ok-btn');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Validate required fields
      const requiredInputs = bookingForm.querySelectorAll('[required]');
      requiredInputs.forEach(input => {
        const formGroup = input.parentElement;
        if (!input.value.trim()) {
          formGroup.classList.add('error');
          isValid = false;
        } else {
          formGroup.classList.remove('error');
        }
      });

      if (isValid) {
        // Show success modal without server submission
        if (successModal) {
          successModal.classList.add('active');
          successModal.setAttribute('aria-hidden', 'false');
        }
        bookingForm.reset();
      }
    });
  }

  const closeModalFunc = () => {
    if (successModal) {
      successModal.classList.remove('active');
      successModal.setAttribute('aria-hidden', 'true');
    }
  };

  if (modalClose) modalClose.addEventListener('click', closeModalFunc);
  if (modalOkBtn) modalOkBtn.addEventListener('click', closeModalFunc);

  // 11. BACK TO TOP BUTTON
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});