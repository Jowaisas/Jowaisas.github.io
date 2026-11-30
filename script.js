
if (window.matchMedia('(hover: hover)').matches) {

    document.querySelectorAll('.project-card[data-video]').forEach(card => {
        const id = card.dataset.video;
        const start = card.dataset.start || 0;
        const imageLink = card.querySelector('.project-image-link');
        let player = null;

        card.addEventListener('mouseenter', () => {
            if (player) return;

            const params = new URLSearchParams({
                autoplay: 1,
                mute: 1,
                controls: 0,
                loop: 1,
                playlist: id,
                start: start,
                playsinline: 1,
                rel: 0,
                iv_load_policy: 3,
                disablekb: 1
            });

            player = document.createElement('iframe');
            player.className = 'project-hover-video';
            player.src = `https://www.youtube-nocookie.com/embed/${id}?${params}`;
            player.title = '';
            player.allow = 'autoplay; encrypted-media';
            player.referrerPolicy = 'strict-origin-when-cross-origin';
            player.tabIndex = -1;

            player.addEventListener('load', () => {
                setTimeout(() => player && player.classList.add('is-playing'), 600);
            });

            imageLink.appendChild(player);
        });

        card.addEventListener('mouseleave', () => {
            if (player) {
                player.remove();
                player = null;
            }
        });
    });
}

const galleryItems = [...document.querySelectorAll('.gallery-item')];

if (galleryItems.length) {
    const viewer = document.createElement('dialog');
    viewer.className = 'lightbox';
    viewer.innerHTML = `
        <img class="lightbox-image" alt="">
        <button class="lightbox-close" aria-label="Close">&times;</button>
        <button class="lightbox-prev" aria-label="Previous image">&#8249;</button>
        <button class="lightbox-next" aria-label="Next image">&#8250;</button>
        <p class="lightbox-count"></p>
    `;
    document.body.appendChild(viewer);

    const image = viewer.querySelector('.lightbox-image');
    const count = viewer.querySelector('.lightbox-count');
    let current = 0;

    function show(index) {
        current = (index + galleryItems.length) % galleryItems.length;
        const item = galleryItems[current];
        image.src = item.href;
        image.alt = item.querySelector('img').alt;
        count.textContent = `${current + 1} / ${galleryItems.length}`;
    }

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', event => {
            event.preventDefault();
            show(index);
            viewer.showModal();
        });
    });

    viewer.querySelector('.lightbox-close').addEventListener('click', () => viewer.close());
    viewer.querySelector('.lightbox-prev').addEventListener('click', () => show(current - 1));
    viewer.querySelector('.lightbox-next').addEventListener('click', () => show(current + 1));

    viewer.addEventListener('click', event => {
        if (event.target === viewer) viewer.close();
    });

    viewer.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') show(current - 1);
        if (event.key === 'ArrowRight') show(current + 1);
    });
}
