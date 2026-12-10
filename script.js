let productos = JSON.parse(localStorage.getItem("productos") || "[]");
let clientes = JSON.parse(localStorage.getItem("clientes") || "[]");
let ventas = JSON.parse(localStorage.getItem("ventas") || "[]");

function guardar() {
    localStorage.setItem("productos", JSON.stringify(productos));
    localStorage.setItem("clientes", JSON.stringify(clientes));
    localStorage.setItem("ventas", JSON.stringify(ventas));
}

function mostrar(id) {
    document.querySelectorAll("main section").forEach(s => s.hidden = true);
    document.getElementById(id).hidden = false;
}

function agregarProducto() {
    let nombre = document.getElementById("nombre").value.trim();
    let precio = Number(document.getElementById("precio").value);
    let cantidad = Number(document.getElementById("cantidad").value);

    if (!nombre || precio <= 0 || cantidad <= 0 || !Number.isInteger(cantidad))
        return alert("Complete los datos correctamente.");

    productos.push({nombre, precio, cantidad});
    guardar();
    actualizar();

    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("cantidad").value = "";
}

function eliminarProducto(i) {
    productos.splice(i, 1);
    guardar();
    actualizar();
}

function agregarCliente() {
    let nombre = document.getElementById("nombreCliente").value.trim();
    let telefono = document.getElementById("telefono").value.trim();

    if (!nombre || !telefono) return alert("Complete los datos.");

    clientes.push({nombre, telefono});
    guardar();
    actualizar();

    document.getElementById("nombreCliente").value = "";
    document.getElementById("telefono").value = "";
}

function registrarVenta() {
    let nombre = document.getElementById("productoVenta").value.trim();
    let cantidad = Number(document.getElementById("cantidadVenta").value);

    let p = productos.find(x => x.nombre.toLowerCase() === nombre.toLowerCase());

    if (!p || !Number.isInteger(cantidad) || cantidad <= 0 || cantidad > p.cantidad)
        return alert("Producto no encontrado o existencia insuficiente.");

    p.cantidad -= cantidad;

    ventas.push({
        fecha: new Date().toLocaleString(),
        producto: p.nombre,
        cantidad,
        total: p.precio * cantidad
    });

    guardar();
    actualizar();

    document.getElementById("resultadoVenta").textContent =
        "Venta registrada: RD$ " + (p.precio * cantidad).toFixed(2);

    document.getElementById("productoVenta").value = "";
    document.getElementById("cantidadVenta").value = "";
}

function actualizar() {
    document.getElementById("listaProductos").innerHTML =
        productos.map((p, i) => `<tr>
        <td>${p.nombre}</td>
        <td>RD$ ${p.precio.toFixed(2)}</td>
        <td>${p.cantidad}</td>
        <td><button onclick="eliminarProducto(${i})">Eliminar</button></td>
        </tr>`).join("");

    document.getElementById("listaClientes").innerHTML =
        clientes.map(c => `<tr><td>${c.nombre}</td><td>${c.telefono}</td></tr>`).join("");

    document.getElementById("listaVentas").innerHTML =
        ventas.map(v => `<tr>
        <td>${v.fecha}</td><td>${v.producto}</td>
        <td>${v.cantidad}</td><td>RD$ ${v.total.toFixed(2)}</td>
        </tr>`).join("");

    document.getElementById("totalProductos").textContent = productos.length;
    document.getElementById("totalClientes").textContent = clientes.length;
    document.getElementById("totalVentas").textContent = ventas.length;

    document.getElementById("totalDinero").textContent =
        "RD$ " + ventas.reduce((s, v) => s + v.total, 0).toFixed(2);
}

actualizar();