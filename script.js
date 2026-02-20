// Función para mostrar la sorpresa final
function mostrarSorpresa() {
    const sorpresa = document.getElementById("sorpresa");
        sorpresa.classList.remove("oculto");
        sorpresa.scrollIntoView({ behavior: 'smooth' });
    lanzarCorazones(); // 💜 AQUÍ se activan
    escribirTexto();
}

function lanzarCorazones() {
    const emojis = ["💜", "✨", "🌙", "☁️"];

    for (let i = 0; i < 35; i++) {
        let corazon = document.createElement("div");
        corazon.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
        corazon.classList.add("corazon");

        corazon.style.left = Math.random() * 100 + "vw";
        corazon.style.top = "100vh";
        corazon.style.fontSize = (18 + Math.random() * 25) + "px";
        corazon.style.animationDuration = (3 + Math.random() * 2) + "s";

        document.body.appendChild(corazon);

        setTimeout(() => {
            corazon.remove();
        }, 5000);
    }
}


// Contador para el 20 de Febrero
const cumple = new Date("Feb 20, 2026 00:00:00").getTime();

setInterval(() => {
    const ahora = new Date().getTime();
    const diferencia = cumple - ahora;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    const countdownEl = document.getElementById("countdown");
    if (diferencia > 0) {
        countdownEl.innerHTML = `Faltan ${dias}d ${horas}h ${minutos}m ${segundos}s 🎂`;
    } else {
        countdownEl.innerHTML = "¡FELIZ CUMPLEAÑOS NELI! 💜";
    }
}, 1000);

// Lógica del Álbum de Capítulos
let paginaActual = 0;
const paginas = document.querySelectorAll(".pagina");

function mostrarPagina(index) {
    paginas.forEach(p => p.classList.remove("activa"));
    paginas[index].classList.add("activa");
}

function siguiente() {
    if (paginaActual < paginas.length - 1) {
        paginaActual++;
        mostrarPagina(paginaActual);
    } else {
        paginaActual = 0; // Vuelve al inicio
        mostrarPagina(paginaActual);
    }
}

function anterior() {
    if (paginaActual > 0) {
        paginaActual--;
        mostrarPagina(paginaActual);
    } else {
        paginaActual = paginas.length - 1; // Va al final
        mostrarPagina(paginaActual);
    }
}

// 🎆 CONFETI TIPO FUEGOS ARTIFICIALES
window.addEventListener("load", function () {
    lanzarFuegos();
});

function lanzarFuegos() {
    const emojis = ["💜", "✨", "🎉", "🌙", "💫"];
    
    for (let i = 0; i < 6; i++) { // cantidad de explosiones
        setTimeout(() => {
            crearExplosion();
        }, i * 600); // separación entre explosiones
    }
}

function crearExplosion() {
    const emojis = ["💜", "✨", "🎉", "🌙", "💫"];

    // Punto aleatorio en pantalla
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;

    for (let i = 0; i < 25; i++) {
        let particula = document.createElement("div");
        particula.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
        particula.style.position = "fixed";
        particula.style.left = x + "px";
        particula.style.top = y + "px";
        particula.style.fontSize = (15 + Math.random() * 15) + "px";
        particula.style.pointerEvents = "none";

        // dirección aleatoria
        const angulo = Math.random() * 2 * Math.PI;
        const distancia = 100 + Math.random() * 80;

        const dx = Math.cos(angulo) * distancia;
        const dy = Math.sin(angulo) * distancia;

        particula.animate([
            { transform: "translate(0,0)", opacity: 1 },
            { transform: `translate(${dx}px, ${dy}px)`, opacity: 0 }
        ], {
            duration: 1200,
            easing: "ease-out"
        });

        document.body.appendChild(particula);

        setTimeout(() => particula.remove(), 1200);
    }
}

function escribirTexto() {
    const mensaje = "Ya, ahora encerio, eres mi persona favorita en el universo. Gracias por existir y por hacer mi mundo más bonito cada día 💜✨";
    const elemento = document.getElementById("textoMagico");
    elemento.innerHTML = "";
    let i = 0;

    function escribir() {
        if (i < mensaje.length) {
            elemento.innerHTML += mensaje.charAt(i);
            i++;
            setTimeout(escribir, 40);
        } else {
            miniExplosionFinal();
        }
    }

    escribir();
}

function miniExplosionFinal() {
    for (let i = 0; i < 20; i++) {
        let brillo = document.createElement("div");
        brillo.innerHTML = "💜";
        brillo.style.position = "fixed";
        brillo.style.left = "50%";
        brillo.style.top = "50%";
        brillo.style.pointerEvents = "none";

        const angulo = Math.random() * 2 * Math.PI;
        const distancia = 120 + Math.random() * 60;

        const dx = Math.cos(angulo) * distancia;
        const dy = Math.sin(angulo) * distancia;

        brillo.animate([
            { transform: "translate(0,0)", opacity: 1 },
            { transform: `translate(${dx}px, ${dy}px)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: "ease-out"
        });

        document.body.appendChild(brillo);
        setTimeout(() => brillo.remove(), 1000);
    }
}

// Estelas mágicas moradas al mover el mouse
document.addEventListener("mousemove", (e) => {
    if (Math.random() > 0.85) {
        let brillo = document.createElement("div");
        brillo.innerHTML = "✨";
        brillo.style.position = "fixed";
        brillo.style.left = e.clientX + "px";
        brillo.style.top = e.clientY + "px";
        brillo.style.color = "#9c27b0";
        brillo.style.pointerEvents = "none";
        brillo.style.animation = "desvanecer 1s forwards";
        document.body.appendChild(brillo);
        setTimeout(() => brillo.remove(), 1000);
    }
});