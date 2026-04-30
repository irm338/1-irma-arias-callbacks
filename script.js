
let habitaciones = [];

function mostrarMenu() {
    let opc = prompt(
        "======== HOTEL ========\n" +
        "1. Registrar nueva habitación\n" +
        "2. Listar habitaciones\n" +
        "3. Buscar habitación por número\n" +
        "4. Cambiar estado de una habitación\n" +
        "5. Eliminar Habitación\n" +
        "6. Salir"
    );

    switch (opc) {
        case "1":
            registrarHabitacion(mostrarMenu);
            break;
        case "2":
            listarHabitaciones();
            mostrarMenu();
            break;
        case "3":
            buscarHabitacion(mostrarMenu);
            break;
        case "4":
            cambiarEstado(mostrarMenu);
            break;
        case "5":
            eliminarHabitacion();
            mostrarMenu();
            break;
        case "6":
            console.log("Saliendo del sistema...");
            break;
        default:
            console.log("Opción no válida, intenta de nuevo.");
            mostrarMenu();
    }
}


function registrarHabitacion(callback) {
    let numero = prompt("Ingrese el número de habitación:");
    let tipo = prompt("Tipo (Sencilla, Doble o Suite):");
    let precioNoche = prompt("Precio por noche:");
    let estado = prompt("Estado (Libre, Ocupada o Limpieza):");
    let huesped = (estado.toLowerCase() === "ocupada") ? prompt("Nombre del huésped:") : "";

    let nuevaHab = { numero, tipo, precioNoche, estado, huesped };

    console.log("Validando información de la habitación...");

    setTimeout(function () {
        habitaciones.push(nuevaHab);
        console.log("Habitación " + numero + " registrada correctamente.");
        callback();
    }, 2000);
}

function listarHabitaciones() {
    if (habitaciones.length === 0) {
        console.log("No existen registros de habitaciones.");
    } else {
        console.log("--- Lista de Habitaciones ---");
        habitaciones.forEach(h => {
            console.log(`Num: {h.numero} - Tipo: {h.tipo} - Estado: {h.estado} - Huésped: {h.huesped || "N/A"}`);
        });
    }
}

function buscarHabitacion(callback) {
    let numBusqueda = prompt("Ingrese el número de habitación a buscar:");
    console.log("Consultando base de datos del hotel...");

    setTimeout(() => {
        let habEncontrada = habitaciones.find(h => h.numero === numBusqueda);
        if (habEncontrada) {
            console.log("Información encontrada:", habEncontrada);
        } else {
            console.log("La habitación no existe.");
        }
        callback();
    }, 2000);
}

function cambiarEstado(callback) {
    let numHab = prompt("Ingrese el número de habitación para cambiar estado:");
    console.log("Esperando al personal del hotel...");

    setTimeout(() => {
        let hab = habitaciones.find(h => h.numero === numHab);
        if (hab) {
            let nuevoEstado = prompt("Nuevo estado (Libre, Ocupada, Limpieza):");
            hab.estado = nuevoEstado;

            if (nuevoEstado.toLowerCase() === "ocupada") {
                hab.huesped = prompt("Nombre del nuevo huésped:");
            } else if (nuevoEstado.toLowerCase() === "libre") {
                hab.huesped = "";
            }
            console.log("Estado actualizado con éxito.");
        } else {
            console.log("Habitación no encontrada.");
        }
        callback();
    }, 3000);
}

function eliminarHabitacion() {
    let numEliminar = prompt("Ingrese el número de habitación a eliminar:");
    let index = habitaciones.findIndex(h => h.numero === numEliminar);

    if (index !== -1) {
        habitaciones.splice(index, 1);
        console.log("Habitación eliminada .");
    } else {
        console.log("No se localizó la habitación.");
    }
}


mostrarMenu();