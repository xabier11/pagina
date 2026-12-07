async function obtenerVideojuegos() {
    const respuesta = await fetch ('http://localhost:3000/api/videojuegos');
    const videojuegos = await respuesta.json();

    //console.log(videojuegos);
    const lista = document.getElementById('lista-videojuegos'); //guarda la referencia al elemento ul en la variable lista


    for (const juego of videojuegos) {                                          //recorre cada juego en el array de videojuegos
        const item = document.createElement('li');                              //crea un nuevo elemento li para cada juego
        item.textContent = juego.titulo + ' - ' + juego.plataforma;             //escribe adentro el titulo y la plataforma del juego
        lista.appendChild(item);                                                //agrega el elemento li al ul
    }
}
obtenerVideojuegos();