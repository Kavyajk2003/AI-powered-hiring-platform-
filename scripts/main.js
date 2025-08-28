document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".navbar nav ul li a[data-target]");
  const sections = document.querySelectorAll(".section-container");

  navLinks.forEach(link => {
      link.addEventListener("click", (e) => {
          e.preventDefault();
          const targetId = link.getAttribute("data-target");

          sections.forEach(section => {
              if (section.id === targetId) {
                  section.classList.add("active");
                  section.style.display = "flex";
                  setTimeout(() => {
                      section.style.opacity = "1";
                      section.style.transform = "scale(1)";
                  }, 50); // allow browser to render before animating
              } else {
                  section.style.opacity = "0";
                  section.style.transform = "scale(0.9)";
                  setTimeout(() => {
                      section.classList.remove("active");
                      section.style.display = "none";
                  }, 800); // match the CSS transition duration
              }
          });
      });
  });

  // Automatic Image Slideshow for Reports Section
  const reportSlidesContainer = document.querySelector('.reports-slides');
  const reportSlides = document.querySelectorAll('.reports-slides .preview-img');
  const numSlides = reportSlides ? reportSlides.length : 0;
  let currentIndex = 0;
  let slideInterval;
  const intervalTime = 4000; // Time in milliseconds (4 seconds)

  function showSlide(index) {
      if (reportSlides && reportSlides.length > 0) {
          reportSlides.forEach(slide => slide.classList.remove('active-slide'));
          reportSlides[index].classList.add('active-slide');
      }
  }

  function nextSlide() {
      if (reportSlides && reportSlides.length > 0) {
          currentIndex = (currentIndex + 1) % numSlides;
          showSlide(currentIndex);
      }
  }

  function startSlideShow() {
      if (reportSlides && reportSlides.length > 1) { // Start only if there's more than one slide
          slideInterval = setInterval(nextSlide, intervalTime);
      } else if (reportSlides && reportSlides.length === 1) {
          showSlide(0); // If only one slide, just show it
      }
  }

  function stopSlideShow() {
      clearInterval(slideInterval);
  }

  if (reportSlidesContainer && numSlides > 0) {
      startSlideShow();

      // Optional: Add interactivity to the feature rows in the Reports section
      const reportFeatures = document.querySelectorAll('#section-5 .about-features .feature-row');
      reportFeatures.forEach((row, index) => {
          row.addEventListener('mouseenter', () => {
              stopSlideShow();
              showSlide(index);
              reportFeatures.forEach(r => r.classList.remove('active-report'));
              row.classList.add('active-report');
          });
          row.addEventListener('mouseleave', () => {
              startSlideShow();
              reportFeatures.forEach(r => r.classList.remove('active-report'));
              if (reportSlides && reportSlides.length > 0) {
                  showSlide(currentIndex); // Ensure the correct slide is active after mouse leaves
                  if (reportFeatures.length > 0) {
                      reportFeatures[currentIndex % reportFeatures.length].classList.add('active-report');
                  }
              }
          });
      });
  }
});