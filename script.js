const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const menuToggle = document.getElementById('menu-toggle');
const navBar = document.getElementById('nav-bar');
const backToTop = document.getElementById('back-to-top');
const navLinks = document.querySelectorAll('.nav-link');
const reveals = document.querySelectorAll('.reveal');
const contactForm = document.getElementById('contact-form');

function updateThemeIcon() {
  const icon = themeToggle.querySelector('i');
  if (body.classList.contains('dark')) {
    icon.className = 'fa-regular fa-sun';
  } else {
    icon.className = 'fa-regular fa-moon';
  }
}

function toggleTheme() {
  body.classList.toggle('dark');
  const theme = body.classList.contains('dark') ? 'dark' : 'light';
  localStorage.setItem('portfolio-theme', theme);
  updateThemeIcon();
}

function restoreTheme() {
  const storedTheme = localStorage.getItem('portfolio-theme');
  if (storedTheme === 'dark') {
    body.classList.add('dark');
  }
  updateThemeIcon();
}

function toggleMenu() {
  navBar.classList.toggle('open');
}

function closeMenu() {
  navBar.classList.remove('open');
}

function handleScroll() {
  if (window.scrollY > 380) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }

  const fromTop = window.scrollY + 120;
  navLinks.forEach(link => {
    const section = document.querySelector(link.hash);
    if (!section) return;
    if (section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function revealOnScroll() {
  reveals.forEach((element, index) => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (elementTop < windowHeight - 80) {
      element.classList.add('active');
      element.style.transitionDelay = `${index * 75}ms`;
    }
  });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleLinkClick(event) {
  if (navBar.classList.contains('open')) {
    closeMenu();
  }
}

function handleFormSubmit(event) {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get('name').trim();
  const email = formData.get('email').trim();
  const subject = formData.get('subject').trim();
  const message = formData.get('message').trim();

  if (!name || !email || !subject || !message) {
    alert('Please fill in all fields before sending.');
    return;
  }

  alert(`Thank you, ${name}! Your message has been prepared for sending.`);
  contactForm.reset();
}

themeToggle.addEventListener('click', toggleTheme);
menuToggle.addEventListener('click', toggleMenu);
backToTop.addEventListener('click', scrollToTop);
window.addEventListener('scroll', () => {
  handleScroll();
  revealOnScroll();
});
navLinks.forEach(link => link.addEventListener('click', handleLinkClick));
contactForm.addEventListener('submit', handleFormSubmit);

restoreTheme();
revealOnScroll();
handleScroll();
