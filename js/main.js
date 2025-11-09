import { crearInventario } from './inventario.js';
import { crearGachapon } from './gachapon.js';

document.addEventListener("DOMContentLoaded", () => {
  const contInventario = document.getElementById("mod-inventario");
  const contGachapon = document.getElementById("mod-gachapon");

  contInventario.appendChild(crearInventario());
  contGachapon.appendChild(crearGachapon());
});
