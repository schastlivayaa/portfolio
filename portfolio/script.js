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