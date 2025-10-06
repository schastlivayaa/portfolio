/* БУРГЕР */
const burgerToggle = document.getElementById('burger-toggle');
const navLinks = document.querySelectorAll('.navigation li');

burgerToggle.addEventListener('change', () => {
    if (burgerToggle.checked) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
})

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        burgerToggle.checked = false;
        document.body.style.overflow = '';
    })
})

/* СЛАЙДЕР */
const track = document.querySelector('.slider__track');
const left = document.querySelector('.slider__zone_left');
const right = document.querySelector('.slider__zone_right');

let interval;

// прокрутка слайдера
function startScroll(direction) {
    stopScroll();
    interval = setInterval(() => {
        track.scrollLeft += direction;
    }, 10);
}

// остановка прокрутки
function stopScroll() {
  clearInterval(interval);
}

window.addEventListener('load', () => {
    const center = (track.scrollWidth - track.clientWidth) / 2;
    track.scrollLeft = center;
});

left.addEventListener('mouseenter', () => startScroll(-5));
left.addEventListener('mouseleave', stopScroll);

right.addEventListener('mouseenter', () => startScroll(5));
right.addEventListener('mouseleave', stopScroll);

/* МОДАЛЬНОЕ ОКНО */
const bookButtons = document.querySelectorAll('.price__card__button button');
const modal = document.querySelector('.modal');
const closeBtn = document.querySelector('.close-btn');

bookButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    })
})

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = '';
})

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
})


/* АККОРДЕОН */
const detailsElements = document.querySelectorAll('.accordion__item');

detailsElements.forEach(details => {
    const summary = details.querySelector('.accordion__item__title');

    summary.addEventListener('click', () => {
        detailsElements.forEach(otherDetails => {
            if(otherDetails !== details) {
                otherDetails.removeAttribute('open');
            }
        });
    });
});