document.addEventListener('DOMContentLoaded', () => {
  const donateButtons = document.querySelectorAll('[data-action="donate"]');
  const volunteerButton = document.querySelector('[data-action="volunteer"]');
  const contactForm = document.querySelector('#contact-form');

  const showAlert = message => {
    window.alert(message);
  };

  donateButtons.forEach(button => {
    button.addEventListener('click', () => {
      showAlert('Thank you for supporting NayePankh Foundation ❤️');
    });
  });

  if (volunteerButton) {
    volunteerButton.addEventListener('click', () => {
      showAlert('Thank you for becoming a volunteer ❤️');
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', event => {
      event.preventDefault();
      showAlert('Thank you for contacting us. We will respond soon.');
      contactForm.reset();
    });
  }
});