let carrito = [];
const contador = document.getElementById("contador");
const listaCarrito = document.getElementById("listaCarrito");
const total = document.getElementById("total");
const fondoCarrito = document.getElementById("fondoCarrito");
const fondoCompra = document.getElementById("fondoCompra");
const fondoConfirmacion = document.getElementById("fondoConfirmacion");

document.querySelectorAll(".agregar").forEach(boton => {
  boton.addEventListener("click", () => {
    const id = boton.dataset.id;
    const nombre = boton.dataset.nombre;
    const precio = Number(boton.dataset.precio);
    const existente = carrito.find(p => p.id === id);
    if (existente) { existente.cantidad++; } else { carrito.push({id, nombre, precio, cantidad: 1}); }
    actualizarCarrito();
    boton.textContent = "¡Agregado!";
    setTimeout(() => { boton.textContent = "Agregar al carrito"; }, 1000);
  });
});

function actualizarCarrito() {
  listaCarrito.innerHTML = "";
  let suma = 0; let cantidadTotal = 0;
  if (carrito.length === 0) { listaCarrito.innerHTML = "<p>Tu carrito está vacío.</p>"; }
  carrito.forEach(producto => {
    suma += producto.precio * producto.cantidad;
    cantidadTotal += producto.cantidad;
    const elemento = document.createElement("div");
    elemento.className = "producto-carrito";
    elemento.innerHTML = `<div><p><strong>${producto.nombre}</strong></p><p>$${producto.precio} MXN c/u</p></div><div class="cantidad"><button data-accion="menos" data-id="${producto.id}">−</button><span>${producto.cantidad}</span><button data-accion="mas" data-id="${producto.id}">+</button><button class="eliminar" data-accion="eliminar" data-id="${producto.id}">X</button></div>`;
    listaCarrito.appendChild(elemento);
  });
  contador.textContent = cantidadTotal;
  total.textContent = suma;
  document.getElementById("totalCompra").textContent = suma;
}

listaCarrito.addEventListener("click", evento => {
  const boton = evento.target.closest("button");
  if (!boton) return;
  const id = boton.dataset.id; const accion = boton.dataset.accion;
  const producto = carrito.find(p => p.id === id);
  if (!producto) return;
  if (accion === "mas") producto.cantidad++;
  if (accion === "menos") { producto.cantidad--; if (producto.cantidad <= 0) carrito = carrito.filter(p => p.id !== id); }
  if (accion === "eliminar") carrito = carrito.filter(p => p.id !== id);
  actualizarCarrito();
});

document.getElementById("abrirCarrito").onclick = () => fondoCarrito.classList.add("activo");
document.getElementById("cerrarCarrito").onclick = () => fondoCarrito.classList.remove("activo");
document.getElementById("irCompra").onclick = () => {
  if (carrito.length === 0) { alert("Primero agrega un producto al carrito."); return; }
  fondoCarrito.classList.remove("activo");
  fondoCompra.classList.add("activo");
};
document.getElementById("cerrarCompra").onclick = () => fondoCompra.classList.remove("activo");
document.getElementById("formCompra").addEventListener("submit", evento => {
  evento.preventDefault();
  const nombre = document.getElementById("nombre").value;
  const correo = document.getElementById("correo").value;
  document.getElementById("mensajeConfirmacion").textContent = "Gracias, " + nombre + ". Tu pedido de $" + total.textContent + " MXN ha sido registrado como demostración. El correo es: " + correo + ".";
  fondoCompra.classList.remove("activo");
  fondoConfirmacion.classList.add("activo");
  carrito = []; actualizarCarrito();
  document.getElementById("formCompra").reset();
});
document.getElementById("terminar").onclick = () => fondoConfirmacion.classList.remove("activo");
[fondoCarrito, fondoCompra, fondoConfirmacion].forEach(fondo => {
  fondo.addEventListener("click", evento => { if (evento.target === fondo) fondo.classList.remove("activo"); });
});
