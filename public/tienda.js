const CATEGORIAS = [
  { id: "Joyas", nombre: "Joyas", descripcion: "Anillos de plata 925, abridores de acero quirúrgico y accesorios delicados.", imagen: "img/prod (9).png" },
  { id: "Tecnología", nombre: "Tecnología", descripcion: "Auriculares Sony, equipamiento gamer y drones de última generación.", imagen: "img/prod (14).png" },
  { id: "Juguetes", nombre: "Juguetes", descripcion: "Juegos didácticos, bloques de construcción, autos y aviones de madera.", imagen: "img/prod (10).png" },
  { id: "Moda y accesorios", nombre: "Moda y accesorios", descripcion: "Relojes, gorras urbanas y cintos para completar tu estilo.", imagen: "img/prod (12).png" },
  { id: "Indumentaria", nombre: "Indumentaria", descripcion: "Remeras, camisas, pantalones de gabardina, camperas de cuero y vestidos.", imagen: "img/prod (13).png" }
];

let productos = [
  { id: 1, categoria: "Joyas", nombre: "Abridor de Acero Quirúrgico Dorado", precio: 8500, descripcion: "Aros abridores hipoalergénicos de acero quirúrgico con baño dorado.", stock: 10, imagen: "img/prod (1).jpg" },
  { id: 2, categoria: "Joyas", nombre: "Anillo Corazón Plata 925 con Nácar", precio: 24500, descripcion: "Anillo de plata 925 maciza con dije de corazón e incrustación de nácar natural.", stock: 6, imagen: "img/prod (1).png" },
  { id: 3, categoria: "Joyas", nombre: "Anillo Plata 925 Corazón Clásico", precio: 21000, descripcion: "Diseño delicado en plata 925 con detalle de corazón calado.", stock: 8, imagen: "img/prod (2).jpg" },
  { id: 4, categoria: "Joyas", nombre: "Anillo Plata 925 Forma Lágrima", precio: 23000, descripcion: "Anillo elegante en plata 925 con piedra central en corte lágrima.", stock: 4, imagen: "img/prod (2).png" },
  { id: 5, categoria: "Joyas", nombre: "Anillo Plata 925 Cruz y Corazón", precio: 22500, descripcion: "Anillo combinado de plata 925 con detalles de cruz y corazón.", stock: 7, imagen: "img/prod (3).jpg" },
  { id: 6, categoria: "Joyas", nombre: "Anillo Plata 925 Lágrima Turquesa", precio: 26000, descripcion: "Anillo artesanal de plata 925 con piedra turquesa en forma de lágrima.", stock: 3, imagen: "img/prod (3).png" },
  { id: 7, categoria: "Joyas", nombre: "Abridores de Acero Dorado", precio: 9200, descripcion: "Par de aros abridores dorados resistentes al agua y de uso diario.", stock: 12, imagen: "img/prod (3).webp" },
  { id: 8, categoria: "Joyas", nombre: "Anillo Plata 925 Piedra Rosa", precio: 25000, descripcion: "Anillo en plata 925 con cristal facetado en tono rosa pastel.", stock: 5, imagen: "img/prod (4).png" },
  { id: 9, categoria: "Joyas", nombre: "Anillo Plata 925 Mariposa y Flor", precio: 27500, descripcion: "Diseño exclusivo en plata 925 con motivos naturales de mariposa y flor.", stock: 2, imagen: "img/prod (5).png" },
  { id: 10, categoria: "Tecnología", nombre: "Auricular Gamer con Micrófono", precio: 42000, descripcion: "Sonido envolvente, almohadillas acolchadas y micrófono flexible para gaming.", stock: 6, imagen: "img/prod (10).webp" },
  { id: 11, categoria: "Tecnología", nombre: "Auricular Bluetooth Sony Inalámbrico", precio: 68000, descripcion: "Batería de larga duración, graves profundos y conexión Bluetooth estable.", stock: 5, imagen: "img/prod (15).webp" },
  { id: 12, categoria: "Tecnología", nombre: "Auricular Sony Negro", precio: 59000, descripcion: "Diseño plegable liviano en color negro mate con sonido nítido.", stock: 9, imagen: "img/prod (16).webp" },
  { id: 13, categoria: "Tecnología", nombre: "Auricular Bluetooth Sony Rosa", precio: 69500, descripcion: "Edición en color rosa con micrófono integrado para llamadas y música.", stock: 4, imagen: "img/prod (17).webp" },
  { id: 14, categoria: "Tecnología", nombre: "Auricular Blanco Sony", precio: 61000, descripcion: "Acabado blanco moderno con vincha ajustable y gran aislamiento.", stock: 0, imagen: "img/prod (18).webp" },
  { id: 15, categoria: "Tecnología", nombre: "Drone con Cámara HD", precio: 145000, descripcion: "Control de estabilidad, retorno automático y cámara integrada para video aéreo.", stock: 3, imagen: "img/prod (25).webp" },
  { id: 16, categoria: "Juguetes", nombre: "Camión de Bomberos Didáctico", precio: 19500, descripcion: "Camión de bomberos resistente con escalera móvil para estimular el juego creativo.", stock: 8, imagen: "img/prod (1).avif" },
  { id: 17, categoria: "Juguetes", nombre: "Autito de Carreras", precio: 11000, descripcion: "Auto deportivo de colección con ruedas libres y carrocería detallada.", stock: 15, imagen: "img/prod (10).jpg" },
  { id: 18, categoria: "Juguetes", nombre: "Set Bloques Tipo Lego", precio: 28000, descripcion: "Caja de bloques encastrables multicolores para armar múltiples figuras.", stock: 7, imagen: "img/prod (11).jpg" },
  { id: 19, categoria: "Juguetes", nombre: "Avión de Madera Artesanal", precio: 16500, descripcion: "Juguete clásico de madera lustrada con hélice giratoria.", stock: 5, imagen: "img/prod (20).webp" },
  { id: 20, categoria: "Juguetes", nombre: "Auto Car de Bombero", precio: 22000, descripcion: "Vehículo de rescate de bomberos ideal para niños y niñas.", stock: 6, imagen: "img/prod (26).webp" },
  { id: 21, categoria: "Moda y accesorios", nombre: "Gorra Urbana Ajustable", precio: 14500, descripcion: "Gorra de gabardina liviana con visera curva y ajuste trasero.", stock: 11, imagen: "img/prod (20).jpg" },
  { id: 22, categoria: "Moda y accesorios", nombre: "Reloj de Hombre Clásico", precio: 48000, descripcion: "Reloj analógico masculino con malla resistente y diseño elegante.", stock: 4, imagen: "img/prod (27).jpg" },
  { id: 23, categoria: "Moda y accesorios", nombre: "Cinto de Dama", precio: 17000, descripcion: "Cinturón femenino versátil con hebilla metálica de terminación fina.", stock: 9, imagen: "img/prod (46).webp" },
  { id: 24, categoria: "Indumentaria", nombre: "Remera de Dama Blanca", precio: 16000, descripcion: "Remera básica de algodón peinado suave, corte cómodo y fresco.", stock: 14, imagen: "img/prod (85).webp" },
  { id: 25, categoria: "Indumentaria", nombre: "Pantalón de Hombre de Gabardina", precio: 39000, descripcion: "Pantalón corte chino en gabardina elastizada de excelente calce.", stock: 7, imagen: "img/prod (88).webp" },
  { id: 26, categoria: "Indumentaria", nombre: "Pantalón de Hombre de Vestir", precio: 44000, descripcion: "Pantalón formal de vestir ideal para oficina o eventos.", stock: 5, imagen: "img/prod (89).webp" },
  { id: 27, categoria: "Indumentaria", nombre: "Pantalón de Gabardina Clásico", precio: 38500, descripcion: "Pantalón versátil de gabardina reforzada para uso cotidiano.", stock: 8, imagen: "img/prod (90).webp" },
  { id: 28, categoria: "Indumentaria", nombre: "Pantalón de Gabardina Militar", precio: 41000, descripcion: "Pantalón de gabardina tono verde militar con costuras reforzadas.", stock: 6, imagen: "img/prod (92).webp" },
  { id: 29, categoria: "Indumentaria", nombre: "Remera Negra de Hombre", precio: 16500, descripcion: "Remera lisa color negro 100% algodón, cuello redondo.", stock: 12, imagen: "img/prod (116).webp" },
  { id: 30, categoria: "Indumentaria", nombre: "Remera Azul Francia de Hombre", precio: 16500, descripcion: "Remera de algodón color azul Francia de calce regular.", stock: 10, imagen: "img/prod (117).webp" },
  { id: 31, categoria: "Indumentaria", nombre: "Piloto Beige de Dama", precio: 64000, descripcion: "Piloto impermeable beige con lazo ajustable y corte clásico.", stock: 3, imagen: "img/prod (133).webp" },
  { id: 32, categoria: "Indumentaria", nombre: "Vestido Negro Elegante", precio: 52000, descripcion: "Vestido negro de caída fluida, ideal para salidas y eventos.", stock: 5, imagen: "img/prod (139).webp" },
  { id: 33, categoria: "Indumentaria", nombre: "Campera de Cuero", precio: 89000, descripcion: "Campera estilo biker confeccionada en cuero ecológico premium.", stock: 4, imagen: "img/prod (39).webp" },
  { id: 34, categoria: "Indumentaria", nombre: "Campera de Cuero Negra", precio: 92000, descripcion: "Campera negra con cierres metálicos y forro interior suave.", stock: 2, imagen: "img/prod (36).webp" },
  { id: 35, categoria: "Indumentaria", nombre: "Camisa de Hombre", precio: 34000, descripcion: "Camisa masculina manga larga de corte moderno y tela respirable.", stock: 9, imagen: "img/prod (33).webp" }
];
let carrito = JSON.parse(localStorage.getItem("marketonline_carrito")) || [];

function guardarCarrito() {
  localStorage.setItem("marketonline_carrito", JSON.stringify(carrito));
}

function formatearPrecio(valor) {
  return "$" + Number(valor).toLocaleString("es-AR");
}

async function sincronizarConBackend() {
  try {
    const resp = await fetch("/api/productos");
    if (resp.ok) {
      const datos = await resp.json();
      if (Array.isArray(datos) && datos.length > 0) productos = datos;
    }
  } catch (e) {}
}

function inyectarModalesGlobales() {
  if (document.getElementById("panelCarrito")) return;
  const htmlModales = `
    <div class="offcanvas offcanvas-end" tabindex="-1" id="panelCarrito">
      <div class="offcanvas-header bg-dark text-white">
        <h5 class="offcanvas-title fw-bold">🛒 Mi Carrito de Compras</h5>
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas"></button>
      </div>
      <div class="offcanvas-body d-flex flex-column">
        <div id="lista-carrito" class="flex-grow-1 overflow-auto pe-1"></div>
        <div class="border-top pt-3 mt-3">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="fs-5 fw-semibold">Total de la compra:</span>
            <span id="total-carrito" class="fs-4 fw-bold text-primary">$0</span>
          </div>
          <button id="btn-finalizar" class="btn btn-success w-100 py-2 fw-bold" disabled>Confirmar compra ficticia</button>
        </div>
      </div>
    </div>
    <div class="modal fade" id="modalDetalleProducto" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title fw-bold" id="modal-prod-nombre"></h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body text-center">
            <img id="modal-prod-img" src="" alt="" class="img-fluid rounded mb-3" style="max-height: 240px; object-fit: contain;">
            <p class="badge bg-secondary mb-2" id="modal-prod-categoria"></p>
            <p id="modal-prod-desc" class="text-secondary"></p>
            <div class="d-flex justify-content-around align-items-center mt-3 p-2 bg-light rounded">
              <span id="modal-prod-precio" class="fs-3 fw-bold text-primary"></span>
              <span id="modal-prod-stock" class="fw-semibold"></span>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Cerrar</button>
            <button type="button" id="modal-prod-btn-agregar" class="btn btn-primary">Agregar al carrito</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", htmlModales);
  document.getElementById("btn-finalizar").addEventListener("click", confirmarCompra);
}

function agregarAlCarrito(id) {
  const prod = productos.find((p) => p.id === id);
  if (!prod || prod.stock <= 0) return alert("Sin stock disponible.");
  const enCarrito = carrito.find((item) => item.id === id);
  if (enCarrito) {
    if (enCarrito.cantidad >= prod.stock) return alert("Stock máximo disponible: " + prod.stock);
    enCarrito.cantidad++;
  } else {
    carrito.push({ id: prod.id, nombre: prod.nombre, precio: prod.precio, imagen: prod.imagen, stock: prod.stock, cantidad: 1 });
  }
  guardarCarrito();
  actualizarUI_Carrito();
}

function cambiarCantidad(id, cambio) {
  const item = carrito.find((i) => i.id === id);
  if (!item) return;
  const prodActual = productos.find((p) => p.id === id);
  const stockMax = prodActual ? prodActual.stock : item.stock;
  const nuevaCant = item.cantidad + cambio;
  if (nuevaCant <= 0) return eliminarDelCarrito(id);
  if (nuevaCant > stockMax) return alert("Stock máximo disponible: " + stockMax);
  item.cantidad = nuevaCant;
  guardarCarrito();
  actualizarUI_Carrito();
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter((i) => i.id !== id);
  guardarCarrito();
  actualizarUI_Carrito();
}

function actualizarUI_Carrito() {
  const badges = document.querySelectorAll(".contador-carrito-badge");
  const totalUnidades = carrito.reduce((sum, i) => sum + i.cantidad, 0);
  badges.forEach((b) => (b.textContent = totalUnidades));
  const lista = document.getElementById("lista-carrito");
  const totalTxt = document.getElementById("total-carrito");
  const btnFinalizar = document.getElementById("btn-finalizar");
  if (!lista) return;
  if (carrito.length === 0) {
    lista.innerHTML = '<p class="text-muted text-center my-5">Tu carrito está vacío.</p>';
    totalTxt.textContent = "$0";
    btnFinalizar.disabled = true;
    return;
  }
  let total = 0;
  lista.innerHTML = "";
  carrito.forEach((item) => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;
    lista.innerHTML += `
      <div class="card mb-3 border shadow-sm">
        <div class="card-body p-2">
          <div class="d-flex justify-content-between align-items-start gap-2">
            <div class="d-flex align-items-center gap-2">
              <img src="${item.imagen}" alt="${item.nombre}" style="width:48px; height:48px; object-fit:contain;">
              <div>
                <h6 class="mb-0 fw-bold small">${item.nombre}</h6>
                <small class="text-muted">Unitario: ${formatearPrecio(item.precio)}</small>
              </div>
            </div>
            <button class="btn btn-sm btn-outline-danger" onclick="eliminarDelCarrito(${item.id})">✕</button>
          </div>
          <div class="d-flex justify-content-between align-items-center mt-2 pt-2 border-top">
            <div class="btn-group btn-group-sm">
              <button class="btn btn-outline-secondary" onclick="cambiarCantidad(${item.id}, -1)">-</button>
              <span class="btn btn-light disabled text-dark fw-bold">${item.cantidad}</span>
              <button class="btn btn-outline-secondary" onclick="cambiarCantidad(${item.id}, 1)" ${item.cantidad >= item.stock ? "disabled" : ""}>+</button>
            </div>
            <span class="fw-bold text-primary">Subtotal: ${formatearPrecio(subtotal)}</span>
          </div>
        </div>
      </div>`;
  });
  totalTxt.textContent = formatearPrecio(total);
  btnFinalizar.disabled = false;
}

async function confirmarCompra() {
  if (carrito.length === 0) return;
  const totalCompra = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const payload = {
    productos: carrito.map((i) => ({ producto_id: i.id, cantidad: i.cantidad, precio_unitario: i.precio })),
    total: totalCompra
  };
  try {
    const resp = await fetch("/api/compras", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (resp.ok) {
      alert("¡Compra registrada con éxito en la base de datos!");
      carrito = [];
      guardarCarrito();
      await sincronizarConBackend();
      actualizarUI_Carrito();
      renderizarPaginaActual();
      bootstrap.Offcanvas.getInstance(document.getElementById("panelCarrito")).hide();
      return;
    }
  } catch (e) {}
  carrito.forEach((item) => {
    const prod = productos.find((p) => p.id === item.id);
    if (prod) prod.stock = Math.max(0, prod.stock - item.cantidad);
  });
  alert("¡Compra ficticia confirmada con éxito! Gracias por tu compra.");
  carrito = [];
  guardarCarrito();
  actualizarUI_Carrito();
  renderizarPaginaActual();
  bootstrap.Offcanvas.getInstance(document.getElementById("panelCarrito")).hide();
}

function verDetalleProducto(id) {
  const prod = productos.find((p) => p.id === id);
  if (!prod) return;
  document.getElementById("modal-prod-nombre").textContent = prod.nombre;
  document.getElementById("modal-prod-img").src = prod.imagen;
  document.getElementById("modal-prod-categoria").textContent = prod.categoria;
  document.getElementById("modal-prod-desc").textContent = prod.descripcion;
  document.getElementById("modal-prod-precio").textContent = formatearPrecio(prod.precio);
  const stockEl = document.getElementById("modal-prod-stock");
  stockEl.textContent = prod.stock > 0 ? "Stock disponible: " + prod.stock : "Sin stock";
  stockEl.className = prod.stock > 0 ? "fw-semibold text-success" : "fw-bold text-danger";
  const btnAgregar = document.getElementById("modal-prod-btn-agregar");
  btnAgregar.disabled = prod.stock <= 0;
  btnAgregar.onclick = () => {
    agregarAlCarrito(prod.id);
    bootstrap.Modal.getInstance(document.getElementById("modalDetalleProducto")).hide();
  };
  new bootstrap.Modal(document.getElementById("modalDetalleProducto")).show();
}

  const contenedorCats = document.getElementById("lista-categorias");
  if (contenedorCats) {
    contenedorCats.innerHTML = CATEGORIAS.map((cat) => `
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card h-100 shadow-sm border-0 text-center">
          <img src="${cat.imagen}" class="card-img-top p-3" alt="${cat.nombre}" style="height: 220px; object-fit: contain;">
          <div class="card-body d-flex flex-column">
            <h3 class="h4 fw-bold">${cat.nombre}</h3>
            <p class="text-secondary flex-grow-1">${cat.descripcion}</p>
            <a href="productos.html?categoria=${encodeURIComponent(cat.id)}" class="btn btn-primary mt-auto">Ver productos de ${cat.nombre}</a>
          </div>
        </div>
      </div>`).join("");
  }

function crearTarjetaProducto(prod) {
  const sinStock = prod.stock <= 0;
  return `
    <div class="col-12 col-sm-6 col-md-4 col-lg-3">
      <div class="card h-100 shadow-sm border-0">
        <img src="${prod.imagen}" class="card-img-top p-3" alt="${prod.nombre}" style="height: 210px; object-fit: contain;">
        <div class="card-body d-flex flex-column">
          <span class="badge bg-light text-dark border align-self-start mb-2">${prod.categoria}</span>
          <h3 class="h6 fw-bold">${prod.nombre}</h3>
          <p class="text-secondary small flex-grow-1">${prod.descripcion}</p>
          <p class="fs-4 fw-bold text-primary mb-1">${formatearPrecio(prod.precio)}</p>
          <p class="small mb-3 ${sinStock ? "text-danger fw-bold" : "text-success"}">
            ${sinStock ? "Sin stock disponible" : `Stock disponible: ${prod.stock} unid.`}
          </p>
          <div class="d-grid gap-2 mt-auto">
            <button type="button" class="btn btn-outline-secondary btn-sm" onclick="verDetalleProducto(${prod.id})">
              Ver detalle
            </button>
            <button type="button" class="btn btn-primary btn-sm" onclick="agregarAlCarrito(${prod.id})" ${sinStock ? "disabled" : ""}>
              ${sinStock ? "Agotado" : "Agregar al carrito"}
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderizarPaginaActual() {
  const contenedorCatalogo = document.getElementById("catalogo-dinamico");
  if (contenedorCatalogo) {
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get("categoria") || "Todas";
    const selectCat = document.getElementById("filtro-categoria");
    const inputBusq = document.getElementById("buscador-productos");

    if (selectCat && selectCat.options.length <= 1) {
      CATEGORIAS.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c.id;
        opt.textContent = c.nombre;
        if (c.id === catParam) opt.selected = true;
        selectCat.appendChild(opt);
      });
    }

    const catElegida = selectCat ? selectCat.value : catParam;
    const textoBusq = inputBusq ? inputBusq.value.toLowerCase().trim() : "";

    const filtrados = productos.filter((p) => {
      const coincideCat = catElegida === "Todas" || p.categoria === catElegida;
      const coincideTexto =
        p.nombre.toLowerCase().includes(textoBusq) ||
        p.descripcion.toLowerCase().includes(textoBusq);
      return coincideCat && coincideTexto;
    });

    if (filtrados.length === 0) {
      contenedorCatalogo.innerHTML = `<div class="col-12 text-center py-5"><p class="text-muted fs-5">No se encontraron productos con ese filtro.</p></div>`;
      return;
    }

    if (catElegida === "Todas" && textoBusq === "") {
      contenedorCatalogo.innerHTML = CATEGORIAS.map((cat) => {
        const itemsCat = filtrados.filter((p) => p.categoria === cat.id);
        if (itemsCat.length === 0) return "";
        return `
          <section class="mb-5">
            <h2 class="fw-bold border-bottom pb-2 mb-4">${cat.nombre}</h2>
            <div class="row g-4">
              ${itemsCat.map(crearTarjetaProducto).join("")}
            </div>
          </section>
        `;
      }).join("");
    } else {
      contenedorCatalogo.innerHTML = `
        <div class="row g-4">
          ${filtrados.map(crearTarjetaProducto).join("")}
        </div>
      `;
    }
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  inyectarModalesGlobales();
  await sincronizarConBackend();
  actualizarUI_Carrito();
  renderizarPaginaActual();
  const selectCat = document.getElementById("filtro-categoria");
  const inputBusq = document.getElementById("buscador-productos");
  if (selectCat) selectCat.addEventListener("change", renderizarPaginaActual);
  if (inputBusq) inputBusq.addEventListener("input", renderizarPaginaActual);
});
