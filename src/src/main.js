import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './style.css';

// 聯絡表單送出模擬
const contactForm = document.getElementById('contactForm');
const formAlert = document.getElementById('formAlert');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formAlert.classList.remove('d-none');
    contactForm.reset();

    setTimeout(() => {
      formAlert.classList.add('d-none');
    }, 5000);
  });
}
