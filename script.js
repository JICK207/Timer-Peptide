const contactForm = document.getElementById('contactForm');
const responseMessage = document.getElementById('responseMessage');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    responseMessage.hidden = false;
    contactForm.reset();
  });
}
