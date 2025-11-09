/* ============================================================
   🎰 GACHAPON.JS — Sistema de Ruleta RPG Modular
   Conectado a: main.js, inventario.js, estilos.css
   ============================================================ */

// ==== CONFIGURACIÓN GENERAL ====
const ruletaCanvas = document.getElementById("ruleta");
const ctx = ruletaCanvas ? ruletaCanvas.getContext("2d") : null;

const resultadosDiv = document.getElementById("resultados");
const logDiv = document.getElementById("logGachapon");
const btn1 = document.getElementById("tirar1");
const btn10 = document.getElementById("tirar10");

// ==== BASE DE DATOS DE OBJETOS (Puedes ampliar) ====
const baseDeItems = [
  // ⚔️ ARMAS
  { nombre: "Espada de Hierro", tipo: "arma", rareza: "común", color: "#ccc" },
  { nombre: "Hacha de Batalla", tipo: "arma", rareza: "raro", color: "#3498db" },
  { nombre: "Lanza de Cristal", tipo: "arma", rareza: "épico", color: "#9b59b6" },
  { nombre: "Katana Legendaria", tipo: "arma", rareza: "legendario", color: "#f1c40f" },

  // 🛡️ ARMADURAS
  { nombre: "Armadura Ligera", tipo: "armadura", rareza: "común", color: "#ccc" },
  { nombre: "Armadura de Dragón", tipo: "armadura", rareza: "épico", color: "#9b59b6" },

  // 💍 ACCESORIOS
  { nombre: "Anillo de Fuego", tipo: "accesorio", rareza: "raro", color: "#e67e22" },
  { nombre: "Collar del Vacío", tipo: "accesorio", rareza: "legendario", color: "#f1c40f" },

  // 🧪 CONSUMIBLES
  { nombre: "Poción de Vida", tipo: "consumible", rareza: "común", color: "#2ecc71" },
  { nombre: "Elixir de Energía", tipo: "consumible", rareza: "raro", color: "#27ae60" },
  { nombre: "Poción Mística", tipo: "consumible", rareza: "épico", color: "#9b59b6" }
];

// ==== CONFIG DE PROBABILIDADES ====
const probabilidad = {
  común: 60,
  raro: 25,
  épico: 10,
  legendario: 5
};

// ==== FUNCIÓN PRINCIPAL DE RULETA ====
function tirarRuleta(cantidad = 1) {
  for (let i = 0; i < cantidad; i++) {
    const item = obtenerItemAleatorio();
    mostrarResultado(item);
    agregarAlInventario(item);
  }
}

// ==== OBTENER ITEM ALEATORIO CON RAREZA ====
function obtenerItemAleatorio() {
  const random = Math.random() * 100;
  let rarezaSeleccionada = "común";

  if (random > 95) rarezaSeleccionada = "legendario";
  else if (random > 85) rarezaSeleccionada = "épico";
  else if (random > 60) rarezaSeleccionada = "raro";

  const posibles = baseDeItems.filter(i => i.rareza === rarezaSeleccionada);
  return posibles[Math.floor(Math.random() * posibles.length)];
}

// ==== MOSTRAR RESULTADO EN PANTALLA ====
function mostrarResultado(item) {
  if (!resultadosDiv) return;
  const div = document.createElement("div");
  div.className = `item item-${item.rareza}`;
  div.style.borderColor = item.color;
  div.innerHTML = `
    <strong>${item.nombre}</strong><br>
    <small>${item.tipo.toUpperCase()} - ${item.rareza}</small>
  `;
  resultadosDiv.prepend(div);

  registrarEvento(`🎁 Obtuviste: ${item.nombre} (${item.rareza})`);
}

// ==== AGREGAR AUTOMÁTICAMENTE AL INVENTARIO (si existe inventario.js) ====
function agregarAlInventario(item) {
  if (typeof window.agregarItemInventario === "function") {
    window.agregarItemInventario(item);
    registrarEvento(`🧰 ${item.nombre} añadido al inventario.`);
  }
}

// ==== ANIMACIÓN RULETA (simulada con Canvas) ====
let angulo = 0;
let girando = false;

function dibujarRuleta() {
  if (!ctx) return;
  const segmentos = baseDeItems.length;
  const anguloPorItem = (2 * Math.PI) / segmentos;

  for (let i = 0; i < segmentos; i++) {
    const inicio = i * anguloPorItem;
    ctx.beginPath();
    ctx.moveTo(150, 150);
    ctx.arc(150, 150, 150, inicio, inicio + anguloPorItem);
    ctx.fillStyle = baseDeItems[i].color;
    ctx.fill();
    ctx.save();
    ctx.translate(150, 150);
    ctx.rotate(inicio + anguloPorItem / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#000";
    ctx.font = "bold 12px Poppins";
    ctx.fillText(baseDeItems[i].nombre, 140, 5);
    ctx.restore();
  }
}

// ==== INICIAR GIRO DE RULETA ====
function girarRuleta() {
  if (girando) return;
  girando = true;
  let velocidad = 0.3 + Math.random() * 0.2;
  const freno = 0.995;

  const animar = () => {
    ctx.clearRect(0, 0, 300, 300);
    ctx.save();
    ctx.translate(150, 150);
    ctx.rotate(angulo);
    ctx.translate(-150, -150);
    dibujarRuleta();
    ctx.restore();

    angulo += velocidad;
    velocidad *= freno;

    if (velocidad < 0.002) {
      girando = false;
      const item = obtenerItemAleatorio();
      mostrarResultado(item);
      agregarAlInventario(item);
      registrarEvento("🎯 La ruleta se detuvo...");
      return;
    }
    requestAnimationFrame(animar);
  };
  animar();
}

// ==== BOTONES DE TIRADA ====
if (btn1) btn1.addEventListener("click", () => girarRuleta());
if (btn10) btn10.addEventListener("click", () => tirarRuleta(10));

// ==== FUNCIÓN DE LOG GENERAL ====
function registrarEvento(texto) {
  if (logDiv) {
    const p = document.createElement("p");
    p.textContent = texto;
    logDiv.prepend(p);
  } else if (typeof window.registrarEventoGlobal === "function") {
    window.registrarEventoGlobal(texto);
  }
}

// ==== INICIALIZAR ====
if (ctx) dibujarRuleta();
