/* ============================================================
   🧰 INVENTARIO.JS — Sistema de Inventario RPG Modular
   Conectado a: main.js, gachapon.js, estilos.css
   ============================================================ */

// ==== VARIABLES GLOBALES ====
let inventario = JSON.parse(localStorage.getItem("inventarioRPG")) || [];
let equipamiento = JSON.parse(localStorage.getItem("equipamientoRPG")) || {
  arma: null,
  armadura: null,
  accesorio: null
};

// ==== ELEMENTOS HTML ====
const contenedorInventario = document.getElementById("listaInventario");
const contenedorEquipamiento = document.getElementById("equipamiento");
const btnVaciarInventario = document.getElementById("vaciarInventario");

// ==== FUNCIONES PRINCIPALES ====

// 📦 Mostrar inventario completo
function renderizarInventario() {
  if (!contenedorInventario) return;

  contenedorInventario.innerHTML = "";

  if (inventario.length === 0) {
    contenedorInventario.innerHTML = `<p class="vacio">Tu inventario está vacío.</p>`;
    return;
  }

  inventario.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = `item-inventario item-${item.rareza}`;
    div.innerHTML = `
      <strong>${item.nombre}</strong><br>
      <small>${item.tipo.toUpperCase()} - ${item.rareza}</small><br>
      <button class="equipar" data-index="${index}">Equipar</button>
      <button class="eliminar" data-index="${index}">Eliminar</button>
    `;
    contenedorInventario.appendChild(div);
  });

  agregarEventosInventario();
}

// 🎒 Agregar item desde gachapon
function agregarItemInventario(item) {
  inventario.push(item);
  guardarInventario();
  renderizarInventario();
  registrarEventoGlobal(`📦 ${item.nombre} añadido al inventario.`);
}

// ⚙️ Equipar un ítem
function equiparItem(index) {
  const item = inventario[index];
  if (!item) return;

  // Equipar según tipo
  if (equipamiento[item.tipo]) {
    if (equipamiento[item.tipo]?.nombre === item.nombre) {
      registrarEventoGlobal(`❌ ${item.nombre} ya está equipado.`);
      return;
    }
    equipamiento[item.tipo] = item;
    registrarEventoGlobal(`🛡️ Equipaste ${item.nombre} (${item.tipo}).`);
    guardarEquipamiento();
    renderizarEquipamiento();
  } else {
    registrarEventoGlobal(`⚠️ No se puede equipar ese tipo de objeto.`);
  }
}

// ❌ Eliminar un ítem
function eliminarItem(index) {
  const eliminado = inventario.splice(index, 1)[0];
  guardarInventario();
  renderizarInventario();
  registrarEventoGlobal(`🗑️ Eliminaste ${eliminado.nombre}.`);
}

// 💾 Guardar en LocalStorage
function guardarInventario() {
  localStorage.setItem("inventarioRPG", JSON.stringify(inventario));
}

function guardarEquipamiento() {
  localStorage.setItem("equipamientoRPG", JSON.stringify(equipamiento));
}

// 🧍‍♂️ Mostrar equipamiento actual
function renderizarEquipamiento() {
  if (!contenedorEquipamiento) return;

  contenedorEquipamiento.innerHTML = `
    <div class="slot slot-arma">
      <h3>Arma</h3>
      ${equipamiento.arma ? `<div class="equip">${equipamiento.arma.nombre}</div>` : `<p>Vacío</p>`}
    </div>
    <div class="slot slot-armadura">
      <h3>Armadura</h3>
      ${equipamiento.armadura ? `<div class="equip">${equipamiento.armadura.nombre}</div>` : `<p>Vacío</p>`}
    </div>
    <div class="slot slot-accesorio">
      <h3>Accesorio</h3>
      ${equipamiento.accesorio ? `<div class="equip">${equipamiento.accesorio.nombre}</div>` : `<p>Vacío</p>`}
    </div>
  `;
}

// 🧹 Vaciar inventario completo
function vaciarInventario() {
  if (!confirm("¿Seguro que quieres vaciar todo el inventario?")) return;
  inventario = [];
  guardarInventario();
  renderizarInventario();
  registrarEventoGlobal("🧹 Inventario vaciado completamente.");
}

// ==== EVENTOS ====
function agregarEventosInventario() {
  document.querySelectorAll(".equipar").forEach(btn => {
    btn.addEventListener("click", e => equiparItem(e.target.dataset.index));
  });
  document.querySelectorAll(".eliminar").forEach(btn => {
    btn.addEventListener("click", e => eliminarItem(e.target.dataset.index));
  });
}

if (btnVaciarInventario) btnVaciarInventario.addEventListener("click", vaciarInventario);

// ==== LOG GLOBAL ====
window.registrarEventoGlobal = function (texto) {
  const log = document.getElementById("logInventario") || document.getElementById("logGachapon");
  if (!log) return;
  const p = document.createElement("p");
  p.textContent = texto;
  log.prepend(p);
};

// ==== EXPORTAR FUNCIÓN GLOBAL ====
window.agregarItemInventario = agregarItemInventario;

// ==== INICIALIZAR ====
renderizarInventario();
renderizarEquipamiento();
