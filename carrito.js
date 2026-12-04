let carrito = [];
function agregarAlCarrito(nombre, precio) {
  let encontrado = carrito.find(p => p.nombre === nombre);
  if (encontrado) { encontrado.cantidad++; } else { carrito.push({ nombre: nombre, precio: precio, cantidad: 1 }); }
  actualizarContador();
  alert(nombre + " agregado al carrito ✅");
}
function actualizarContador() {
  let total = 0;
  carrito.forEach(p => total += p.cantidad);
  document.getElementById("contador").textContent = total;
}
function abrirCarrito() {
  document.getElementById("vistaCarrito").style.display = "block";
  document.getElementById("vistaFormulario").style.display = "none";
  document.getElementById("vistaConfirmacion").style.display = "none";
  mostrarCarrito();
  document.getElementById("carritoModal").classList.add("activo");
}
function cerrarCarrito() { document.getElementById("carritoModal").classList.remove("activo"); }
function mostrarCarrito() {
  let lista = document.getElementById("listaCarrito");
  let total = 0;
  if (carrito.length === 0) { lista.innerHTML = "<p>Tu carrito está vacío</p>"; }
  else {
    lista.innerHTML = "";
    carrito.forEach((p, i) => {
      total += p.precio * p.cantidad;
      lista.innerHTML += `<div class="producto-carrito"><div><b>${p.nombre}</b><br>$${p.precio} MXN</div><div class="cantidad"><button onclick="cambiarCantidad(${i}, -1)">-</button><span>${p.cantidad}</span><button onclick="cambiarCantidad(${i}, 1)">+</button><button class="eliminar" onclick="eliminarProducto(${i})">🗑️</button></div></div>`;
    });
  }
  document.getElementById("totalCarrito").textContent = "Total: $" + total + " MXN";
}
function cambiarCantidad(i, cambio) {
  carrito[i].cantidad += cambio;
  if (carrito[i].cantidad <= 0) { carrito.splice(i, 1); }
  actualizarContador(); mostrarCarrito();
}
function eliminarProducto(i) { carrito.splice(i, 1); actualizarContador(); mostrarCarrito(); }
function mostrarFormulario() {
  if (carrito.length === 0) { alert("Tu carrito está vacío"); return; }
  let total = 0;
  carrito.forEach(p => total += p.precio * p.cantidad);
  document.getElementById("resumenCompra").textContent = "Total a pagar: $" + total + " MXN - " + carrito.length + " producto(s)";
  document.getElementById("vistaCarrito").style.display = "none";
  document.getElementById("vistaFormulario").style.display = "block";
}
function volverCarrito() {
  document.getElementById("vistaFormulario").style.display = "none";
  document.getElementById("vistaCarrito").style.display = "block";
}
function finalizarCompra(e) {
  e.preventDefault();
  let nombre = document.getElementById("nombre").value;
  let pago = document.getElementById("pago").value;
  let total = 0;
  carrito.forEach(p => total += p.precio * p.cantidad);
  document.getElementById("mensajeConfirmacion").innerHTML = "Gracias <b>" + nombre + "</b><br>Tu compra de <b>$" + total + " MXN</b> con <b>" + pago + "</b> fue exitosa.<br>Te enviamos los detalles a tu correo.";
  document.getElementById("vistaFormulario").style.display = "none";
  document.getElementById("vistaConfirmacion").style.display = "block";
  carrito = []; actualizarContador();
}
