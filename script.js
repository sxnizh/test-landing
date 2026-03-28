const menuBtn = document.querySelector('.header__menu-icon');
const headerNav = document.querySelector('.header__nav');
const body = document.querySelector('body');

menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('header__menu-icon--active');
    headerNav.classList.toggle('header__nav--mobile');
    body.classList.toggle('overlay');

    let isExpanded = menuBtn.getAttribute('aria-expanded')==='true';
    menuBtn.setAttribute('aria-expanded', !isExpanded);
})

const slider = document.querySelector('.welcome__slider');
const sliderImgs = slider.querySelectorAll('.welcome__slider-img');
const sliderArrowLeft = slider.querySelector('.welcome__arrow--left');
const sliderArrowRight = slider.querySelector('.welcome__arrow--right');

const rectWrapper = slider.querySelector('.welcome__rect-wrapper');
let rects = [];

let currentIndex = 0;

sliderImgs.forEach(_ => {
    let rect = document.createElement('div');
    rect.classList.add('welcome__slider-rect','u-fade');
    rectWrapper.append(rect);
    rects.push(rect);
})

function showSlides(index) {
    sliderImgs.forEach(img => img.classList.add('hide'));
    sliderImgs[index].classList.remove('hide');

    rects.forEach(rect => rect.classList.remove('welcome__slider-rect--active'))
    rects[index].classList.add('welcome__slider-rect--active');
}

showSlides(currentIndex);

sliderArrowLeft.addEventListener('click', () => {
    currentIndex--;
    if(currentIndex < 0) currentIndex = sliderImgs.length - 1;
    showSlides(currentIndex);
})

sliderArrowRight.addEventListener('click', () => {
    currentIndex++;
    if(currentIndex >= sliderImgs.length) currentIndex = 0;
    showSlides(currentIndex);
})

rects.forEach((rect,index) => rect.addEventListener('click', () => {
    currentIndex = index;
    showSlides(currentIndex);
}))