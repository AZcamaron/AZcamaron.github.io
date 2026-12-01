const STORAGE_KEY = "ULIPAC_ESTATICO_DB_V1";

const DATOS_INICIALES = {
    clientes: [
        { id: 1, nombre: "Constructora Bajío S.A.", telefono: "477-210-4589", correo: "compras@constructorbajio.mx" },
        { id: 2, nombre: "Mueblería San Miguel", telefono: "415-102-8831", correo: "logistica@muebleriasm.com" },
        { id: 3, nombre: "Karla Domínguez", telefono: "477-554-1920", correo: "karla.dominguez@correo.com" }
    ],
    servicios: [
        { id: 1, nombre: "Mudanza Residencial", descripcion: "Traslado de muebles y enseres domésticos", precio_base: 4200, estado: "Activo", carga_maxima: 3500, carga_minima: 200 },
        { id: 2, nombre: "Flete Local de Carga", descripcion: "Transporte urbano de mercancía paletizada", precio_base: 2600, estado: "Activo", carga_maxima: 5000, carga_minima: 500 },
        { id: 3, nombre: "Traslado Foráneo", descripcion: "Envío de carga entre ciudades del Bajío y centro", precio_base: 8500, estado: "Activo", carga_maxima: 8000, carga_minima: 1000 }
    ],
    vehiculos: [
        { Id_Vehiculo: 1, Marca: "Kenworth", Modelo: "T270", Ano: 2023, Num_Serie: "3WKDD40X8PF102938", Placas: "GT-4821-A", Color: "Blanco", Funcion: "Transporte cargas" },
        { Id_Vehiculo: 2, Marca: "Nissan", Modelo: "NP300 Estacas", Ano: 2022, Num_Serie: "3N6AD33A9NK884120", Placas: "GJ-9104-B", Color: "Blanco", Funcion: "Transporte cargas" },
        { Id_Vehiculo: 3, Marca: "Mercedes-Benz", Modelo: "Sprinter", Ano: 2024, Num_Serie: "WD3PE8CC5R5201944", Placas: "GT-7730-C", Color: "Negro", Funcion: "Ejecutivo" }
    ],
    choferes: [
        { Id_Chofer: 1, Nombre: "Roberto Ramírez López", Telefono: "477-389-1204", Licencia: "GTO-LC-88412", Estado: "Disponible", Curp: "RALR890412HGTNN01" },
        { Id_Chofer: 2, Nombre: "Miguel Ángel Torres", Telefono: "477-612-9045", Licencia: "GTO-LC-55309", Estado: "Disponible", Curp: "TAMM910823HGTNR04" },
        { Id_Chofer: 3, Nombre: "Sofía Hernández Cruz", Telefono: "462-145-7721", Licencia: "GTO-LC-90124", Estado: "Ocupado", Curp: "HECS950217MGTNL08" }
    ],
    cotizaciones: [
        { Id_Cotizacion: 1, Id_Cliente: 1, NOMBRE_CLIENTE: "Constructora Bajío S.A.", Id_Servicio: 2, NOMBRE_SERVICIO: "Flete Local de Carga", Costo: 2850, Estado: "Aprobada", Direccion_origen: "Blvd. Adolfo López Mateos 1402, León", Direccion_destino: "Parque Industrial Colinas, León", Fecha_Cotizacion: "2026-11-05" },
        { Id_Cotizacion: 2, Id_Cliente: 3, NOMBRE_CLIENTE: "Karla Domínguez", Id_Servicio: 1, NOMBRE_SERVICIO: "Mudanza Residencial", Costo: 4600, Estado: "Pendiente", Direccion_origen: "Col. Jardines del Moral, León", Direccion_destino: "Fracc. Cañada del Refugio, León", Fecha_Cotizacion: "2026-11-18" },
        { Id_Cotizacion: 3, Id_Cliente: 2, NOMBRE_SERVICIO: "Mueblería San Miguel", Id_Servicio: 3, NOMBRE_SERVICIO: "Traslado Foráneo", Costo: 9200, Estado: "Aprobada", Direccion_origen: "Salidad a Celaya Km 4, San Miguel de Allende", Direccion_destino: "Zona Centro, Querétaro", Fecha_Cotizacion: "2026-11-25" }
    ],
    reservas: [
        { Id_Reserva: 1, Id_Cotizacion: 1, Id_Vehiculo: 2, Id_Chofer: 1, Cliente: "Constructora Bajío S.A.", Servicio: "Flete Local de Carga", Vehiculo: "Nissan NP300 Estacas (GJ-9104-B)", Chofer: "Roberto Ramírez López", Fecha_Servicio: "2026-11-10", Estado: "Confirmada" },
        { Id_Reserva: 2, Id_Cotizacion: 3, Id_Vehiculo: 1, Id_Chofer: 3, Cliente: "Mueblería San Miguel", Servicio: "Traslado Foráneo", Vehiculo: "Kenworth T270 (GT-4821-A)", Chofer: "Sofía Hernández Cruz", Fecha_Servicio: "2026-11-28", Estado: "En proceso" }
    ]
};

function clonarDatosIniciales() {
    return JSON.parse(JSON.stringify(DATOS_INICIALES));
}

function cargarEstadoLocal() {
    try {
        const guardado = localStorage.getItem(STORAGE_KEY);
        if (!guardado) {
            const inicial = clonarDatosIniciales();
            guardarEstadoLocal(inicial);
            return inicial;
        }
        return JSON.parse(guardado);
    } catch (error) {
        console.warn("No se pudo leer localStorage, usando datos en memoria:", error);
        return clonarDatosIniciales();
    }
}

function guardarEstadoLocal(estado) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
    } catch (error) {
        console.warn("No se pudo guardar en localStorage:", error);
    }
}

let dbEstatica = cargarEstadoLocal();

function siguienteId(lista, campoId) {
    if (!Array.isArray(lista) || lista.length === 0) return 1;
    const maxId = lista.reduce((max, item) => {
        const val = Number(item[campoId] ?? item.id ?? 0);
        return !isNaN(val) && val > max ? val : max;
    }, 0);
    return maxId + 1;
}

function refrescarVistaSiAplica(nombreTabla) {
    if (tablaSeleccionada === nombreTabla) {
        const btn = document.querySelector(`.btn-registro[data-tabla="${nombreTabla}"]`);
        cargarTablaRegistros(nombreTabla, btn);
    }
}

function cerrarAcordeonDeFormulario(formElement) {
    const details = formElement?.closest("details");
    if (details) details.open = false;
}

/* ==========================================================================
   POBLADO DE SELECTS DESDE DATOS ESTÁTICOS
   ========================================================================== */
function cargarClientesSelect() {
    const selectCliente = document.getElementById("id_cliente");
    if (!selectCliente) return;

    selectCliente.innerHTML = '<option value="">-- Selecciona un cliente --</option>';
    dbEstatica.clientes.forEach((cli) => {
        const opt = document.createElement("option");
        opt.value = cli.id;
        opt.textContent = cli.nombre;
        selectCliente.appendChild(opt);
    });
}

function cargarServiciosSelect() {
    const selectServicio = document.getElementById("Tservicio");
    if (!selectServicio) return;

    selectServicio.innerHTML = '<option value="">-- Selecciona un servicio --</option>';
    dbEstatica.servicios.forEach((srv) => {
        const opt = document.createElement("option");
        opt.value = srv.id;
        opt.textContent = srv.nombre;
        selectServicio.appendChild(opt);
    });
}

function cargarListaCotizaciones() {
    const selectCotizacion = document.getElementById("L_cotizaciones");
    if (!selectCotizacion) return;

    selectCotizacion.innerHTML = '<option value="">-- Selecciona una cotización --</option>';
    dbEstatica.cotizaciones.forEach((cot) => {
        const opt = document.createElement("option");
        const idCot = cot.Id_Cotizacion ?? "";
        const cliente = cot.NOMBRE_CLIENTE ?? "Sin cliente";
        const servicio = cot.NOMBRE_SERVICIO ?? "Sin servicio";
        const costo = cot.Costo != null ? ` | $${cot.Costo}` : "";
        const fecha = cot.Fecha_Cotizacion ? ` (${String(cot.Fecha_Cotizacion).slice(0, 10)})` : "";

        opt.value = idCot;
        opt.textContent = `${cliente} - ${servicio}${costo}${fecha}`;
        selectCotizacion.appendChild(opt);
    });
}

function cargarVehiculosSelect() {
    const selectVehiculo = document.getElementById("L_vehiculos");
    if (!selectVehiculo) return;

    selectVehiculo.innerHTML = '<option value="">-- Selecciona un vehículo --</option>';
    if (dbEstatica.vehiculos.length === 0) {
        selectVehiculo.innerHTML = '<option value="">No hay vehículos disponibles</option>';
        return;
    }

    dbEstatica.vehiculos.forEach((veh) => {
        const opt = document.createElement("option");
        const idVeh = veh.Id_Vehiculo ?? "";
        const marca = veh.Marca ?? "";
        const modelo = veh.Modelo ?? "";
        const placas = veh.Placas ?? "";

        opt.value = idVeh;
        opt.textContent = `${marca} ${modelo}${placas ? ` (${placas})` : ""}`.trim();
        selectVehiculo.appendChild(opt);
    });
}

function cargarChoferesSelect() {
    const selectChofer = document.getElementById("L_choferes");
    if (!selectChofer) return;

    selectChofer.innerHTML = '<option value="">-- Selecciona un chofer --</option>';
    if (dbEstatica.choferes.length === 0) {
        selectChofer.innerHTML = '<option value="">No hay choferes disponibles</option>';
        return;
    }

    dbEstatica.choferes.forEach((cho) => {
        const opt = document.createElement("option");
        const idCho = cho.Id_Chofer ?? "";
        const nombre = cho.Nombre ?? "Sin nombre";
        const estado = cho.Estado ? ` [${cho.Estado}]` : "";
        const telefono = cho.Telefono ? ` | Tel: ${cho.Telefono}` : "";

        opt.value = idCho;
        opt.textContent = `${nombre}${estado}${telefono}`;
        selectChofer.appendChild(opt);
    });
}

function actualizarTodosLosSelects() {
    cargarClientesSelect();
    cargarServiciosSelect();
    cargarListaCotizaciones();
    cargarVehiculosSelect();
    cargarChoferesSelect();
}

/* ==========================================================================
   ALTAS DE FORMULARIOS EN MODO ESTÁTICO
   ========================================================================== */
document.getElementById("clientes")?.addEventListener("submit", function (event) {
    event.preventDefault();

    const nuevoCliente = {
        id: siguienteId(dbEstatica.clientes, "id"),
        nombre: document.getElementById("Ncliente").value.trim(),
        telefono: document.getElementById("Tcliente").value.trim(),
        correo: document.getElementById("EMcliente").value.trim()
    };

    dbEstatica.clientes.push(nuevoCliente);
    guardarEstadoLocal(dbEstatica);
    cargarClientesSelect();
    refrescarVistaSiAplica("clientes");

    alert("Cliente guardado en la sesión estática.");
    this.reset();
    cerrarAcordeonDeFormulario(this);
});

document.getElementById("servicios")?.addEventListener("submit", function (event) {
    event.preventDefault();

    const estadoRadio = this.querySelector('input[name="estado_servicio"]:checked')?.value || "Activo";
    const nuevoServicio = {
        id: siguienteId(dbEstatica.servicios, "id"),
        nombre: document.getElementById("servname").value.trim(),
        descripcion: document.getElementById("desserv").value.trim(),
        precio_base: Number(document.getElementById("Pbase").value),
        estado: estadoRadio,
        carga_maxima: Number(document.getElementById("cargmax").value),
        carga_minima: Number(document.getElementById("cargmin").value)
    };

    dbEstatica.servicios.push(nuevoServicio);
    guardarEstadoLocal(dbEstatica);
    cargarServiciosSelect();
    refrescarVistaSiAplica("servicios");

    alert("Servicio agregado en la sesión estática.");
    this.reset();
    cerrarAcordeonDeFormulario(this);
});

document.getElementById("choferes")?.addEventListener("submit", function (event) {
    event.preventDefault();

    const estadoRadio = this.querySelector('input[name="estado_chofer"]:checked')?.value || "Disponible";
    const nuevoChofer = {
        Id_Chofer: siguienteId(dbEstatica.choferes, "Id_Chofer"),
        Nombre: document.getElementById("N_chofer").value.trim(),
        Telefono: document.getElementById("T_chofer").value.trim(),
        Licencia: document.getElementById("L_chofer").value.trim(),
        Estado: estadoRadio,
        Curp: document.getElementById("curp_chofer").value.trim().toUpperCase()
    };

    dbEstatica.choferes.push(nuevoChofer);
    guardarEstadoLocal(dbEstatica);
    cargarChoferesSelect();
    refrescarVistaSiAplica("choferes");

    alert("Chofer registrado en la sesión estática.");
    this.reset();
    cerrarAcordeonDeFormulario(this);
});

document.getElementById("vehiculos")?.addEventListener("submit", function (event) {
    event.preventDefault();

    const colorRadio = this.querySelector('input[name="color_vehiculo"]:checked')?.value || "Blanco";
    const funcionRadio = this.querySelector('input[name="funcion_vehiculo"]:checked')?.value || "Transporte cargas";

    const nuevoVehiculo = {
        Id_Vehiculo: siguienteId(dbEstatica.vehiculos, "Id_Vehiculo"),
        Marca: document.getElementById("marca").value.trim(),
        Modelo: document.getElementById("modelo").value.trim(),
        Ano: Number(document.getElementById("ano").value),
        Num_Serie: document.getElementById("nserie").value.trim(),
        Placas: document.getElementById("placa").value.trim().toUpperCase(),
        Color: colorRadio,
        Funcion: funcionRadio
    };

    dbEstatica.vehiculos.push(nuevoVehiculo);
    guardarEstadoLocal(dbEstatica);
    cargarVehiculosSelect();
    refrescarVistaSiAplica("vehiculos");

    alert("Vehículo agregado en la sesión estática.");
    this.reset();
    cerrarAcordeonDeFormulario(this);
});

document.getElementById("cotizaciones")?.addEventListener("submit", function (event) {
    event.preventDefault();

    const idCliente = Number(document.getElementById("id_cliente")?.value);
    const idServicio = Number(document.getElementById("Tservicio")?.value);

    const clienteObj = dbEstatica.clientes.find((c) => Number(c.id) === idCliente);
    const servicioObj = dbEstatica.servicios.find((s) => Number(s.id) === idServicio);

    const nuevaCotizacion = {
        Id_Cotizacion: siguienteId(dbEstatica.cotizaciones, "Id_Cotizacion"),
        Id_Cliente: idCliente,
        NOMBRE_CLIENTE: clienteObj ? clienteObj.nombre : "Cliente sin registro",
        Id_Servicio: idServicio,
        NOMBRE_SERVICIO: servicioObj ? servicioObj.nombre : "Servicio general",
        Costo: Number(document.getElementById("costo")?.value || 0),
        Estado: document.getElementById("Ecotizacion")?.value || "Pendiente",
        Direccion_origen: document.getElementById("origen")?.value.trim() || "",
        Direccion_destino: document.getElementById("destino")?.value.trim() || "",
        Fecha_Cotizacion: new Date().toISOString().slice(0, 10)
    };

    dbEstatica.cotizaciones.push(nuevaCotizacion);
    guardarEstadoLocal(dbEstatica);
    cargarListaCotizaciones();
    refrescarVistaSiAplica("cotizaciones");

    alert("Cotización registrada en la sesión estática.");
    this.reset();
    cerrarAcordeonDeFormulario(this);
});

document.getElementById("reservas")?.addEventListener("submit", function (event) {
    event.preventDefault();

    const idCot = Number(document.getElementById("L_cotizaciones")?.value);
    const idVeh = Number(document.getElementById("L_vehiculos")?.value);
    const idCho = Number(document.getElementById("L_choferes")?.value);

    const cotObj = dbEstatica.cotizaciones.find((c) => Number(c.Id_Cotizacion) === idCot);
    const vehObj = dbEstatica.vehiculos.find((v) => Number(v.Id_Vehiculo) === idVeh);
    const choObj = dbEstatica.choferes.find((ch) => Number(ch.Id_Chofer) === idCho);

    const nuevaReserva = {
        Id_Reserva: siguienteId(dbEstatica.reservas, "Id_Reserva"),
        Id_Cotizacion: idCot,
        Id_Vehiculo: idVeh,
        Id_Chofer: idCho,
        Cliente: cotObj ? cotObj.NOMBRE_CLIENTE : "—",
        Servicio: cotObj ? cotObj.NOMBRE_SERVICIO : "—",
        Vehiculo: vehObj ? `${vehObj.Marca} ${vehObj.Modelo} (${vehObj.Placas})` : "—",
        Chofer: choObj ? choObj.Nombre : "—",
        Fecha_Servicio: document.getElementById("F_reserva")?.value || "",
        Estado: document.getElementById("E_reserva")?.value || "Pendiente"
    };

    dbEstatica.reservas.push(nuevaReserva);
    guardarEstadoLocal(dbEstatica);
    refrescarVistaSiAplica("reservas");

    alert("Reserva agendada en la sesión estática.");
    this.reset();
    cerrarAcordeonDeFormulario(this);
});

/* ==========================================================================
   CONSULTA Y FILTRADO DE TABLAS ESTÁTICAS
   ========================================================================== */
const ETIQUETAS_COLUMNAS = {
    id: "ID",
    Id_Cotizacion: "ID Cotización",
    Id_Reserva: "ID Reserva",
    Id_Chofer: "ID Chofer",
    Id_Vehiculo: "ID Vehículo",
    Id_Cliente: "ID Cliente",
    Id_Servicio: "ID Servicio",
    NOMBRE_CLIENTE: "Cliente",
    NOMBRE_SERVICIO: "Servicio",
    nombre: "Nombre",
    Nombre: "Nombre",
    descripcion: "Descripción",
    telefono: "Teléfono",
    Telefono: "Teléfono",
    correo: "Correo",
    Direccion_origen: "Origen",
    Direccion_destino: "Destino",
    Fecha_Cotizacion: "Fecha Cotización",
    Fecha_Servicio: "Fecha Servicio",
    precio_base: "Precio Base",
    carga_maxima: "Carga Máx (kg)",
    carga_minima: "Carga Mín (kg)",
    Ano: "Año",
    Num_Serie: "Num. Serie",
    Funcion: "Función",
    Curp: "CURP"
};

let datosTablaActual = [];
let tablaSeleccionada = "";

function inicializarSelectLetras() {
    const selectLetra = document.getElementById("filtro-letra");
    if (!selectLetra || selectLetra.options.length > 1) return;

    const abecedario = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("");
    abecedario.forEach((letra) => {
        const opt = document.createElement("option");
        opt.value = letra;
        opt.textContent = letra;
        selectLetra.appendChild(opt);
    });
}

function formatearValorCelda(clave, valor) {
    if (valor === null || valor === undefined || valor === "") return "—";

    const claveLower = clave.toLowerCase();
    if (claveLower.includes("costo") || claveLower.includes("precio")) {
        const num = Number(valor);
        return !isNaN(num) ? `$${num.toLocaleString("es-MX", { minimumFractionDigits: 2 })}` : valor;
    }

    if (claveLower.includes("fecha")) {
        const raw = String(valor).trim();
        if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
        const fecha = new Date(raw);
        if (!isNaN(fecha.getTime())) {
            return fecha.toISOString().slice(0, 10);
        }
    }

    return String(valor);
}

function extraerMesRegistro(fila) {
    const claveFecha = Object.keys(fila).find((k) => k.toLowerCase().includes("fecha"));
    if (!claveFecha || !fila[claveFecha]) return "";

    const raw = String(fila[claveFecha]).trim();
    const matchIso = raw.match(/^\d{4}-(\d{2})-\d{2}/);
    if (matchIso) return matchIso[1];

    const fechaObj = new Date(raw);
    if (!isNaN(fechaObj.getTime())) {
        return String(fechaObj.getUTCMonth() + 1).padStart(2, "0");
    }

    return "";
}

function obtenerTextoPrincipal(fila) {
    const prioridades = [
        "NOMBRE_CLIENTE",
        "Cliente",
        "Nombre",
        "nombre",
        "Marca",
        "Servicio",
        "NOMBRE_SERVICIO"
    ];

    for (const campo of prioridades) {
        if (fila[campo] !== undefined && fila[campo] !== null) {
            return String(fila[campo]).trim();
        }
    }

    for (const [clave, valor] of Object.entries(fila)) {
        if (!clave.toLowerCase().includes("id") && typeof valor === "string" && valor.trim() !== "") {
            return valor.trim();
        }
    }
    return "";
}

function obtenerIdRegistro(fila) {
    const claveId = Object.keys(fila).find(
        (k) => k.toLowerCase() === "id" || k.toLowerCase().startsWith("id_")
    );
    return claveId ? String(fila[claveId]) : "";
}

function renderizarTablaRegistros(registros) {
    const contenedor = document.getElementById("resultado-registros");
    const contador = document.getElementById("contador-registros");

    if (!registros || registros.length === 0) {
        contador.textContent = "Mostrando 0 registros.";
        contenedor.innerHTML = `<p class="mensaje-registros">No se encontraron registros que coincidan con los filtros aplicados.</p>`;
        return;
    }

    contador.textContent = `Mostrando ${registros.length} de ${datosTablaActual.length} registro(s).`;

    const columnas = Object.keys(registros[0]);
    let html = `<table class="tabla-registros"><thead><tr>`;

    columnas.forEach((col) => {
        const titulo = ETIQUETAS_COLUMNAS[col] || col.replace(/_/g, " ");
        html += `<th>${titulo}</th>`;
    });

    html += `</tr></thead><tbody>`;

    registros.forEach((fila) => {
        html += `<tr>`;
        columnas.forEach((col) => {
            html += `<td>${formatearValorCelda(col, fila[col])}</td>`;
        });
        html += `</tr>`;
    });

    html += `</tbody></table>`;
    contenedor.innerHTML = html;
}

function aplicarFiltrosTabla() {
    const idBuscado = document.getElementById("filtro-id")?.value.trim() || "";
    const mesBuscado = document.getElementById("filtro-mes")?.value || "";
    const letraBuscada = document.getElementById("filtro-letra")?.value.toUpperCase() || "";
    const textoGeneral = document.getElementById("filtro-general")?.value.trim().toLowerCase() || "";

    const filtrados = datosTablaActual.filter((fila) => {
        if (idBuscado !== "") {
            const idFila = obtenerIdRegistro(fila);
            if (idFila !== idBuscado) return false;
        }

        if (mesBuscado !== "") {
            const mesFila = extraerMesRegistro(fila);
            if (mesFila !== mesBuscado) return false;
        }

        if (letraBuscada !== "") {
            const textoPrincipal = obtenerTextoPrincipal(fila)
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .toUpperCase();
            if (!textoPrincipal.startsWith(letraBuscada)) return false;
        }

        if (textoGeneral !== "") {
            const coincide = Object.values(fila).some((val) =>
                String(val ?? "").toLowerCase().includes(textoGeneral)
            );
            if (!coincide) return false;
        }

        return true;
    });

    renderizarTablaRegistros(filtrados);
}

function limpiarFiltros() {
    document.getElementById("filtro-id").value = "";
    document.getElementById("filtro-mes").value = "";
    document.getElementById("filtro-letra").value = "";
    document.getElementById("filtro-general").value = "";
    renderizarTablaRegistros(datosTablaActual);
}

function cargarTablaRegistros(nombreTabla, botonActivo) {
    if (!Object.prototype.hasOwnProperty.call(dbEstatica, nombreTabla)) return;

    tablaSeleccionada = nombreTabla;

    document.querySelectorAll(".btn-registro").forEach((btn) => btn.classList.remove("activo"));
    if (botonActivo) botonActivo.classList.add("activo");

    const panelFiltros = document.getElementById("filtros-panel");
    const grupoMes = document.getElementById("grupo-filtro-mes");

    datosTablaActual = Array.isArray(dbEstatica[nombreTabla]) ? [...dbEstatica[nombreTabla]] : [];

    panelFiltros.style.display = "grid";
    const tieneFecha =
        datosTablaActual.length > 0 &&
        Object.keys(datosTablaActual[0]).some((k) => k.toLowerCase().includes("fecha"));
    grupoMes.style.display = tieneFecha ? "flex" : "none";

    limpiarFiltros();
}

function restaurarDatosDemo() {
    dbEstatica = clonarDatosIniciales();
    guardarEstadoLocal(dbEstatica);
    actualizarTodosLosSelects();
    if (tablaSeleccionada) {
        const btn = document.querySelector(`.btn-registro[data-tabla="${tablaSeleccionada}"]`);
        cargarTablaRegistros(tablaSeleccionada, btn);
    }
    alert("Se restauraron los datos iniciales de ejemplo.");
}

document.addEventListener("DOMContentLoaded", () => {
    inicializarSelectLetras();
    actualizarTodosLosSelects();

    document.querySelectorAll(".btn-registro").forEach((boton) => {
        boton.addEventListener("click", () => {
            const tabla = boton.dataset.tabla;
            cargarTablaRegistros(tabla, boton);
        });
    });

    document.getElementById("filtro-id")?.addEventListener("input", aplicarFiltrosTabla);
    document.getElementById("filtro-mes")?.addEventListener("change", aplicarFiltrosTabla);
    document.getElementById("filtro-letra")?.addEventListener("change", aplicarFiltrosTabla);
    document.getElementById("filtro-general")?.addEventListener("input", aplicarFiltrosTabla);
    document.getElementById("btn-limpiar-filtros")?.addEventListener("click", limpiarFiltros);
    document.getElementById("btn-reset-demo")?.addEventListener("click", restaurarDatosDemo);
});