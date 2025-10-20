const contenedorPersonajes = document.getElementById("contenedorPersonajes");
const buscador = document.getElementById("buscador");

const apiURL = "https://rickandmortyapi.com/api/character";

function mostrarPersonajes(personajes) {
    contenedorPersonajes.innerHTML = "";

    personajes.forEach(personaje => {
        const divPersonaje = document.createElement('div');
        divPersonaje.classList.add('personaje-card');

        const divImagen = document.createElement('div');
        const img = document.createElement('img');
        img.src = personaje.image;
        img.alt = personaje.name;
        divImagen.appendChild(img);

        const divInfo = document.createElement('div');
        divInfo.classList.add('personaje-info');

        const nombre = document.createElement('h5');
        nombre.textContent = personaje.name;

        const datos = document.createElement('p');
        datos.innerHTML = `
            Especie: ${personaje.species}<br>
            Estado: ${personaje.status}<br>
            Origen: ${personaje.origin.name}
        `;

        divInfo.appendChild(nombre);
        divInfo.appendChild(datos);

        divPersonaje.appendChild(divImagen);
        divPersonaje.appendChild(divInfo);

        contenedorPersonajes.appendChild(divPersonaje);
    });
}

async function buscarPersonajes(nombre) {
    if (!nombre) {
        contenedorPersonajes.innerHTML = "";
        return;
    }

    const url = `${apiURL}/?name=${nombre}`;
    const respuesta = await fetch(url);

    if (!respuesta.ok) throw new Error("No se encontraron personajes");

    const datos = await respuesta.json();
    mostrarPersonajes(datos.results);
}

buscador.addEventListener("input", () => {
    const nombre = document.getElementById("buscador").value.trim();
    buscarPersonajes(nombre);
})