// 1. BIENVENIDA
const bienvenida = document.getElementById("pantalla-bienvenida");
const btnAbrir = document.getElementById("btn-abrir");
document.body.classList.add("bloqueado");

btnAbrir.addEventListener("click", () => {
  bienvenida.classList.add("oculta");
  document.body.classList.remove("bloqueado");
});

// 2. NIEVE SUTIL
const contenedorNieve = document.getElementById("nieve");
for (let i = 0; i < 28; i++) {
  const copo = document.createElement("span");
  copo.className = "copo";
  const tam = Math.random() * 4 + 2;
  copo.style.width = `${tam}px`;
  copo.style.height = `${tam}px`;
  copo.style.left = `${Math.random() * 100}%`;
  copo.style.animationDuration = `${Math.random() * 7 + 6}s`;
  copo.style.animationDelay = `${Math.random() * 6}s`;
  contenedorNieve.appendChild(copo);
}

// 3. GALERIA "BAJO EL ARBOL"
const regalos = document.querySelectorAll(".regalo-card");
const contadorRegalos = document.getElementById("contador-regalos");

function actualizarContadorRegalos() {
  const abiertos = document.querySelectorAll(".regalo-card.abierto").length;
  contadorRegalos.textContent = `• ${abiertos} de ${regalos.length} fotos desbloqueadas`;
}

regalos.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.add("abierto");
    actualizarContadorRegalos();
  });
});

// 4. CONTADOR DE DIAS JUNTOS
// Fecha de inicio: 10 de agosto de 2025
const fechaInicio = new Date(2025, 7, 10); // Mes 7 = agosto en JS (empieza en 0)
const hoy = new Date();
const diferenciaMs = hoy - fechaInicio;
const diasJuntos = Math.max(0, Math.floor(diferenciaMs / (1000 * 60 * 60 * 24)));

document.getElementById("dias-juntos").textContent = diasJuntos;

// Calculo simple de Navidades juntos (2025 fue la 1ra, 2026 es la 2da)
const navidadesJuntos = Math.max(1, hoy.getFullYear() - fechaInicio.getFullYear() + 1);
document.getElementById("navidades-texto").textContent =
  `Esta es nuestra Navidad número ${navidadesJuntos}. Y seguiremos sumando muchas más ❤️`;

// 5. MENSAJE DE VOZ
const audio = document.getElementById("audio-voz");
const btnAudio = document.getElementById("btn-audio");
const onda = document.getElementById("onda-audio");
const txtActual = document.getElementById("audio-actual");
const txtTotal = document.getElementById("audio-total");

// Generamos 28 barras decorativas de onda
const alturas = [14, 24, 34, 18, 28, 38, 20, 16, 30, 40, 22, 18, 32, 26, 14, 36, 28, 20, 34, 24, 16, 30, 38, 22, 18, 28, 20, 14];
const barras = alturas.map((h) => {
  const b = document.createElement("span");
  b.className = "barra";
  b.style.height = `${h}px`;
  onda.appendChild(b);
  return b;
});

function formatearTiempo(seg) {
  if (isNaN(seg)) return "0:00";
  const m = Math.floor(seg / 60);
  const s = Math.floor(seg % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

audio.addEventListener("loadedmetadata", () => {
  txtTotal.textContent = formatearTiempo(audio.duration);
});

btnAudio.addEventListener("click", () => {
  if (audio.paused) {
    audio.play().catch(() => {
      alert("Agregá tu archivo audio/mensaje-voz.mp3 para reproducir el mensaje.");
    });
    btnAudio.textContent = "❚❚";
  } else {
    audio.pause();
    btnAudio.textContent = "▶";
  }
});

audio.addEventListener("timeupdate", () => {
  txtActual.textContent = formatearTiempo(audio.currentTime);
  const progreso = audio.duration ? audio.currentTime / audio.duration : 0;
  const activas = Math.floor(progreso * barras.length);
  barras.forEach((b, i) => b.classList.toggle("activa", i < activas));
});

audio.addEventListener("ended", () => {
  btnAudio.textContent = "▶";
});

// NUESTRA CANCIÓN (MP3)
const audioCancion = document.getElementById("audio-cancion");
const btnCancion = document.getElementById("btn-cancion");
const barraCancion = document.getElementById("barra-cancion");
const cancionActual = document.getElementById("cancion-actual");
const cancionTotal = document.getElementById("cancion-total");
const disco = document.getElementById("disco");

audioCancion.addEventListener("loadedmetadata", () => {
  cancionTotal.textContent = formatearTiempo(audioCancion.duration);
});

btnCancion.addEventListener("click", () => {
  if (audioCancion.paused) {
    // Si está sonando el mensaje de voz, lo pausa para que no se pisen
    if (typeof audio !== "undefined" && !audio.paused) {
      audio.pause();
      btnAudio.textContent = "▶";
    }
    audioCancion.play().catch(() => {
      alert("Agregá el archivo audio/nuestra-cancion.mp3 para reproducir la canción.");
    });
    btnCancion.textContent = "❚❚";
    disco.classList.remove("pausado");
  } else {
    audioCancion.pause();
    btnCancion.textContent = "▶";
    disco.classList.add("pausado");
  }
});

audioCancion.addEventListener("timeupdate", () => {
  cancionActual.textContent = formatearTiempo(audioCancion.currentTime);
  if (audioCancion.duration) {
    barraCancion.value = (audioCancion.currentTime / audioCancion.duration) * 100;
  }
});

barraCancion.addEventListener("input", () => {
  if (audioCancion.duration) {
    audioCancion.currentTime = (barraCancion.value / 100) * audioCancion.duration;
  }
});

audioCancion.addEventListener("ended", () => {
  btnCancion.textContent = "▶";
  disco.classList.add("pausado");
  barraCancion.value = 0;
});

// 6. MAPA DE NUESTRA HISTORIA
// Para agregar un lugar nuevo, copiar y pegar otro objeto en este array.
const lugares = [
  {
    numero: 1,
    nombre: "Córdoba Capital",
    fecha: "Todos los dias <3",
    descripcion: "Nuestro lugar de todos los días y tantos recuerdos juntos.",
    coords: [-31.4201, -64.1888]
  },
  {
    numero: 2,
    nombre: "Río Ceballos",
    fecha: "16/03/2025",
    descripcion: "Nuestro primer beso.",
    coords: [-31.174, -64.316]
  },
  {
    numero: 3,
    nombre: "Parador Julio Cesare",
    fecha: "10/08/2025",
    descripcion: "EL lugar donde todo comenzó.",
    coords: [-31.651, -64.796]
  },
  {
    numero: 4,
    nombre: "Capilla del Monte",
    fecha: "09/01/2026",
    descripcion: "Viaje a un lugar ideal para la desconexión.",
    coords: [-30.858, -64.524]
  },
  {
    numero: 5,
    nombre: "General Alvear, Mendoza",
    fecha: "05/01/2026",
    descripcion: "De visita en la casa de la Tia Cris.",
    coords: [-34.972, -67.694]
  },
  {
    numero: 6,
    nombre: "Alta Gracia",
    fecha: "17/05/2026",
    descripcion: "Nuestra aventura por Alta Gracia, un lugar lleno de historia y encanto.",
    coords: [-31.658672, -64.431682]
  },
];

const mapa = L.map("mapa", { scrollWheelZoom: false });

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap",
  maxZoom: 19
}).addTo(mapa);

const marcadores = [];
const listaLugares = document.getElementById("lista-lugares");

lugares.forEach((lugar) => {
  const icono = L.divIcon({
    className: "",
    html: `<div class="pin-numero">${lugar.numero}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14]
  });

  const marker = L.marker(lugar.coords, { icon: icono })
    .addTo(mapa)
    .bindPopup(`<strong>${lugar.nombre}</strong><br>${lugar.descripcion}`);

  marcadores.push(marker);

  // Creamos la tarjeta debajo del mapa
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "lugar-card";
  btn.innerHTML = `
    <span class="lugar-badge">${lugar.numero}</span>
    <div>
      <p class="lugar-titulo">${lugar.nombre} <span class="lugar-fecha">${lugar.fecha}</span></p>
      <p class="lugar-desc">${lugar.descripcion}</p>
    </div>
  `;
  btn.addEventListener("click", () => {
    mapa.flyTo(lugar.coords, 11, { duration: 1.1 });
    marker.openPopup();
  });
  listaLugares.appendChild(btn);
});

// Ajusta el zoom inicial para que se vean los 5 puntos (Cordoba y Mendoza)
const grupo = L.featureGroup(marcadores);
mapa.fitBounds(grupo.getBounds().pad(0.25));