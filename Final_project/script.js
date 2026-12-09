const cards = document.querySelectorAll(
    '.destination, .food, .travel-tips'); 
//etsi kaikki kortit, joilla on luokat destination, food tai travel-tips

cards.forEach(card => {
    const video = card.querySelector('video');

    card.addEventListener('mouseenter', () => { // Tunnista hiiren kohdistus kortin päälle
        video.style.opacity = '1';
        video.play(); // Käynnistää videon
    });

    card.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0; // Palauta videon toisto alkuun
        video.style.opacity = '0';
    });
});