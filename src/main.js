// Initialize fullPage.js
document.addEventListener('DOMContentLoaded', () => {
  const fullpageInstance = new fullpage('#fullpage', {
    licenseKey: 'gplv3-license',
    navigation: true,
    navigationPosition: 'right',
    scrollingSpeed: 700,
    anchors: ['hero', 'about-us', 'what-we-look-for', 'topics', 'what-we-propose', 'cta'],
    sectionsColor: ['#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff'],
    onLeave: function(origin, destination, direction) {
      // Lightweight animation on section leave
      const leavingSection = origin.item;
      const enteringSection = destination.item;
      
      // Fade out leaving section
      leavingSection.style.opacity = '0';
      leavingSection.style.transition = 'opacity 0.3s ease-out';
      
      // Fade in entering section
      enteringSection.style.opacity = '0';
      setTimeout(() => {
        enteringSection.style.opacity = '1';
        enteringSection.style.transition = 'opacity 0.5s ease-in';
      }, 100);
    },
    afterLoad: function(origin, destination, direction) {
      // Ensure section is visible after load
      destination.item.style.opacity = '1';
      
      // Update active nav link
      updateActiveNavLink(destination.anchor);
    }
  });

  // Function to update active nav link
  function updateActiveNavLink(anchor) {
    // Remove active class from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
    });
    
    // Add active class to the corresponding nav link (skip hero section)
    if (anchor && anchor !== 'hero') {
      const activeLink = document.querySelector(`.nav-link[data-anchor="${anchor}"]`);
      if (activeLink) {
        activeLink.classList.add('active');
      }
    }
  }

  // Initialize active nav link on page load (wait for fullPage to be ready)
  setTimeout(() => {
    if (typeof fullpage_api !== 'undefined' && fullpage_api.getActiveSection) {
      const activeSection = fullpage_api.getActiveSection();
      if (activeSection && activeSection.anchor) {
        updateActiveNavLink(activeSection.anchor);
      }
    }
    // Fallback: if hero section is active, no nav link should be active
    updateActiveNavLink(null);
  }, 100);

  // Smooth scroll for navigation links
  document.querySelectorAll('#navigation a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('href');
      if (target.startsWith('#')) {
        fullpage_api.moveTo(target.substring(1));
      }
    });
  });

  // Add hover effects to buttons
  document.querySelectorAll('button').forEach(button => {
    button.addEventListener('mouseenter', () => {
      button.style.transform = 'scale(1.05)';
    });
    button.addEventListener('mouseleave', () => {
      button.style.transform = 'scale(1)';
    });
  });
});
