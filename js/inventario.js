export function crearInventario() {
  const div = document.createElement("div");
  div.classList.add("modulo-inventario");

  div.innerHTML = `
    <h2>🎒 Inventario</h2>
    <ul id="listaObjetos"></ul>
    <button id="btnAgregar">Agregar objeto</button>
  `;

  const objetos = ["Espada", "Escudo", "Poción"];
  const lista = div.querySelector("#listaObjetos");
  const boton = div.querySelector("#btnAgregar");

  objetos.forEach(o => {
    const li = document.createElement("li");
    li.textContent = o;
    lista.appendChild(li);
  });

  boton.addEventListener("click", () => {
    const nuevo = prompt("Nombre del nuevo objeto:");
    if (nuevo) {
      const li = document.createElement("li");
      li.textContent = nuevo;
      lista.appendChild(li);
    }
  });

  return div;
}
