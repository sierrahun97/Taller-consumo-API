async function obtenerFotos() {
    const response = await fetch('https://jsonplaceholder.typicode.com/photos')
    const fotos = await response.json();
    return fotos;
}

async function mostrarFotos() {
    try {
        const fotos = await obtenerFotos();
        const galeria = document.getElementById('galeria');
        fotos.slice(0, 10).forEach(foto => {
            const tarjeta = document.createElement('div');
            tarjeta.innerHTML = `
    <img src="https://picsum.photos/seed/${foto.id}/150/150" alt="${foto.title}" />
    <p><strong>ID:</strong> ${foto.id}</p>
    <p><strong>Título:</strong> ${foto.title}</p>
    `;
            galeria.appendChild(tarjeta);
        });
    } catch (error) {
        console.log('Error al obtener fotos: ', error)
    }
}

mostrarFotos();
