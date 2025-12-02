// Este array no se puede modificar,
var posibilidades = ["piedra", "papel", "tijera"];
//    //


// Paso 1: Creo las variables globales 
var aliasUsuario = ""; // Nombre del jugador que se registre.
var turnosTotales = 0; // Número de turnos a jugar que seleccione.
var turnosJugados = 0; // Contador de turnos jugados.
var eleccionUsuario = -1; // Guardará qué eligió el usuario (0, 1 o 2). Asigno valor -1 ya que no ha elegido nada aún.


// Paso 2: Inicio del programa
window.onload = function() {
    // A. Configuro los botones buscando todos los que hay en el documento HTML.
    var listaBotones = document.getElementsByTagName("button");
    
    // Le asigno cada botón qué función ejecutar cuando se le haga click.
    listaBotones[0].onclick = validarDatos; // Botón JUGAR, al hacer click debe validar los datos.
    listaBotones[1].onclick = jugarTurno;   // Botón YA, al hacer click, juega el turno.
    listaBotones[2].onclick = reiniciar;    // Botón RESET, al hacer click, reinicia la partida.

    // B. Configuro las imágenes del jugador.
    var imagenesJugador = document.querySelectorAll("#jugador img");
    
    // C. Creo un bucle for para recorrer las 3 imágenes (piedra, papel, tijera) una por una.
    for (var i = 0; i < posibilidades.length; i++) {
        // Asigno la ruta: img/ + nombre + Jugador.png
        imagenesJugador[i].src = "img/" + posibilidades[i] + "Jugador.png";
        
        // Guardo el valor (0, 1 o 2) en la propia imagen, 
        // A la imágenes le asigno: piedra valor 0, papel valor1 y tijera valor 2.
        imagenesJugador[i].dataset.valor = i;

        // Asigno que pasa al hacer click en cada imagen y llamo a la función marcarSeleccion.
        // Al marcarSelección se recibe como parámetro la propia imagen que se ha clicado (this).
        imagenesJugador[i].onclick = function() {
            marcarSeleccion(this);
        };
    }
};


// Paso 3: Creo las funciones que se van a usar en el programa

// Función para resaltar la imagen que se clica y guardar la elección del usuario.
function marcarSeleccion(img) {
    // Busco el cuadro de texto del nombre del usuario.
    var inputNombre = document.getElementsByName("nombre")[0];
    // Si el nombre no está bloqueado, no se puede seleccionar nada.
    if (!inputNombre.disabled) return; 

    // Busco todas las imágenes del jugador y le quito la selección en el bucle for.
    var todasLasImagenes = document.querySelectorAll("#jugador img");
    for (var k = 0; k < todasLasImagenes.length; k++) {
        todasLasImagenes[k].className = "noSeleccionado"; //Para quitar la selección del CSS y asegurar que solo una imagen está seleccionada.
    }

    // Marco la opción elegida por el usuario y guardamos esa opción.
    img.className = "seleccionado";
    eleccionUsuario = parseInt(img.dataset.valor);
}

// Función del botón "JUGAR" y revisar que los datos sean correctos antes de empezar a jugar.
function validarDatos() {
    // Obtengo los elementos del formulario del HTML para ver que escribe el usuario y crear variable que nos avise si hay algún error.
    var campoNombre = document.getElementsByName("nombre")[0];
    var campoTurnos = document.getElementsByName("partidas")[0];
    var spanTotal = document.getElementById("total"); //Aquí se mostrará el total de turnos.
    var errorDetectado = false;

    // NOMBRE: Valido el nombre el cuál no debe contener menos de 3 letras y no debe empezar por número.
    var textoNombre = campoNombre.value; //Texto que ha escrito el usuario.
    if (textoNombre.length <= 3 || !isNaN(textoNombre.charAt(0))) {
        campoNombre.classList.add("fondoRojo"); //Agrego fondo rojo del CSS para avisar del error.
        errorDetectado = true; //Marco que hay un error.
    } else {
        campoNombre.classList.remove("fondoRojo"); //Quito el fondo rojo si ya esta corregido.
    }

    // TURNOS: Valido que el usuario haya escrito un número válido de turnos (mayor que 0).
    var numeroTurnos = parseInt(campoTurnos.value); //Número de turnos que ha escrito el usuario.
    if (isNaN(numeroTurnos) || numeroTurnos <= 0) {
        campoTurnos.classList.add("fondoRojo"); //Agrego fondo rojo del CSS para avisar del error.
        errorDetectado = true; //Marco que hay un error.
    } else {
        campoTurnos.classList.remove("fondoRojo"); //Quito el fondo rojo si ya esta corregido.
    }

    // VALIDAR: Si no hay errores, guardo los datos y bloqueo los campos para que no se puedan cambiar.
    if (errorDetectado === false) {
        aliasUsuario = textoNombre; //Guardo el nombre del usuario.
        turnosTotales = numeroTurnos; //Guardo el número de turnos a jugar.

        // Bloqueo los campos para que no se puedan cambiar.
        campoNombre.disabled = true;
        campoTurnos.disabled = true;

        // Actualizo el total de turnos en la pantalla.
        spanTotal.innerHTML = turnosTotales;
    }
}

// Función del botón "YA" para jugar un turno contra la máquina.
function jugarTurno() {
    // Busco el campo del nombre para verificar si está bloqueado.
    var campoNombre = document.getElementsByName("nombre")[0];
    
    // Compruebo si el nombre está bloqueado, si ya se han jugado todos los turnos o si el usuario no ha elegido nada.
    if (!campoNombre.disabled || turnosJugados >= turnosTotales || eleccionUsuario === -1) {
        return; 
    }

    // Creo variable para la elección aleatoria de la máquina del array posibilidades.
    var azarMaquina = Math.floor(Math.random() * posibilidades.length);
    
    // Cambio la imagen de la máquina según su elección.
    var imgOrdenador = document.querySelector("#maquina img");
    imgOrdenador.src = "img/" + posibilidades[azarMaquina] + "Ordenador.png";

    // Incremento el contador de turnos jugados y actualizo en pantalla.
    turnosJugados++;
    document.getElementById("actual").innerHTML = turnosJugados;

    // Creo variable para el mensaje del resultado del turno.
    var msj = "";
    
    // Comparo elecciones para decidir el ganador
    if (eleccionUsuario === azarMaquina) {
        msj = "Empate";
    } else {
        //Creo variable para saber si gana el jugador.
        var ganaJugador = false;

        // Comparo las elecciones según las reglas del juego:
        // Piedra(0) gana a Tijera(2) | Papel(1) gana a Piedra(0) | Tijera(2) gana a Papel(1)
        if (eleccionUsuario === 0 && azarMaquina === 2) ganaJugador = true;
        else if (eleccionUsuario === 1 && azarMaquina === 0) ganaJugador = true;
        else if (eleccionUsuario === 2 && azarMaquina === 1) ganaJugador = true;

        // Asigno el mensaje según quién gane.
        if (ganaJugador) {
            msj = "Gana " + aliasUsuario;
        } else {
            msj = "Gana la máquina";
        }
    }

    // Añadir línea al historial del juego, indicando si ha ganado el usuario, la máquina o ha sido empate.
    document.getElementById("historial").innerHTML += "<li>Partida " + turnosJugados + ": " + msj + "</li>";
}

// Función del botón "RESET" para reiniciar la partida.
function reiniciar() {
    // Añado una línea al historial indicando que se ha iniciado una nueva partida.
    document.getElementById("historial").innerHTML += "<li>Nueva partida</li>";

    // Reseteo variables globales de la memoria.
    turnosJugados = 0;
    eleccionUsuario = -1;

    // Pongo a 0 los contadores en pantalla.
    document.getElementById("actual").innerHTML = "0";
    document.getElementById("total").innerHTML = "0";

    // Reactivo los campos del formulario para que se puedan cambiar.
    var campoNombre = document.getElementsByName("nombre")[0];
    var campoTurnos = document.getElementsByName("partidas")[0];

    campoNombre.disabled = false;
    campoTurnos.disabled = false;
    campoTurnos.value = 0; // El nombre se mantiene

    // Pongo la imagen de la máquina a la imagen por defecto.
    document.querySelector("#maquina img").src = "img/defecto.png";

    var imgs = document.querySelectorAll("#jugador img"); // Busco todas las imágenes del jugador.
    for (var j = 0; j < imgs.length; j++) {
        imgs[j].className = "noSeleccionado";
    }
}