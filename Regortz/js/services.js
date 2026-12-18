// Enhanced Services Slider with Intersection Observer
;(() => {
  // Global slider object
  window.ServicesSlider = {
    currentSlide: 0,
    totalSlides: 5, // Updated from 3 to 5 slides
    autoSlideTimer: null,
    isPlaying: false,
    hasBeenViewed: false,
    observer: null,

    // Initialize the slider
    init: function () {
      console.log("🚀 Initializing Services Slider with Intersection Observer...")

      // Clean up any existing timers
      this.cleanup()

      // Set up intersection observer
      this.setupIntersectionObserver()

      // Set up event listeners
      this.setupEvents()

      console.log("✅ Services Slider Ready! Waiting for section to be viewed...")
    },

    // Set up Intersection Observer to detect when services section is visible
    setupIntersectionObserver: function () {
      const servicesSection = document.getElementById("services-section")

      if (!servicesSection) {
        console.warn("Services section not found!")
        return
      }

      // Create intersection observer
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              console.log("🎯 Services section is now visible!")

              // Reset to first slide and start animation
              this.resetAndStart()
            } else {
              console.log("👋 Services section is no longer visible")

              // Stop the slider when section is not visible
              this.pause()
            }
          })
        },
        {
          threshold: 0.3, // Trigger when 30% of the section is visible
          rootMargin: "0px 0px -50px 0px", // Add some margin for better UX
        },
      )

      // Start observing the services section
      this.observer.observe(servicesSection)
    },

    // Reset slider to first slide and start animation
    resetAndStart: function () {
      console.log("🔄 Resetting slider to first slide and starting...")

      // Always reset to first slide when section comes into view
      this.currentSlide = 0
      this.updateSlider()

      // Start auto-slide
      this.startAutoSlide()
    },

    // Clean up timers and observers
    cleanup: function () {
      if (this.autoSlideTimer) {
        clearInterval(this.autoSlideTimer)
        this.autoSlideTimer = null
      }

      if (this.observer) {
        this.observer.disconnect()
        this.observer = null
      }
    },

    // Set up all event listeners
    setupEvents: function () {
      // Dot navigation
      const dots = document.querySelectorAll(".mil-nav-dot")
      dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
          this.goToSlide(index)
          this.pauseAndResume()
        })
      })

      // Hover pause/resume
      const container = document.querySelector(".mil-services-slider-container")
      if (container) {
        container.addEventListener("mouseenter", () => {
          this.pause()
        })

        container.addEventListener("mouseleave", () => {
          this.resume()
        })
      }

      // Page visibility handling
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          this.pause()
        } else {
          // Only resume if services section is visible
          const servicesSection = document.getElementById("services-section")
          if (servicesSection && this.isElementInViewport(servicesSection)) {
            this.resume()
          }
        }
      })

      // Window focus/blur
      window.addEventListener("blur", () => {
        this.pause()
      })

      window.addEventListener("focus", () => {
        // Only resume if services section is visible
        const servicesSection = document.getElementById("services-section")
        if (servicesSection && this.isElementInViewport(servicesSection)) {
          this.resume()
        }
      })
    },

    // Check if element is in viewport
    isElementInViewport: (element) => {
      const rect = element.getBoundingClientRect()
      return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
      )
    },

    // Update slider position and dots
    updateSlider: function () {
      const slider = document.getElementById("servicesSlider")
      const dots = document.querySelectorAll(".mil-nav-dot")
      const slides = document.querySelectorAll(".services-slide")

      if (!slider) return

      // Move slider - Updated calculation for 5 slides
      const translateX = -(this.currentSlide * (100 / this.totalSlides))
      slider.style.transform = "translateX(" + translateX + "%)"

      // Update dots
      dots.forEach(
        function (dot, index) {
          if (index === this.currentSlide) {
            dot.classList.add("active")
          } else {
            dot.classList.remove("active")
          }
        }.bind(this),
      )

      // Update slides
      slides.forEach(
        function (slide, index) {
          if (index === this.currentSlide) {
            slide.classList.add("active")
          } else {
            slide.classList.remove("active")
          }
        }.bind(this),
      )

      console.log("📊 Slide " + (this.currentSlide + 1) + " of " + this.totalSlides)
    },

    // Go to next slide
    nextSlide: function () {
      this.currentSlide = (this.currentSlide + 1) % this.totalSlides
      this.updateSlider()
    },

    // Go to specific slide
    goToSlide: function (slideIndex) {
      if (slideIndex >= 0 && slideIndex < this.totalSlides) {
        this.currentSlide = slideIndex
        this.updateSlider()
      }
    },

    // Start auto-slide
    startAutoSlide: function () {
      if (this.autoSlideTimer) {
        clearInterval(this.autoSlideTimer)
      }

      this.autoSlideTimer = setInterval(() => {
        if (this.isPlaying && document.getElementById("servicesSlider")) {
          this.nextSlide()
        }
      }, 3000) // 3 seconds as requested

      this.isPlaying = true
      console.log("▶️ Auto-slide started (3 seconds)")
    },

    // Pause auto-slide
    pause: function () {
      this.isPlaying = false
      console.log("⏸️ Auto-slide paused")
    },

    // Resume auto-slide
    resume: function () {
      this.isPlaying = true
      console.log("▶️ Auto-slide resumed")
    },

    // Pause and resume after delay (for manual navigation)
    pauseAndResume: function () {
      this.pause()

      setTimeout(() => {
        this.resume()
      }, 5000) // Resume after 5 seconds
    },

    // Destroy slider
    destroy: function () {
      console.log("🛑 Destroying Services Slider...")
      this.cleanup()
      this.isPlaying = false
    },
  }

  // Initialize when DOM is ready
  function initSlider() {
    if (document.getElementById("servicesSliderContainer")) {
      window.ServicesSlider.init()
    } else {
      // Retry if element not found
      setTimeout(initSlider, 100)
    }
  }

  // Start initialization
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSlider)
  } else {
    initSlider()
  }

  // Clean up on page unload
  window.addEventListener("beforeunload", () => {
    if (window.ServicesSlider) {
      window.ServicesSlider.destroy()
    }
  })
})()

// Global functions for external control
function goToServicesSlide(index) {
  if (window.ServicesSlider) {
    window.ServicesSlider.goToSlide(index)
  }
}

function pauseServicesSlider() {
  if (window.ServicesSlider) {
    window.ServicesSlider.pause()
  }
}

function resumeServicesSlider() {
  if (window.ServicesSlider) {
    window.ServicesSlider.resume()
  }
}

// Testimonials Auto-Scroll Functionality
let currentTestimonial = 1
const totalTestimonials = 3

function showSlide(n) {
  const slides = document.querySelectorAll(".testimonial-slide")
  const dots = document.querySelectorAll(".dot")

  if (n > totalTestimonials) {
    currentTestimonial = 1
  }
  if (n < 1) {
    currentTestimonial = totalTestimonials
  }

  // Hide all slides
  slides.forEach((slide) => {
    slide.classList.remove("active")
  })

  // Remove active class from all dots
  dots.forEach((dot) => {
    dot.classList.remove("active")
  })

  // Show current slide and activate corresponding dot
  if (slides[currentTestimonial - 1]) {
    slides[currentTestimonial - 1].classList.add("active")
  }
  if (dots[currentTestimonial - 1]) {
    dots[currentTestimonial - 1].classList.add("active")
  }
}

function currentSlide(n) {
  currentTestimonial = n
  showSlide(currentTestimonial)
}

function nextSlide() {
  currentTestimonial++
  showSlide(currentTestimonial)
}

// Auto-scroll every 3 seconds
setInterval(nextSlide, 3000)

// Initialize first slide
document.addEventListener("DOMContentLoaded", () => {
  showSlide(currentTestimonial)
})

// Sliding Headings Animation
let currentHeading = 0
const headings = document.querySelectorAll(".sliding-heading")
const totalHeadings = headings.length

function slideHeadings() {
  // Remove active class from current heading
  headings[currentHeading].classList.remove("active")
  headings[currentHeading].classList.add("exit")

  // Move to next heading
  currentHeading = (currentHeading + 1) % totalHeadings

  // Add active class to next heading after a short delay
  setTimeout(() => {
    // Reset all headings
    headings.forEach((heading) => {
      heading.classList.remove("active", "exit")
    })

    // Activate current heading
    headings[currentHeading].classList.add("active")
  }, 400)
}

// Start the sliding animation
setInterval(slideHeadings, 4000)












