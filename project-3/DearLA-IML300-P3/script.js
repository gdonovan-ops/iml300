$(function () {
  const KEY = 'dreamCollage';

  const starterNotes = [
    'Dear LA, I hope to meet new friends',
    'Dear LA, I hope to find a job',
    'Dear LA, I hope to learn something about myself',
    'Dear LA, I hope to grow as a person',
    'Dear LA, I hope to follow my dreams',
    'Dear LA, I hope to fall in love with the city'
  ];
  let saved = JSON.parse(localStorage.getItem(KEY)) || [];

  $('#dream').closest('form').on('submit', function (e) {
    e.preventDefault();
    saved.push($('#dream').val());
    localStorage.setItem(KEY, JSON.stringify(saved));
    window.location.href = 'mood.html';
  });

    const box = $('#collage');

  if (box.length) {
    const all = starterNotes.concat(saved);
    const width = box.width();
    const height = Math.max(600, all.length * 70);
    box.css('height', height + 'px');

    all.forEach(function (text) {
      const left = Math.random() * Math.max(0, width - 190);
      const top = Math.random() * (height - 190);
      const tilt = Math.random() * 20 - 10;

      const card = $('<div>').addClass('piece');
      card.css({ left: left + 'px', top: top + 'px' });
      card[0].style.setProperty('--tilt', tilt + 'deg');
      $('<p>').text(text).appendTo(card);
      $('<button>').addClass('reply-btn').text('Leave a note back').appendTo(card);
      card.appendTo(box);
    });
  }

  $('#collage').on('click', '.piece', function () {
    $(this).toggleClass('active');
  });

  $('#collage').on('click', '.reply-btn', function (e) {
    e.stopPropagation();
    const reply = prompt('Leave a kind note for this person:');
    if (reply) {
      $('<p>').addClass('reply').text(reply).appendTo($(this).parent());
    }
  });
});