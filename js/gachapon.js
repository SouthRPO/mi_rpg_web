export function crearGachapon() {
  const div = document.createElement("div");
  div.classList.add("modulo-gachapon");

  div.innerHTML = `
    <h2>🎰 Gachapon</h2>
    <button id="tirar">Tirar</button>
    <p id="resultado"></p>
  `;

  const premios = ["Espada legendaria", "Poción mágica", "Nada 😅", "Escudo de hierro"];
  const btn = div.querySelector("#tirar");
  const resultado = div.querySelector("#resultado");

  btn.addEventListener("click", () => {
    const premio = premios[Math.floor(Math.random() * premios.length)];
    resultado.textContent = `Ganaste: ${premio}`;
  });

  return div;
}
