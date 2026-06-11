document.addEventListener('DOMContentLoaded', function () {
    const walls = [
        { id: 'wall-1', label: 'Pared clara', src: 'imagenes/paredclara.jpg' },
        { id: 'wall-2', label: 'Pared cálida', src: 'imagenes/paredcalida.jpg' },
        { id: 'wall-3', label: 'Pared suave', src: 'imagenes/paredsuave.jpg' }
    ];

    const artworks = [
        { id: 'obra1', label: 'Sed de luz', src: 'imagenes/Seddeluz.jpeg', alt: 'Sed de luz', file: 'obra1.html' },
        { id: 'obra2', label: 'Piel sobre piel', src: 'imagenes/PielsobrePiel.jpeg', alt: 'Piel sobre piel', file: 'obra2.html' },
        { id: 'obra3', label: 'Carnificación', src: 'imagenes/Carnificacion.jpeg', alt: 'Carnificación', file: 'obra3.html' },
        { id: 'obra4', label: 'Gesto', src: 'imagenes/gesto.jpeg', alt: 'Gesto', file: 'obra4.html' },
        { id: 'obra5', label: 'Simbiosis', src: 'imagenes/Simbiosis.jpeg', alt: 'Simbiosis', file: 'obra5.html' },
        { id: 'obra6', label: 'Cuerpo expía', src: 'imagenes/Cuerpoexpia.jpeg', alt: 'Cuerpo expía', file: 'obra6.html' },
        { id: 'obra7', label: 'Óseo', src: 'imagenes/Oseo.jpeg', alt: 'Óseo', file: 'obra7.html' }
    ];

    const wallButtons = document.getElementById('wallButtons');
    const artButtons = document.getElementById('artButtons');
    const previewWall = document.getElementById('previewWall');
    const previewArt = document.getElementById('previewArt');
    const previewLabel = document.getElementById('previewLabel');

    function clearActive(container) {
        if (!container) return;
        container.querySelectorAll('.style-button').forEach(button => button.classList.remove('active'));
    }

    function setWall(wall) {
        clearActive(wallButtons);
        const button = wallButtons.querySelector(`[data-wall='${wall.id}']`);
        if (button) button.classList.add('active');

        previewWall.style.backgroundImage = `url('${wall.src}')`;
        previewLabel.textContent = wall.label;
    }

    function setArt(art) {
        clearActive(artButtons);
        const button = artButtons.querySelector(`[data-art='${art.id}']`);
        if (button) button.classList.add('active');

        previewArt.src = art.src;
        previewArt.alt = art.alt;
    }

    if (wallButtons) {
        walls.forEach(wall => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'style-button';
            button.textContent = wall.label;
            button.dataset.wall = wall.id;
            button.addEventListener('click', () => setWall(wall));
            wallButtons.appendChild(button);
        });
    }

    if (artButtons) {
        artworks.forEach(art => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'style-button';
            button.textContent = art.label;
            button.dataset.art = art.id;
            button.addEventListener('click', () => setArt(art));
            artButtons.appendChild(button);
        });
    }

    if (previewWall && previewArt) {
        setWall(walls[0]);
        setArt(artworks[0]);
    }

    // === OBRA NAVIGATION ===
    function setupObraNavigation() {
        const navContainer = document.getElementById('obraNavigation');
        if (!navContainer) return;

        // Get current page filename
        const currentFile = window.location.pathname.split('/').pop() || 'obra1.html';
        const currentIndex = artworks.findIndex(art => art.file === currentFile);

        if (currentIndex === -1) return;

        const prevArt = currentIndex > 0 ? artworks[currentIndex - 1] : null;
        const nextArt = currentIndex < artworks.length - 1 ? artworks[currentIndex + 1] : null;
        const currentArt = artworks[currentIndex];

        // Clear previous content
        navContainer.innerHTML = '';

        // Previous button
        if (prevArt) {
            const prevBtn = document.createElement('a');
            prevBtn.href = prevArt.file;
            prevBtn.className = 'nav-button';
            prevBtn.textContent = '← ' + prevArt.label;
            navContainer.appendChild(prevBtn);
        } else {
            const prevBtn = document.createElement('button');
            prevBtn.className = 'nav-button disabled';
            prevBtn.disabled = true;
            prevBtn.textContent = '← Anterior';
            navContainer.appendChild(prevBtn);
        }

        // Center spacer with current
        const spacer = document.createElement('div');
        spacer.className = 'nav-spacer';
        spacer.textContent = currentArt.label;
        navContainer.appendChild(spacer);

        // Next button
        if (nextArt) {
            const nextBtn = document.createElement('a');
            nextBtn.href = nextArt.file;
            nextBtn.className = 'nav-button';
            nextBtn.textContent = nextArt.label + ' →';
            navContainer.appendChild(nextBtn);
        } else {
            const nextBtn = document.createElement('button');
            nextBtn.className = 'nav-button disabled';
            nextBtn.disabled = true;
            nextBtn.textContent = 'Siguiente →';
            navContainer.appendChild(nextBtn);
        }
    }

    setupObraNavigation();
});
