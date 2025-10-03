 //index.js
// HAMBURGER MENU TOGGLE

const hamburger = document.getElementById('hamburger');
const menu = document.querySelector('.menu');

if (hamburger && menu) {
  hamburger.addEventListener('click', function () {
    const hamIcon = this.querySelector('.hamburger-icon');
    const crossIcon = this.querySelector('.cross-icon');
    
    if (hamIcon.style.display === "none") {
      hamIcon.style.display = "inline-block";
      crossIcon.style.display = "none";
      menu.style.display = "none";
    } else {
      crossIcon.style.display = "inline-block";
      hamIcon.style.display = "none";
      menu.style.display = "flex";
    }
  });
}

// Close menu when clicking on a link (mobile)
const menuLinks = document.querySelectorAll('.menu-list-items .links');
menuLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 820) {
      const hamIcon = hamburger.querySelector('.hamburger-icon');
      const crossIcon = hamburger.querySelector('.cross-icon');
      if (hamIcon && crossIcon) {
        hamIcon.style.display = "inline-block";
        crossIcon.style.display = "none";
        menu.style.display = "none";
      }
    }
  });
});


// RESUME MODAL
document.addEventListener('DOMContentLoaded', function() {
  const getResumeBtn = document.getElementById('getResumeBtn');
  const resumeModal = document.getElementById('resumeModal');
  const resumeFrame = document.getElementById('resumeFrame');
  const closeModal = document.getElementById('closeModal');
  
  // Open resume modal
  if (getResumeBtn) {
    getResumeBtn.addEventListener('click', function(e) {
      e.preventDefault();
      
      if (resumeModal && resumeFrame) {
        resumeFrame.src = 'resume/Dhanushree_Resume.pdf';
        resumeModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
      }
    });
  }
  
  // Close modal when clicking X button
  if (closeModal) {
    closeModal.addEventListener('click', function(e) {
      e.preventDefault();
      
      if (resumeModal && resumeFrame) {
        resumeModal.style.display = 'none';
        resumeFrame.src = '';
        document.body.style.overflow = 'auto';
      }
    });
  }
  
  // Close modal when clicking outside
  if (resumeModal) {
    resumeModal.addEventListener('click', function(e) {
      if (e.target === resumeModal) {
        resumeModal.style.display = 'none';
        if (resumeFrame) {
          resumeFrame.src = '';
        }
        document.body.style.overflow = 'auto';
      }
    });
  }
  
  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && resumeModal && resumeModal.style.display === 'block') {
      resumeModal.style.display = 'none';
      if (resumeFrame) {
        resumeFrame.src = '';
      }
      document.body.style.overflow = 'auto';
    }
  });
});




document.querySelectorAll('.clickable-card').forEach(card => {
  card.addEventListener('click', function(e) {
    // Don't trigger if clicking on a link inside the card
    if (e.target.closest('.project-link')) {
      return;
    }
    
    const url = card.getAttribute('data-url');
    if (url && url !== 'https://your-live-project-link.com') {
      window.open(url, '_blank');
    }
  });

  card.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.click();
    }
  });
});


// CONTACT FORM VALIDATION

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (!name || !email || !message) {
      alert('Please fill in all required fields (Name, Email, and Message)');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address');
      return;
    }
    
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone || 'Not provided'}\n\n` +
      `Message:\n${message}`
    );
    
    window.location.href = `mailto:dhanushreer5@gmail.com?subject=${subject}&body=${body}`;
    
    contactForm.reset();
  });
}

// SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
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

// HIRE ME button scrolls to contact section
const hireMeBtn = document.getElementById('hireMeBtn');
if (hireMeBtn) {
  hireMeBtn.addEventListener('click', function(e) {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      // Optionally, also focus the form for accessibility
      const nameInput = document.getElementById('name');
      if (nameInput) nameInput.focus();
    }
    // If menu is open on mobile, close it after click
    if (window.innerWidth <= 820 && menu) {
      menu.style.display = "none";
      const hamIcon = hamburger.querySelector('.hamburger-icon');
      const crossIcon = hamburger.querySelector('.cross-icon');
      if (hamIcon && crossIcon) {
        hamIcon.style.display = "inline-block";
        crossIcon.style.display = "none";
      }
    }
  });
}

contactSection.classList.add('contact-highlight');
setTimeout(() => {
  contactSection.classList.remove('contact-highlight');
}, 1200);



  

