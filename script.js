document.addEventListener("DOMContentLoaded", () => {
  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll(".nav-link")
  const sections = document.querySelectorAll("section[id]")

  // Navigation click handlers
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const targetId = this.getAttribute("href").substring(1)
      const targetSection = document.getElementById(targetId)

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }

      // Update active nav link
      navLinks.forEach((nav) => nav.classList.remove("active"))
      this.classList.add("active")
    })
  })

  // Scroll-based navigation highlighting
  function updateActiveNav() {
    let current = ""
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100
      const sectionHeight = section.offsetHeight
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute("id")
      }
    })

    navLinks.forEach((link) => {
      link.classList.remove("active")
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active")
      }
    })
  }

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe elements for animation
  const animateElements = document.querySelectorAll(".stat-item, .film-card, .section-header")
  animateElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })

  // Film card interactions
  const filmCards = document.querySelectorAll(".film-card")
  filmCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.zIndex = "10"
    })

    card.addEventListener("mouseleave", function () {
      this.style.zIndex = "1"
    })

    card.addEventListener("click", function () {
      const filmName = this.dataset.film
      scrollToMovieDetails(filmName)
    })
  })

  function scrollToMovieDetails(filmName) {
    const sectionMap = {
      "your-name": "your-name-details",
      weathering: "weathering-details",
      suzume: "suzume-details",
    }

    const targetId = sectionMap[filmName]
    const targetSection = document.getElementById(targetId)

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  // Scroll event listeners
  let ticking = false
  function handleScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateActiveNav()
        ticking = false
      })
      ticking = true
    }
  }

  window.addEventListener("scroll", handleScroll)

  // Initial calls
  updateActiveNav()

  // Add loading animation
  document.body.style.opacity = "0"
  window.addEventListener("load", () => {
    document.body.style.transition = "opacity 0.5s ease"
    document.body.style.opacity = "1"
  })

  // Enhanced scroll indicator
  const scrollIndicator = document.querySelector(".scroll-indicator")
  if (scrollIndicator) {
    scrollIndicator.addEventListener("click", () => {
      window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth",
      })
    })
  }
})

// Add this at the end of your DOMContentLoaded event

// Function to set up a gallery
function setupGallery(gallery) {
  if (!gallery) return;
  const images = gallery.querySelectorAll('.gallery-image');
  const leftBtn = gallery.querySelector('.gallery-arrow.left');
  const rightBtn = gallery.querySelector('.gallery-arrow.right');
  let current = 0;

  function showImage(idx) {
    images.forEach((img, i) => {
      img.classList.toggle('active', i === idx);
    });
  }

  leftBtn.addEventListener('click', () => {
    current = (current - 1 + images.length) % images.length;
    showImage(current);
  });

  rightBtn.addEventListener('click', () => {
    current = (current + 1) % images.length;
    showImage(current);
  });

  showImage(current);
}

// Setup all galleries at once
document.querySelectorAll('.movie-gallery').forEach(gallery => {
    setupGallery(gallery);
});

document.addEventListener('DOMContentLoaded', function() {
    const music = document.getElementById('background-music');
    const toggleButton = document.getElementById('music-toggle-btn');
    const playIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>';
    const pauseIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>';

    // Attempt to play music automatically
    const playPromise = music.play();

    if (playPromise !== undefined) {
        playPromise.then(() => {
            // Autoplay succeeded
            toggleButton.innerHTML = pauseIcon;
        }).catch(error => {
            // Autoplay was prevented
            toggleButton.style.display = 'block'; // Show the button
            toggleButton.innerHTML = playIcon;
            console.log("Autoplay was blocked by the browser. A button has been provided for the user.");
        });
    }

    // Toggle play/pause on button click
    toggleButton.addEventListener('click', () => {
        if (music.paused) {
            music.play();
            toggleButton.innerHTML = pauseIcon;
        } else {
            music.pause();
            toggleButton.innerHTML = playIcon;
        }
    });

    // Hide the button initially and only show if autoplay fails
    toggleButton.style.display = 'none';
});