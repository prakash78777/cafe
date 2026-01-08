
var swiper = new Swiper(".mySwiper", {
    spaceBetween: 30,
    centeredSlides: true,
    loop: true,   

    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});






const counters = document.querySelectorAll('.counter');
let started = false;

function runCounters() {
  if (started) return;
  started = true;

  counters.forEach(counter => {
    const target = +counter.dataset.target;
    const speed = 200; // lower = faster

    const updateCount = () => {
      const current = +counter.innerText;
      const increment = Math.ceil(target / speed);

      if (current < target) {
        counter.innerText = current + increment;
        setTimeout(updateCount, 20);
      } else {
        // formatting
        if (target === 2800) counter.innerText = "2.8K";
        else if (target === 150) counter.innerText = "150+";
        else counter.innerText = target + "%";
      }
    };
    updateCount();
  });
}

window.addEventListener('scroll', () => {
  const section = document.querySelector('.coffee-family');
  const pos = section.getBoundingClientRect().top;
  const screen = window.innerHeight;

  if (pos < screen - 100) {
    runCounters();
  }
});




const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeBtn = document.getElementById("closeBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let index = 0;

images.forEach((img, i) => {
  img.addEventListener("click", () => {
    index = i;
    showImage();
    lightbox.style.display = "flex";
  });
});

function showImage() {
  lightboxImg.src = images[index].src;
}


nextBtn.addEventListener("click", () => {
  index = (index + 1) % images.length;
  showImage();
});


prevBtn.addEventListener("click", () => {
  index = (index - 1 + images.length) % images.length;
  showImage();
});


closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});


lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});


document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    lightbox.style.display = "none";
  }
});





