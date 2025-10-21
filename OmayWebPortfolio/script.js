const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');
navToggle.addEventListener('click', () => nav.classList.toggle('show'));

document.querySelectorAll('.site-nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    if (nav.classList.contains('show')) nav.classList.remove('show');
  });
});

document.querySelector('.contact-form').addEventListener('submit', e => {
  e.preventDefault();
  alert('Thank you for your message! I’ll get back to you soon.');
});

const fadeElements = document.querySelectorAll('.fade-in, .fade-in-up');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.2 });

fadeElements.forEach(el => observer.observe(el));
  const popupOverlay = document.getElementById('popupOverlay');
  const popupImage = document.getElementById('popupImage');
  const closeBtn = document.querySelector('.close-btn');

  document.querySelectorAll('.code-img, .result-img').forEach(img => {
    img.addEventListener('click', () => {
      popupImage.src = img.src;
      popupOverlay.style.display = 'flex';
    });
  });

  closeBtn.addEventListener('click', () => popupOverlay.style.display = 'none');
  popupOverlay.addEventListener('click', e => {
    if (e.target === popupOverlay) popupOverlay.style.display = 'none';
  });

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".project-card");

  cards.forEach(card => {
    card.addEventListener("click", () => {
      card.classList.toggle("active");
    });
  });
});
document.querySelectorAll('.see-more-btn').forEach(button => {
  button.addEventListener('click', () => {
    const extraImages = button.previousElementSibling;
    const isHidden = extraImages.classList.contains('hidden');
    
    if (isHidden) {
      extraImages.classList.remove('hidden');
      button.textContent = 'Show Less';
    } else {
      extraImages.classList.add('hidden');
      button.textContent = 'See More';
    }
  });
});
document.querySelectorAll('.see-more-btn').forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.activity-card');
    card.classList.toggle('expanded');

    if (card.classList.contains('expanded')) {
      button.textContent = 'Show Less';
    } else {
      button.textContent = 'See More';
    }
  });
});
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.activity-card').forEach(card => {
    const button = document.createElement('button');
    button.className = 'see-more-btn';
    button.textContent = 'See More';
    card.appendChild(button);

    const contentHeight = card.scrollHeight;
    const maxAllowed = 420; 
    if (contentHeight > maxAllowed) {
      card.classList.add('collapsed');
      button.style.display = 'block';
    }

    button.addEventListener('click', () => {
      if (card.classList.contains('collapsed')) {
        card.classList.remove('collapsed');
        card.classList.add('expanded');
        button.textContent = 'Show Less';
      } else {
        card.classList.add('collapsed');
        card.classList.remove('expanded');
        button.textContent = 'See More';
      }
    });
  });
});
document.querySelectorAll('.activity-card').forEach(card => {
  const maxAllowedHeight = 420;
  if (card.scrollHeight > maxAllowedHeight) {
    const button = document.createElement('button');
    button.className = 'see-more-btn';
    button.textContent = 'See More';
    card.appendChild(button);

    button.addEventListener('click', () => {
      const expandedSection = document.getElementById('expanded-activity');
      const expandedInner = document.getElementById('expanded-inner');
      expandedInner.innerHTML = card.innerHTML; 
      expandedSection.classList.remove('hidden');
      expandedSection.scrollIntoView({ behavior: 'smooth' });
    });
  }
});

document.getElementById('close-expanded').addEventListener('click', () => {
  document.getElementById('expanded-activity').classList.add('hidden');
});
document.querySelectorAll('.see-more-btn').forEach(button => {
  button.addEventListener('click', () => {
    const extraImages = button.parentElement.querySelector('.extra-images');
    extraImages.classList.toggle('hidden');

    if (extraImages.classList.contains('hidden')) {
      button.textContent = 'See More';
    } else {
      button.textContent = 'See Less';
      extraImages.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
});
document.querySelectorAll('.see-more-btn').forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.expandable');
    const extraImages = card.querySelector('.extra-images');

    extraImages.classList.toggle('hidden');
    card.classList.toggle('expanded');

    if (extraImages.classList.contains('hidden')) {
      button.textContent = 'See More';
    } else {
      button.textContent = 'See Less';
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
