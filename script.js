// عناصر التحكم
const openFormBtn = document.getElementById('openFormBtn');
const appointmentModal = document.getElementById('appointmentModal');
const closeModal = document.getElementById('closeModal');
const form = document.getElementById('appointmentForm');
const successMessage = document.getElementById('successMessage');

// فتح النافذة عند الضغط على زر الحجز
openFormBtn.addEventListener('click', () => {
  appointmentModal.style.display = 'flex';
  successMessage.style.display = 'none';
});

// إغلاق النافذة عند الضغط على X
closeModal.addEventListener('click', () => {
  appointmentModal.style.display = 'none';
});

// إغلاق النافذة عند الضغط خارج المحتوى
window.addEventListener('click', (event) => {
  if (event.target === appointmentModal) {
    appointmentModal.style.display = 'none';
  }
});

// عند تأكيد الموعد
form.addEventListener('submit', function(event) {
  event.preventDefault();
  successMessage.style.display = 'block';

  // إخفاء الرسالة والنافذة بعد 5 ثواني
  setTimeout(() => {
    successMessage.style.display = 'none';
    appointmentModal.style.display = 'none';
    form.reset();
  }, 5000);
});


let currentIndex = 0;
const slides = document.querySelectorAll('.slide');
const slider = document.querySelector('.slider');
const totalSlides = slides.length;

function showSlide(index) {
  slider.style.transform = `translateX(-${index * 100}%)`;
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % totalSlides;
  showSlide(currentIndex);
}

setInterval(nextSlide, 3000);

// تأثير الظهور عند التمرير + عداد الأرقام
const sections = document.querySelectorAll('.fade-in-section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // تشغيل عداد الأرقام عند ظهور قسم الإحصائيات
      const numbers = entry.target.querySelectorAll('.number');
      numbers.forEach(num => {
        const target = +num.getAttribute('data-target');
        let count = 0;
        const increment = target / 100; // سرعة العد
        const updateCount = () => {
          count += increment;
          if (count < target) {
            num.textContent = Math.floor(count);
            requestAnimationFrame(updateCount);
          } else {
            num.textContent = target;
          }
        };
        updateCount();
      });
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => {
  observer.observe(section);
});