
// ===================================
// PANTALLAS
// ===================================

const inicio = document.getElementById("inicio");
const sorpresa = document.getElementById("sorpresa");
const juego = document.getElementById("juego");
const apagon = document.getElementById("apagon");
const victoria = document.getElementById("victoria");
const carta = document.getElementById("carta");

function cambiarPantalla(actual, siguiente) {
    actual.classList.add("oculta");
    siguiente.classList.remove("oculta");
}


// ===================================
// 1. BIENVENIDA
// ===================================

const abrirRegalo = document.getElementById("abrirRegalo");
const regaloInicial = document.getElementById("regalo");

function descubrirRegalo() {
    cambiarPantalla(inicio, sorpresa);
}

abrirRegalo.addEventListener("click", descubrirRegalo);
regaloInicial.addEventListener("click", descubrirRegalo);


// ===================================
// 2. COMIENZA LA BATALLA
// ===================================

document.getElementById("iniciarJuego").addEventListener("click", () => {
    cambiarPantalla(sorpresa, juego);
});


 // ===================================
 // 3. BATALLA CONTRA EL GRINCH
 // ===================================

let golpes = 0;
const maxGolpes = 5;

const arena = document.getElementById("arena");
const bate = document.getElementById("bateArrastrable");
const grinch = document.getElementById("grinch");

const contador = document.getElementById("contador");
const resultado = document.getElementById("resultado");
const fraseGrinch = document.getElementById("fraseGrinch");
const continuar = document.getElementById("continuar");

let golpeando = false;

// Posición inicial del bate
function colocarBate() {
    bate.style.left = "50%";
    bate.style.top = "auto";
    bate.style.bottom = "5px";
    bate.style.transform = "translateX(-50%)";
}

colocarBate();

// ===================================
// ATAQUE CON UN SOLO CLIC
// ===================================

bate.style.cursor = "pointer";

bate.addEventListener("click", lanzarBate);

async function lanzarBate() {

    if (golpeando || golpes >= maxGolpes) return;

    golpeando = true;

    const bateRect = bate.getBoundingClientRect();
    const grinchRect = grinch.getBoundingClientRect();

    // Centro del bate
    const bateX = bateRect.left + bateRect.width / 2;
    const bateY = bateRect.top + bateRect.height / 2;

    // Centro del Grinch
    const grinchX = grinchRect.left + grinchRect.width / 2;
    const grinchY = grinchRect.top + grinchRect.height / 2;

    const dx = grinchX - bateX;
    const dy = grinchY - bateY;

    const posicionInicial = "translateX(-50%) rotate(0deg)";

    const posicionAtaque =
        `translate(calc(-50% + ${dx}px), ${dy}px) rotate(-55deg)`;

    // Ataque y regreso en UNA sola animación
    const animacion = bate.animate(
        [
            { transform: posicionInicial, offset: 0 },
            { transform: posicionAtaque, offset: 0.45 },
            { transform: posicionInicial, offset: 1 }
        ],
        {
            duration: 650,
            easing: "ease-in-out",
            fill: "forwards"
        }
    );

    await animacion.finished;

    // IMPORTANTE: eliminar la animación terminada
    // para que no conserve la posición del ataque.
    animacion.cancel();

    colocarBate();

    // Registrar el golpe
    golpeando = false;
    registrarGolpe();
}

// ===================================
// REGISTRAR GOLPE
// ===================================

function registrarGolpe() {

    if (golpeando || golpes >= maxGolpes) return;

    golpeando = true;
    golpes++;

    contador.textContent = `Golpes: ${golpes} / ${maxGolpes}`;

    grinch.classList.remove("golpeado");
    void grinch.offsetWidth;
    grinch.classList.add("golpeado");

    const frasesGrinch = [
        "¡AUCHHH! 😵",
        "¡OYEEEEEEEEEEE! ",
        "¡NO ME ATRAPARÁS!",
        "¡AYUDAAAAAA! 😱",
        "¡ME LAS PAGARÁS! 🏃"
    ];

    const mensajes = [
        "¡Le diste!",
        "¡JAJAJA!",
        "¡El Grinch está asustado! 😭",
        "😈¡Ya casi lo tienes! 😈",
        "¡GANASTE! 🎁"
    ];

    fraseGrinch.textContent = frasesGrinch[golpes - 1];
    resultado.textContent = mensajes[golpes - 1];

    if (golpes < maxGolpes) {

        const posiciones = [
            { left: "5%", top: "15%" },
            { left: "65%", top: "10%" },
            { left: "15%", top: "55%" },
            { left: "65%", top: "50%" }
        ];

        const posicion = posiciones[golpes - 1];

        grinch.style.left = posicion.left;
        grinch.style.top = posicion.top;

        setTimeout(() => {
            golpeando = false;
        }, 500);

    } else {

        grinch.classList.add("huyendo");
        bate.style.pointerEvents = "none";

        setTimeout(() => {
            continuar.classList.remove("oculta");
        }, 1200);
    }
}

// ===================================
// 4. EL GRINCH HUYE Y SE APAGAN LAS LUCES
// ===================================

continuar.addEventListener("click", () => {
    cambiarPantalla(juego, apagon);
});


// ===================================
// 5. BUSCAR LOS CINCO REGALOS
// ===================================

const regalos = document.querySelectorAll(".regalo-busqueda");

const contadorRegalos = document.getElementById("contadorRegalos");
const modalRecuerdo = document.getElementById("modalRecuerdo");

const fotoRecuerdo = document.getElementById("fotoRecuerdo");
const tituloRecuerdo = document.getElementById("tituloRecuerdo");
const fraseRecuerdo = document.getElementById("fraseRecuerdo");

const cerrarRecuerdo = document.getElementById("cerrarRecuerdo");
const continuarBusqueda = document.getElementById("continuarBusqueda");

let encontrados = 0;
let regaloActual = null;

// Aquí puedes cambiar las frases y los nombres de tus fotos.
const recuerdos = {
    1: {
        foto: "img/Pequeñas.jpeg",
        frase: "Qué bonito es mirar atrás y descubrir que una de las partes más lindas de mi infancia siempre fuiste y serás tú. 💗"
    },
    2: {
        foto: "img/Yo misma.jpeg",
        frase: "Gracias por ser esa persona con la que puedo seguir siendo niña. Recuerdo que hace días me preguntaste ¿Por qué la gente duraba horas en llamada? Y estoy segura de que si estuviera lejos de ti, Yo seria una de esas personas. ☺️"
    },
    3: {
        foto: "img/Afortunada.jpeg",
        frase: "A veces pienso en lo afortunada que soy por tenerte y me doy cuenta que no necesito que la vida sea perfecta mientras pueda compartirla contigo. 💜"
    },
    4: {
        foto: "img/Señora.jpeg",
        frase: "Gracias por nunca decirme que no cuando se me ocurre algo sin sentido. (¿Por qué parezco una señora en esta foto? Vos pareces un DEMONIO JAJA). 🥹"
    },
    5: {
        foto: "img/Collage.jpeg",
        frase: "Cada foto guarda una parte de nuestra historia, pero ninguna alcanza a mostrar todo el amor que siento por ti. ❤️"
    }
};

// Linterna: sigue el mouse o el dedo
function moverLinterna(e) {
    apagon.style.setProperty("--linterna-x", `${e.clientX}px`);
    apagon.style.setProperty("--linterna-y", `${e.clientY}px`);
}

apagon.addEventListener("pointermove", moverLinterna);
apagon.addEventListener("pointerdown", moverLinterna);

// Abrir recuerdo al encontrar un regalo
regalos.forEach((regalo) => {
    regalo.addEventListener("click", () => {
        if (regalo.classList.contains("encontrado")) return;

        regaloActual = regalo;

        const numero = regalo.dataset.regalo;
        const recuerdo = recuerdos[numero];

        tituloRecuerdo.textContent = `¡Regalo ${numero}! 🎁`;
        fotoRecuerdo.src = recuerdo.foto;
        fraseRecuerdo.textContent = recuerdo.frase;

        modalRecuerdo.classList.remove("oculta");
    });
});

// Cerrar recuerdo y marcar regalo como encontrado
cerrarRecuerdo.addEventListener("click", () => {
    if (!regaloActual) return;

    regaloActual.classList.add("encontrado");
    encontrados++;

    contadorRegalos.textContent = `Regalos encontrados: ${encontrados} / 5`;

    modalRecuerdo.classList.add("oculta");
    regaloActual = null;

    if (encontrados === 5) {
        contadorRegalos.textContent = "¡Encontraste los cinco recuerdos! 💗";
        continuarBusqueda.classList.remove("oculta");
    }
});

// Después de encontrar los cinco regalos comienza el último juego
continuarBusqueda.addEventListener("click", () => {
    cambiarPantalla(apagon, ultimoJuego);
    iniciarUltimoJuego();
});

// ===================================
// 6. VICTORIA Y CARTA FINAL
// ===================================

document.getElementById("verCarta").addEventListener("click", () => {
    cambiarPantalla(victoria, carta);
});


// ===================================
// ÚLTIMO JUEGO: ESQUIVAR AL GRINCH
// ===================================

const ultimoJuego = document.getElementById("ultimoJuego");
const arenaEsquivar = document.getElementById("arenaEsquivar");
const personajeOri = document.getElementById("personajeOri");
const grinchLanzador = document.getElementById("grinchLanzador");

const vidasTexto = document.getElementById("vidas");
const tiempoTexto = document.getElementById("tiempo");
const mensajeJuego = document.getElementById("mensajeJuego");

const moverIzquierda = document.getElementById("moverIzquierda");
const moverDerecha = document.getElementById("moverDerecha");
const reintentarJuego = document.getElementById("reintentarJuego");
const terminarJuego = document.getElementById("terminarJuego");

let vidasOri = 5;
let tiempoOri = 20;
let posicionOri = 50;
let juegoActivo = false;
let intervaloTiempo;
let intervaloNieve;
let animacionJuego;
let teclas = {};
let bolasNieve = [];

function iniciarUltimoJuego() {
    vidasOri = 5;
    tiempoOri = 20;
    posicionOri = 50;
    juegoActivo = true;
    teclas = {};

    limpiarJuego();

    personajeOri.style.left = "50%";
    actualizarMarcador();

    mensajeJuego.textContent = "¡Cuidado con las bolas de nieve! ❄️";
    reintentarJuego.classList.add("oculta");
    terminarJuego.classList.add("oculta");

    intervaloTiempo = setInterval(() => {
        if (!juegoActivo) return;

        tiempoOri--;
        actualizarMarcador();

        if (tiempoOri <= 0) {
            ganarJuego();
        }
    }, 1000);

    intervaloNieve = setInterval(lanzarNieve, 350);

    animacionJuego = requestAnimationFrame(moverElementos);
}

function actualizarMarcador() {
    vidasTexto.textContent = "❤️ ".repeat(vidasOri);
    tiempoTexto.textContent = `Tiempo: ${tiempoOri} segundos`;
}

function limpiarJuego() {
    clearInterval(intervaloTiempo);
    clearInterval(intervaloNieve);

    if (animacionJuego) {
        cancelAnimationFrame(animacionJuego);
    }

    bolasNieve.forEach(bola => bola.elemento.remove());
    bolasNieve = [];
}

function moverOri(direccion) {
    if (!juegoActivo) return;

    posicionOri += direccion * 1.2;
    posicionOri = Math.max(7, Math.min(93, posicionOri));

    personajeOri.style.left = posicionOri + "%";
}

function lanzarNieve() {
    if (!juegoActivo) return;

    const bola = document.createElement("div");
    bola.className = "bola-nieve";

    const posicionX = 5 + Math.random() * 90;

    bola.style.left = posicionX + "%";
    bola.style.top = "85px";

    arenaEsquivar.appendChild(bola);

    bolasNieve.push({
        elemento: bola,
        x: posicionX,
        y: 85,
        velocidad: 3.5 + Math.random() * 3
    });
}

function moverElementos() {
    if (!juegoActivo) return;

    if (teclas.ArrowLeft || teclas.a || teclas.A) {
        moverOri(-1);
    }

    if (teclas.ArrowRight || teclas.d || teclas.D) {
        moverOri(1);
    }

    const personajeRect = personajeOri.getBoundingClientRect();

    bolasNieve.forEach((bola, indice) => {

        // Aumentar velocidad progresivamente
const dificultad = (20 - tiempoOri) * 0.08;

// Mover cada bola hacia abajo
bola.y += bola.velocidad + dificultad;

bola.elemento.style.top = `${bola.y}px`;

        const bolaRect = bola.elemento.getBoundingClientRect();

        const colision =
            bolaRect.left < personajeRect.right - 12 &&
            bolaRect.right > personajeRect.left + 12 &&
            bolaRect.top < personajeRect.bottom - 12 &&
            bolaRect.bottom > personajeRect.top + 12;

        if (colision) {
            bola.elemento.remove();
            bolasNieve.splice(indice, 1);
            perderVida();
            return;
        }

        if (bola.y > arenaEsquivar.clientHeight) {
            bola.elemento.remove();
            bolasNieve.splice(indice, 1);
        }
    });

    animacionJuego = requestAnimationFrame(moverElementos);
}

function perderVida() {
    if (!juegoActivo) return;

    vidasOri--;
    actualizarMarcador();

    if (vidasOri <= 0) {
        perderJuego();
    }
}

function ganarJuego() {
    juegoActivo = false;
    limpiarJuego();

    mensajeJuego.textContent = "¡¡¡LO LOGRASTE, VEVA!!! 😱💗";
    terminarJuego.classList.remove("oculta");
}

function perderJuego() {
    juegoActivo = false;
    limpiarJuego();

    mensajeJuego.textContent = "¡El Grinch te atrapó! JAJAJA 😈";
    reintentarJuego.classList.remove("oculta");
}

// CONTROLES DEL TECLADO

document.addEventListener("keydown", (e) => {
    teclas[e.key] = true;
});

document.addEventListener("keyup", (e) => {
    teclas[e.key] = false;
});

// CONTROLES DEL CELULAR

moverIzquierda.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    teclas.ArrowLeft = true;
});

moverIzquierda.addEventListener("pointerup", () => {
    teclas.ArrowLeft = false;
});

moverIzquierda.addEventListener("pointerleave", () => {
    teclas.ArrowLeft = false;
});

moverDerecha.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    teclas.ArrowRight = true;
});

moverDerecha.addEventListener("pointerup", () => {
    teclas.ArrowRight = false;
});

moverDerecha.addEventListener("pointerleave", () => {
    teclas.ArrowRight = false;
});

// REINTENTAR

reintentarJuego.addEventListener("click", iniciarUltimoJuego);


// IR A LA CARTA DESPUÉS DE GANAR EL ÚLTIMO JUEGO

terminarJuego.addEventListener("click", () => {
    cambiarPantalla(ultimoJuego, carta);
});

// PASAR DE LA CARTA AL ÚLTIMO REGALO

const regaloFinal = document.getElementById("regaloFinal");

const botonUltimoRegalo = document.createElement("button");

botonUltimoRegalo.textContent = "Descubrir el último regalo 🎁";

botonUltimoRegalo.addEventListener("click", () => {
    cambiarPantalla(carta, regaloFinal);
});

carta.appendChild(botonUltimoRegalo);

// ===================================
// SORPRESA FINAL: FOTO ESPECIAL
// ===================================


// ===================================
// SORPRESA FINAL: FOTO ESPECIAL
// ===================================

const fotoFinalContenedor = document.getElementById("fotoFinalContenedor");
const mensajeSecreto = document.getElementById("mensajeSecreto");
const textoCajita = document.getElementById("textoCajita");

// Canción favorita de Ori 🎶
const cancionFinal = new Audio("audio/Audio.mp3");
cancionFinal.volume = 0.7;

// Evitar que se repita la apertura
let regaloFinalAbierto = false;

if (fotoFinalContenedor && mensajeSecreto && textoCajita) {

    fotoFinalContenedor.addEventListener("click", () => {

        if (regaloFinalAbierto) return;

        regaloFinalAbierto = true;

        // Abrir la fotografía
        fotoFinalContenedor.classList.add("abierta");

        // Reproducir canción
        cancionFinal.currentTime = 0;

        cancionFinal.play().catch(error => {
            console.log("No se pudo reproducir la canción:", error);
        });

        // Cambiar el mensaje
        textoCajita.textContent = "¡Una lluvia de amor para ti! 💜";

        // Comenzar lluvia de flores
        lanzarFlores();

        // Mostrar mensaje especial
        setTimeout(() => {

            mensajeSecreto.classList.remove("oculta");

            textoCajita.textContent =
                "Para mi persona favorita. 🥹💗";

        }, 1000);

    });

}


// ===================================
// 🌸 LLUVIA DE FLORES LILAS
// ===================================

function lanzarFlores() {

    const contenedor = document.getElementById("lluviaFlores");

    if (!contenedor) return;

    const flores = [
        "img/Flor1.png",
        "img/Flor2.png",
        "img/Flor3.png",
        "img/Flor4.png",
        "img/Flor5.png",
        "img/Flor6.png",
        "img/Flor7.png",
        "img/Flor8.png",
        "img/Flor9.png"
    ];

    let tiempo = 0;

    const duracionTotal = 8000;

    const intervalo = setInterval(() => {

        for (let i = 0; i < 5; i++) {

            const flor = document.createElement("img");

            flor.src = flores[
                Math.floor(Math.random() * flores.length)
            ];

            flor.classList.add("flor");

            // Distribución equilibrada por toda la pantalla
            flor.style.left = (3 + Math.random() * 94) + "%";

            // Tamaños variados
            flor.style.width = (140 + Math.random() * 90) + "px";

            // Movimiento más lento y delicado
            const duracion = 5 + Math.random() * 2;

            flor.style.animationDuration = duracion + "s";

            contenedor.appendChild(flor);

            setTimeout(() => {
                flor.remove();
            }, duracion * 1000 + 500);

        }

        tiempo += 280;

        if (tiempo >= duracionTotal) {
            clearInterval(intervalo);
        }

    }, 280);

}