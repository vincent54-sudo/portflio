let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

// Toggle mobile menu
menuIcon.onclick = () => {
  menuIcon.classList.toggle('bx-x');
  navbar.classList.toggle('active');
};

// Scroll event
window.onscroll = () => {
  // Highlight nav links
  sections.forEach(sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute('id');

    if (top >= offset && top < offset + height) {
      navLinks.forEach(link => link.classList.remove('active'));
      document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
    }
  });

  // Sticky header
  let header = document.querySelector('header');
  header.classList.toggle('sticky', window.scrollY > 50);
};

// Close mobile menu when clicking a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
  });
});

// ===== ScrollReveal (initialize only once) =====
ScrollReveal({
  distance: '80px',
  duration: 2000,
  delay: 200,
  reset: false
});

ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .services-box, .portfolio-box, .contact form', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'right' });


const texts = ["Web Developer", "Ethical Hacker", "Hardware Problem Solver"];
let count = 0;      // current phrase
let index = 0;      // current letter
let currentText = '';
let typingSpeed = 150;
let eraseSpeed = 100;
let delayBetween = 2000;

const typingElement = document.querySelector(".typing");

function type() {
  currentText = texts[count];
  typingElement.textContent = currentText.slice(0, index + 1);
  index++;

  if (index < currentText.length) {
    setTimeout(type, typingSpeed);
  } else {
    setTimeout(erase, delayBetween);
  }
}

function erase() {
  typingElement.textContent = currentText.slice(0, index - 1);
  index--;

  if (index > 0) {
    setTimeout(erase, eraseSpeed);
  } else {
    count = (count + 1) % texts.length; // next word
    setTimeout(type, 500);               // start next word
  }
}

// Start typing
type();