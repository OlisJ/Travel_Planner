$(function () {
  const cards = [...document.querySelectorAll('#destinations article')];
  const slides = [0, 2, 1, 10, 11, 4].map(i => cards[i]);
  let current = 0;
  const captions = $('.captions').empty();
  slides.forEach(({ dataset }, i) => {
    const label = '0' + (i + 1) + ' / 0' + slides.length + '　' + dataset.city + ', ' + dataset.country;
    $('<span>').text(label).toggleClass('current', i === 0).appendTo(captions);
  });

  function changeSlide(step) {
    current = (current + step + slides.length) % slides.length;
    const card = slides[current];
    $('.home-hero').css('background-image', 'url("' + card.querySelector('img').src + '")');
    captions.children().removeClass('current').eq(current).addClass('current');
  }

  let timer;
  function play(active) {
    clearInterval(timer);
    timer = active ? setInterval(() => changeSlide(1), 5000) : null;
    $('.pause').text(active ? 'Pause' : 'Play');
  }
  play(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  $('.pause').on('click', () => play(!timer));
  $('.slide-controls button:not(.pause)').on('click', function () {
    play(false);
    changeSlide(this === $('.slide-controls button')[0] ? -1 : 1);
  });
  // Smooth scrolling is handled in main.js.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) $.fx.off = true;

  $('#destinations article a').on('click', function () {
    try {
      localStorage.setItem('wanderly:lastCity', this.closest('article').dataset.city);
    } catch {
      // The weather page remains reachable when storage is blocked.
    }
  });
});
