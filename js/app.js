/* ======================================= */
/* AYUDA TURISTICA HOTEL AZAR */
/* BIEMOT PROGRAMMING SERVICE SL 2026 */
/* ======================================= */

/* ========================= */
/* ANIMACIONES SCROLL */
/* ========================= */

const elementosFade = document.querySelectorAll('.fade-in');

const mostrarElementos = () => {

    elementosFade.forEach((elemento) => {

        const posicionElemento = elemento.getBoundingClientRect().top;

        const alturaPantalla = window.innerHeight / 1.2;

        if (posicionElemento < alturaPantalla) {

            elemento.classList.add('visible');

        }

    });

};

window.addEventListener('scroll', mostrarElementos);

window.addEventListener('load', mostrarElementos);

/* ========================= */
/* BOTON VOLVER ARRIBA */
/* ========================= */

const botonTop = document.createElement('button');

botonTop.innerHTML = '↑';

botonTop.id = 'topBtn';

document.body.appendChild(botonTop);

/* ESTILOS BOTON */

botonTop.style.position = 'fixed';
botonTop.style.bottom = '30px';
botonTop.style.right = '30px';

botonTop.style.width = '55px';
botonTop.style.height = '55px';

botonTop.style.border = 'none';
botonTop.style.borderRadius = '50%';

botonTop.style.background = '#1f5f3b';

botonTop.style.color = 'white';

botonTop.style.fontSize = '24px';

botonTop.style.cursor = 'pointer';

botonTop.style.boxShadow = '0 8px 20px rgba(0,0,0,0.25)';

botonTop.style.display = 'none';

botonTop.style.zIndex = '9999';

botonTop.style.transition = '0.3s';

/* MOSTRAR BOTON */

window.addEventListener('scroll', () => {

    if (window.scrollY > 500) {

        botonTop.style.display = 'block';

    } else {

        botonTop.style.display = 'none';

    }

});

/* CLICK BOTON */

botonTop.addEventListener('click', () => {

    window.scrollTo({

        top: 0,

        behavior: 'smooth'

    });

});

/* ========================= */
/* MENU SCROLL SUAVE */
/* ========================= */

const enlacesMenu = document.querySelectorAll('.navbar a');

enlacesMenu.forEach((enlace) => {

    enlace.addEventListener('click', (e) => {

        e.preventDefault();

        const destino = document.querySelector(
            enlace.getAttribute('href')
        );

        destino.scrollIntoView({

            behavior: 'smooth'

        });

    });

});

/* ========================= */
/* GALERIA LIGHTBOX */
/* ========================= */

const imagenesGaleria = document.querySelectorAll('.gallery img');

imagenesGaleria.forEach((imagen) => {

    imagen.addEventListener('click', () => {

        /* CREAR OVERLAY */

        const overlay = document.createElement('div');

        overlay.style.position = 'fixed';

        overlay.style.top = '0';
        overlay.style.left = '0';

        overlay.style.width = '100%';
        overlay.style.height = '100%';

        overlay.style.background = 'rgba(0,0,0,0.92)';

        overlay.style.display = 'flex';

        overlay.style.alignItems = 'center';

        overlay.style.justifyContent = 'center';

        overlay.style.zIndex = '99999';

        overlay.style.padding = '30px';

        /* IMAGEN GRANDE */

        const imagenGrande = document.createElement('img');

        imagenGrande.src = imagen.src;

        imagenGrande.style.maxWidth = '95%';

        imagenGrande.style.maxHeight = '95%';

        imagenGrande.style.borderRadius = '20px';

        imagenGrande.style.boxShadow =
            '0 10px 40px rgba(0,0,0,0.5)';

        /* BOTON CERRAR */

        const cerrar = document.createElement('span');

        cerrar.innerHTML = '&times;';

        cerrar.style.position = 'absolute';

        cerrar.style.top = '20px';

        cerrar.style.right = '35px';

        cerrar.style.color = 'white';

        cerrar.style.fontSize = '50px';

        cerrar.style.cursor = 'pointer';

        cerrar.style.fontWeight = 'bold';

        /* AÑADIR ELEMENTOS */

        overlay.appendChild(imagenGrande);

        overlay.appendChild(cerrar);

        document.body.appendChild(overlay);

        /* CERRAR */

        cerrar.addEventListener('click', () => {

            overlay.remove();

        });

        overlay.addEventListener('click', (e) => {

            if (e.target === overlay) {

                overlay.remove();

            }

        });

    });

});

/* ========================= */
/* HEADER TRANSPARENTE */
/* ========================= */

const header = document.querySelector('.header');

window.addEventListener('scroll', () => {

    if (window.scrollY > 100) {

        header.style.background =
            'rgba(16, 59, 36, 0.98)';

        header.style.padding =
            '15px 60px';

    } else {

        header.style.background =
            'rgba(16, 59, 36, 0.90)';

        header.style.padding =
            '18px 60px';

    }

});

/* ========================= */
/* EFECTO HOVER TARJETAS */
/* ========================= */

const tarjetas = document.querySelectorAll('.card');

tarjetas.forEach((tarjeta) => {

    tarjeta.addEventListener('mouseenter', () => {

        tarjeta.style.transform =
            'translateY(-12px) scale(1.02)';

    });

    tarjeta.addEventListener('mouseleave', () => {

        tarjeta.style.transform =
            'translateY(0px) scale(1)';

    });

});

/* ========================= */
/* PRECARGA IMAGENES */
/* ========================= */

const imagenes = [

    'images/valle florido.jpg',
    'images/los pilones.jpg',
    'images/cerezos en flor.jpg',
    'images/el caozo.jpg',
    'images/gargantas-naturales-la-vera.jpg'

];

imagenes.forEach((src) => {

    const img = new Image();

    img.src = src;

});

/* ========================= */
/* MENSAJE CONSOLA */
/* ========================= */

console.log(
    '%cAyuda Turística Hotel Azar',
    'color: #1f5f3b; font-size: 24px; font-weight: bold;'
);

console.log(
    '%cDesarrollado por Biemot Programming Service SL 2026',
    'color: #2f7d4c; font-size: 14px;'
);

/* ========================= */
/* AÑO AUTOMATICO FOOTER */
/* ========================= */

const creator = document.querySelector('.creator');

if (creator) {

    const year = new Date().getFullYear();

    creator.innerHTML =
        `© ${year} Biemot Programming Service SL · Desarrollo web turístico profesional`;

}

/* ========================= */
/* DETECTAR MOVIL */
/* ========================= */

const esMovil = /iPhone|iPad|iPod|Android/i.test(
    navigator.userAgent
);

if (esMovil) {

    console.log('Usuario móvil detectado');

}

/* ========================= */
/* FINAL */
/* ========================= */

console.log('Sitio turístico cargado correctamente');