
window.onload = function onload() {
    initialize();
    slide[0].style.opacity = "1";
    for (var j = 0; j < l; j++) {
        indicator.innerHTML += "<div class='carousel-dots' onclick=change(" + j + ")></div>";
    }

    dots[0].style.background = "#696969";

    recovery_initialize();
    recovery_slide[0].style.opacity = "1";
    for (var recovery_j = 0; recovery_j < recovery_l; recovery_j++) {
        recovery_indicator.innerHTML += "<div class='recovery-carousel-dots' onclick=recovery_change(" + recovery_j + ")></div>";
    }

    recovery_dots[0].style.background = "#696969";

    sellwithus_initialize();
    sellwithus_slide[0].style.opacity = "1";
    for (var sellwithus_j = 0; sellwithus_j < sellwithus_l; sellwithus_j++) {
        sellwithus_indicator.innerHTML += "<div class='sell-with-us-carousel-dots' onclick=sellwithus_change(" + sellwithus_j + ")></div>";
    }

    sellwithus_dots[0].style.background = "#696969";
}

// carousel javascript
var slide = document.getElementsByClassName("carousel-slide");
var indicator = document.getElementById("indicator");
var dots = document.getElementsByClassName("carousel-dots");
var autoplay = document.getElementsByClassName("carousel")[0].getAttribute("data-autoplay");
var l = slide.length;
var interval = 5000;
var set;



function initialize() {
    if (autoplay === "true")
        set = setInterval(function carousel() { next(); }, interval);
}



function change(index) {
    clearInterval(set);
    count = index;
    for (var j = 0; j < l; j++) {
        slide[j].style.opacity = "0";
        dots[j].style.background = "#bdbdbd";
    }
    slide[count].style.opacity = "1";
    dots[count].style.background = "#696969";


}

var count = 0;
function next() {
    clearInterval(set);
    slide[count].style.opacity = "0";
    count++;
    for (var j = 0; j < l; j++) {
        dots[j].style.background = "#bdbdbd";
    }


    if (count == l) {
        count = 0;
        slide[count].style.opacity = "1";
        dots[count].style.background = "#696969";

    } else {
        slide[count].style.opacity = "1";
        dots[count].style.background = "#696969";
    }
    initialize()
}


function prev() {
    clearInterval(set);
    slide[count].style.opacity = "0";
    for (var j = 0; j < l; j++) {
        dots[j].style.background = "#bdbdbd";
    }
    count--;

    if (count == -1) {
        count = l - 1;
        slide[count].style.opacity = "1";
        dots[count].style.background = "#696969";

    } else {
        slide[count].style.opacity = "1";
        dots[count].style.background = "#696969";
    }
    initialize()
}


// featured product js
const wrapper = document.getElementById('featured-product-sliderWrapper');
const container = document.getElementById('featured-product-sliderContainer');
const dotsContainer = document.getElementById('featured-product-pagination');
const prevBtn = document.querySelector('.featured-product-nav-btn.prev');
const nextBtn = document.querySelector('.featured-product-nav-btn.next');
const cards = document.querySelectorAll('.featured-product-card');
let currentIndex = 0;
let autoSlideInterval;

function getCardsPerView() {
  if (window.innerWidth > 1200) return 4;
  if (window.innerWidth <= 480) return 1;
  return 2;
}

function updateSlider() {
  const cardWidth = cards[0].offsetWidth + 15;
  const visible = getCardsPerView();
  const maxIndex = Math.max(0, cards.length - visible);
  currentIndex = Math.min(currentIndex, (maxIndex+4));
  wrapper.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
  document.querySelectorAll('.featuredproductdot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentIndex);
  });
}

function goNext() {
  const visible = getCardsPerView();
  const maxIndex = Math.max(0, cards.length - visible);
  currentIndex = (currentIndex + 1) > (maxIndex+3) ? 0 : currentIndex + 1;
  updateSlider();
}

function goPrev() {
  const visible = getCardsPerView();
  const maxIndex = Math.max(0, cards.length - visible);
  currentIndex = (currentIndex - 1 < 0) ? maxIndex : currentIndex - 1;
  updateSlider();
}

prevBtn.addEventListener('click', goPrev);
nextBtn.addEventListener('click', goNext);

const numSlides = cards.length;
for (let i = 0; i < numSlides; i++) {
  const dot = document.createElement('div');
  dot.className = 'featuredproductdot';
  dot.addEventListener('click', () => {
    currentIndex = i;
    updateSlider();
  });
  dotsContainer.appendChild(dot);
}

function startAutoSlide() {
  autoSlideInterval = setInterval(goNext, 4000);
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

container.addEventListener('mouseenter', stopAutoSlide);
container.addEventListener('mouseleave', startAutoSlide);
window.addEventListener('resize', updateSlider);

let startX = 0;
container.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
  stopAutoSlide();
});
container.addEventListener('touchend', (e) => {
  const endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) goNext();
  else if (endX - startX > 50) goPrev();
  startAutoSlide();
});

window.addEventListener('load', () => {
  currentIndex = 0;
  updateSlider();
  startAutoSlide();
});

// featured product js end

//latest deals start

const ldwrapper = document.getElementById('latest-deals-sliderWrapper');
const ldcontainer = document.getElementById('latest-deals-sliderContainer');
const lddotsContainer = document.getElementById('latest-deals-pagination');
const ldprevBtn = document.querySelector('.latest-deals-nav-btn.prev');
const ldnextBtn = document.querySelector('.latest-deals-nav-btn.next');
const ldcards = document.querySelectorAll('.latest-deals-card');
let ldcurrentIndex = 0;
let ldautoSlideInterval;

function ldgetCardsPerView() {
  if (window.innerWidth > 1200) return 4;
  if (window.innerWidth <= 480) return 1;
  return 2;
}

function ldupdateSlider() {
  const ldcardWidth = ldcards[0].offsetWidth + 15;
  const ldvisible = ldgetCardsPerView();
  const ldmaxIndex = Math.max(0, ldcards.length - ldvisible);
  ldcurrentIndex = Math.min(ldcurrentIndex, (ldmaxIndex+4));
  ldwrapper.style.transform = `translateX(-${ldcurrentIndex * ldcardWidth}px)`;
  document.querySelectorAll('.lddot').forEach((lddot, i) => {
    lddot.classList.toggle('ldactive', i === (ldcurrentIndex));
  });
}

function ldgoNext() {
  const ldvisible = ldgetCardsPerView();
  const ldmaxIndex = Math.max(0, ldcards.length - ldvisible);
  ldcurrentIndex = (ldcurrentIndex + 1) > (ldmaxIndex+3) ? 0 : ldcurrentIndex + 1;
  ldupdateSlider();
}

function ldgoPrev() {
  const ldvisible = ldgetCardsPerView();
  const ldmaxIndex = Math.max(0, ldcards.length - ldvisible);
  ldcurrentIndex = (ldcurrentIndex - 1 < 0) ? ldmaxIndex : ldcurrentIndex - 1;
  ldupdateSlider();
}

ldprevBtn.addEventListener('click', ldgoPrev);
ldnextBtn.addEventListener('click', ldgoNext);

const ldnumSlides = ldcards.length;
for (let i = 0; i < ldnumSlides; i++) {
  const lddot = document.createElement('div');
  lddot.className = 'lddot';
  lddot.addEventListener('click', () => {
    ldcurrentIndex = i;
    ldupdateSlider();
  });
  lddotsContainer.appendChild(lddot);
}

function ldstartAutoSlide() {
  ldautoSlideInterval = setInterval(ldgoNext, 4000);
}

function ldstopAutoSlide() {
  clearInterval(ldautoSlideInterval);
}

ldcontainer.addEventListener('mouseenter', ldstopAutoSlide);
ldcontainer.addEventListener('mouseleave', ldstartAutoSlide);
window.addEventListener('resize', ldupdateSlider);

let ldstartX = 0;
ldcontainer.addEventListener('touchstart', (e) => {
  ldstartX = e.touches[0].clientX;
  ldstopAutoSlide();
});
ldcontainer.addEventListener('touchend', (e) => {
  const ldendX = e.changedTouches[0].clientX;
  if (ldstartX - ldendX > 50) ldgoNext();
  else if (ldendX - ldstartX > 50) ldgoPrev();
  ldstartAutoSlide();
});

window.addEventListener('load', () => {
  ldcurrentIndex = 0;
  ldupdateSlider();
  ldstartAutoSlide();
});

// latest deals js end

// recovery javascript
var recovery_slide = document.getElementsByClassName("recovery-carousel-slide");
var recovery_indicator = document.getElementById("recovery-indicator");
var recovery_dots = document.getElementsByClassName("recovery-carousel-dots");
var recovery_autoplay = document.getElementsByClassName("recovery-carousel")[0].getAttribute("data-autoplay");
var recovery_l = recovery_slide.length;
var recovery_interval = 5000;
var recovery_set;


function recovery_initialize() {
    if (recovery_autoplay === "true")
        recovery_set = setInterval(function onload() { recovery_next(); }, recovery_interval);
}



function recovery_change(recovery_index) {
    clearInterval(recovery_set);
    recovery_count = recovery_index;
    for (var recovery_j = 0; recovery_j < recovery_l; recovery_j++) {
        recovery_slide[recovery_j].style.opacity = "0";
        recovery_dots[recovery_j].style.background = "#bdbdbd";
    }
    recovery_slide[recovery_count].style.opacity = "1";
    recovery_dots[recovery_count].style.background = "#696969";


}

var recovery_count = 0;
function recovery_next() {
    clearInterval(recovery_set);
    recovery_slide[recovery_count].style.opacity = "0";
    recovery_count++;
    for (var recovery_j = 0; recovery_j < recovery_l; recovery_j++) {
        recovery_dots[recovery_j].style.background = "#bdbdbd";
    }


    if (recovery_count == recovery_l) {
        recovery_count = 0;
        recovery_slide[recovery_count].style.opacity = "1";
        recovery_dots[recovery_count].style.background = "#696969";

    } else {
        recovery_slide[recovery_count].style.opacity = "1";
        recovery_dots[recovery_count].style.background = "#696969";
    }
    recovery_initialize()
}


function recovery_prev() {
    clearInterval(recovery_set);
    recovery_slide[recovery_count].style.opacity = "0";
    for (var recovery_j = 0; recovery_j < recovery_l; recovery_j++) {
        recovery_dots[recovery_j].style.background = "#bdbdbd";
    }
    recovery_count--;

    if (recovery_count == -1) {
        recovery_count = recovery_l - 1;
        recovery_slide[recovery_count].style.opacity = "1";
        recovery_dots[recovery_count].style.background = "#696969";

    } else {
        recovery_slide[recovery_count].style.opacity = "1";
        recovery_dots[recovery_count].style.background = "#696969";
    }
    recovery_initialize()
}
// recovery js end

// sell with us start

var sellwithus_slide = document.getElementsByClassName("sell-with-us-carousel-slide");
var sellwithus_indicator = document.getElementById("sell-with-us-indicator");
var sellwithus_dots = document.getElementsByClassName("sell-with-us-carousel-dots");
var sellwithus_autoplay = document.getElementsByClassName("sell-with-us-carousel")[0].getAttribute("data-autoplay");
var sellwithus_l = sellwithus_slide.length;
var sellwithus_interval = 5000;
var sellwithus_set;


function sellwithus_initialize() {
    if (sellwithus_autoplay === "true")
        sellwithus_set = setInterval(function onload() { sellwithus_next(); }, sellwithus_interval);
}



function sellwithus_change(sellwithus_index) {
    clearInterval(rsellwithus_set);
    sellwithus_count = sellwithus_index;
    for (var sellwithus_j = 0; sellwithus_j < sellwithus_l; sellwithus_j++) {
        sellwithus_slide[sellwithus_j].style.opacity = "0";
        sellwithus_dots[sellwithus_j].style.background = "#bdbdbd";
    }
    sellwithus_slide[sellwithus_count].style.opacity = "1";
    sellwithus_dots[sellwithus_count].style.background = "#696969";


}

var sellwithus_count = 0;
function sellwithus_next() {
    clearInterval(sellwithus_set);
    sellwithus_slide[sellwithus_count].style.opacity = "0";
    sellwithus_count++;
    for (var sellwithus_j = 0; sellwithus_j < sellwithus_l; sellwithus_j++) {
        sellwithus_dots[sellwithus_j].style.background = "#bdbdbd";
    }


    if (sellwithus_count == sellwithus_l) {
        sellwithus_count = 0;
        sellwithus_slide[sellwithus_count].style.opacity = "1";
        sellwithus_dots[sellwithus_count].style.background = "#696969";

    } else {
        sellwithus_slide[sellwithus_count].style.opacity = "1";
        sellwithus_dots[sellwithus_count].style.background = "#696969";
    }
    sellwithus_initialize()
}


function sellwithus_prev() {
    clearInterval(sellwithus_set);
    sellwithus_slide[sellwithus_count].style.opacity = "0";
    for (var sellwithus_j = 0; sellwithus_j < sellwithus_l; sellwithus_j++) {
        sellwithus_dots[sellwithus_j].style.background = "#bdbdbd";
    }
    sellwithus_count--;

    if (sellwithus_count == -1) {
        sellwithus_count = sellwithus_l - 1;
        sellwithus_slide[sellwithus_count].style.opacity = "1";
        sellwithus_dots[sellwithus_count].style.background = "#696969";

    } else {
        sellwithus_slide[sellwithus_count].style.opacity = "1";
        sellwithus_dots[sellwithus_count].style.background = "#696969";
    }
    sellwithus_initialize()
}